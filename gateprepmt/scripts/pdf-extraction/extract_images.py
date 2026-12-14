"""
extract_images.py

Extracts non-boilerplate diagrams, graphs, microstructures, and image-based
options from GATE MT PDFs using PyMuPDF. Supports two strategies:
  1. Visual question-region rendering (opaque white RGB canvas) for:
     - HTML/image-heavy PDFs (2015, 2017, 2020)
     - Soft-masked (`smask > 0`) or multi-fragment composite diagrams (2018, 2019, 2023, 2025)
     - Vector-diagram / missing-text / garbled-math fallback
  2. Direct embedded raster image extraction for clean unmasked single-image figures.
"""

from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path
from typing import Any

import pymupdf

FIGURE_REF_RE = re.compile(
    r"\b(figure|fig\.|diagram|plot|shown\s+below|given\s+below|referring\s+to\s+the\s+given\s+figure|in\s+the\s+given\s+table)\b",
    re.IGNORECASE,
)


def _is_header_or_banner(
    xref: int,
    xref_counts: Counter[int],
    width: int,
    height: int,
    rect: pymupdf.Rect,
    page_rect: pymupdf.Rect,
) -> bool:
    if xref_counts[xref] > 2:
        return True
    aspect = width / max(1, height)
    if aspect > 8.0 and (rect.y0 < page_rect.height * 0.12 or rect.y1 > page_rect.height * 0.9):
        return True
    if width < 40 or height < 40:
        return True
    return False


def _render_question_clips(
    doc: pymupdf.Document,
    year: int,
    detected_questions: list[dict[str, Any]],
    out_path: Path,
    url_prefix: str,
    target_numbers: set[int] | None = None,
) -> dict[int, list[dict[str, Any]]]:
    """Render clean 175-DPI opaque PNG clips for questions bounded by startY -> next question's startY."""
    ordered = sorted(detected_questions, key=lambda q: q["number"])
    images_by_question: dict[int, list[dict[str, Any]]] = {}

    for idx, q in enumerate(ordered):
        q_num = q["number"]
        if target_numbers is not None and q_num not in target_numbers:
            continue

        start_page = q["sourcePage"]
        start_y = max(24.0, float(q.get("startY", 40.0)) - 6.0)

        next_q = ordered[idx + 1] if idx + 1 < len(ordered) else None
        if next_q:
            end_page = next_q["sourcePage"]
            next_y = float(next_q.get("startY", 0.0))
        else:
            end_page = start_page
            end_y = doc[start_page - 1].rect.height - 32.0

        spans: list[tuple[int, float, float]] = []
        if next_q is None:
            spans.append((start_page, start_y, end_y))
        elif end_page == start_page:
            spans.append((start_page, start_y, max(start_y + 40.0, next_y - 6.0)))
        else:
            for pno in range(start_page, min(end_page + 1, len(doc) + 1)):
                pg_h = doc[pno - 1].rect.height
                y0 = start_y if pno == start_page else 28.0
                y1 = max(y0 + 30.0, next_y - 6.0) if pno == end_page else pg_h - 32.0
                if pno == end_page and next_y < 45.0:
                    continue
                spans.append((pno, y0, y1))

        q_imgs: list[dict[str, Any]] = []
        for pno, y0, y1 in spans:
            if y1 - y0 < 25.0:
                continue
            page = doc[pno - 1]
            clip = pymupdf.Rect(16.0, y0, page.rect.width - 16.0, min(y1, page.rect.height - 20.0))
            pix = page.get_pixmap(clip=clip, dpi=175, alpha=False)
            filename = f"q{q_num:02d}_p{pno}_clip{len(q_imgs) + 1}.png"
            (out_path / filename).write_bytes(pix.tobytes("png"))
            q_imgs.append(
                {
                    "src": f"{url_prefix}/{filename}",
                    "alt": f"GATE MT {year} Question {q_num} (Page {pno})",
                    "width": pix.width,
                    "height": pix.height,
                    "page": pno,
                }
            )
        if q_imgs:
            images_by_question[q_num] = q_imgs

    return images_by_question


def extract_question_images(
    pdf_path: str | Path,
    year: int,
    detected_questions: list[dict[str, Any]],
    output_dir: str | Path,
    public_url_prefix: str | None = None,
    layout_mode: str = "standard",
) -> dict[int, list[dict[str, Any]]]:
    doc = pymupdf.open(pdf_path)
    out_path = Path(output_dir)
    out_path.mkdir(parents=True, exist_ok=True)
    url_prefix = public_url_prefix or f"/questions/{year}/images"

    if layout_mode in ("ion", "iitd"):
        return _render_question_clips(doc, year, detected_questions, out_path, url_prefix)

    xref_counts: Counter[int] = Counter()
    for page in doc:
        for img in page.get_images(full=True):
            xref_counts[img[0]] += 1

    questions_by_page: dict[int, list[dict[str, Any]]] = {}
    for q in detected_questions:
        pages_touched = {b["page"] for b in q.get("pageBounds", [])} or {q["sourcePage"]}
        for pno in pages_touched:
            questions_by_page.setdefault(pno, []).append(q)

    raw_by_question: dict[int, list[tuple[int, pymupdf.Rect, dict[str, Any], int]]] = {}
    masked_questions: set[int] = set()

    for pno in range(len(doc)):
        page = doc[pno]
        page_num = pno + 1
        page_questions = questions_by_page.get(page_num, [])
        if not page_questions:
            continue

        page_imgs: list[tuple[float, float, int, int, pymupdf.Rect, dict[str, Any]]] = []
        seen_xref_on_page: set[int] = set()

        for img in page.get_images(full=True):
            xref = img[0]
            smask = img[1]
            if xref in seen_xref_on_page:
                continue
            seen_xref_on_page.add(xref)
            info = doc.extract_image(xref)
            rects = page.get_image_rects(xref)
            if not rects:
                continue
            rect = rects[0]
            if _is_header_or_banner(
                xref,
                xref_counts,
                info["width"],
                info["height"],
                rect,
                page.rect,
            ):
                continue
            page_imgs.append((rect.y0, rect.x0, xref, smask, rect, info))

        page_imgs.sort(key=lambda item: (round(item[0], 1), round(item[1], 1)))

        for _img_y0, _img_x0, _xref, smask, rect, info in page_imgs:
            best_q = None
            for q in sorted(page_questions, key=lambda item: item.get("startY", 0.0)):
                q_bounds = [b for b in q.get("pageBounds", []) if b["page"] == page_num]
                q_start_y = min((b["y0"] for b in q_bounds), default=q.get("startY", 0.0))
                if q["sourcePage"] < page_num:
                    q_start_y = 0.0
                if q_start_y <= rect.y0 + 18:
                    best_q = q
            if best_q is None:
                best_q = page_questions[0]

            q_num = best_q["number"]
            if smask > 0:
                masked_questions.add(q_num)
            raw_by_question.setdefault(q_num, []).append((page_num, rect, info, smask))

    images_by_question: dict[int, list[dict[str, Any]]] = {}
    clip_targets: set[int] = set(masked_questions)

    for q_num, items in raw_by_question.items():
        if q_num in clip_targets:
            continue
        # Multiple small overlaid/fragmented images (>=3, or tiny <=100px patches) -> composite via clip
        if len(items) >= 3 and any(it[2]["width"] < 120 or it[2]["height"] < 120 for it in items):
            clip_targets.add(q_num)
            continue

        q_img_list: list[dict[str, Any]] = []
        for page_num, _rect, info, _smask in items:
            ext = info.get("ext", "png")
            filename = f"q{q_num:02d}_p{page_num}_{len(q_img_list) + 1}.{ext}"
            (out_path / filename).write_bytes(info["image"])
            q_img_list.append(
                {
                    "src": f"{url_prefix}/{filename}",
                    "alt": f"Diagram for GATE MT {year} Question {q_num}",
                    "width": info["width"],
                    "height": info["height"],
                    "page": page_num,
                }
            )
        images_by_question[q_num] = q_img_list

    # Vector-diagram / missing-text / garbled-math / masked-image fallback
    for q in detected_questions:
        q_num = q["number"]
        if q_num in images_by_question:
            continue
        stmt = q.get("statement", "")
        if q_num in clip_targets or not stmt or FIGURE_REF_RE.search(stmt) or q.get("needsVisualClip"):
            clip_targets.add(q_num)

    if clip_targets:
        clips = _render_question_clips(
            doc,
            year,
            detected_questions,
            out_path,
            url_prefix,
            target_numbers=clip_targets,
        )
        for q_num, imgs in clips.items():
            images_by_question[q_num] = imgs

    return images_by_question


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract question diagrams from a GATE MT PDF.")
    parser.add_argument("pdf_path", help="Path to the input PDF file.")
    parser.add_argument("--year", type=int, required=True, help="Examination year.")
    parser.add_argument("--detected-json", required=True, help="JSON output from detect_questions.py.")
    parser.add_argument("--output-dir", required=True, help="Directory to save extracted images.")
    args = parser.parse_args()

    detected = json.loads(Path(args.detected_json).read_text(encoding="utf-8"))
    mapping = extract_question_images(
        args.pdf_path,
        args.year,
        detected.get("questions", []),
        args.output_dir,
        layout_mode=detected.get("layoutMode", "standard"),
    )
    print(json.dumps({"year": args.year, "questionsWithImages": len(mapping), "mapping": mapping}, indent=2))


if __name__ == "__main__":
    main()
