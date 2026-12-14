"""
extract_text.py

Extracts structured page text, text blocks with bounding boxes, and
superscript/subscript-aware math text from GATE MT PDFs using PyMuPDF.
Automatically detects scanned pages and runs OCR fallback if Tesseract
is available, otherwise flags the page for manual/visual review.
"""

from __future__ import annotations

import argparse
import json
import re
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Any

import pymupdf

try:
    import pytesseract  # type: ignore
    from PIL import Image  # type: ignore

    HAS_OCR = True
except ImportError:
    HAS_OCR = False


HEADER_FOOTER_PATTERNS = [
    re.compile(r"^\s*Page\s+\d+(\s+of\s+\d+)?\s*$", re.IGNORECASE),
    re.compile(r"^\s*Page\s*-\s*\d+\s*$", re.IGNORECASE),
    re.compile(r"^\s*\d{1,2}/\d{1,2}\s*$"),
    re.compile(r"^\s*GATE\s+\d{4}\s*$", re.IGNORECASE),
    re.compile(r"^\s*GATE\s+\d{4}\s+General\s+Aptitude.*$", re.IGNORECASE),
    re.compile(r"^\s*Metallurgical\s+Engineering\s*\(MT\)\s*$", re.IGNORECASE),
    re.compile(r"^\s*Organizing\s+Institute\s*:.*$", re.IGNORECASE),
    re.compile(r"^\s*https?://link\.testbook\.com/.*$", re.IGNORECASE),
    re.compile(r"^\s*\d{1,2}/\d{1,2}/2020\s*$", re.IGNORECASE),
    re.compile(r"^\s*GATE\s+Official\s+Website.*$", re.IGNORECASE),
    re.compile(r"^\s*gate\.iitd\.ac\.in/.*$", re.IGNORECASE),
]


@dataclass
class TextBlock:
    page: int
    bbox: list[float]
    text: str
    is_ocr: bool = False


@dataclass
class ExtractedPage:
    page: int
    width: float
    height: float
    char_count: int
    is_scanned: bool
    ocr_used: bool
    ocr_uncertain: bool
    full_text: str
    blocks: list[TextBlock] = field(default_factory=list)
    flags: list[str] = field(default_factory=list)


def _is_boilerplate_line(line: str) -> bool:
    stripped = line.strip()
    if not stripped:
        return True
    return any(pat.match(stripped) for pat in HEADER_FOOTER_PATTERNS)


def _extract_span_text_with_math(page: pymupdf.Page) -> list[TextBlock]:
    """Extract text blocks preserving basic superscript/subscript spans where helpful."""
    page_dict = page.get_text("dict")
    blocks_out: list[TextBlock] = []
    page_num = page.number + 1

    for block in page_dict.get("blocks", []):
        if block.get("type") != 0:
            continue
        lines_text: list[str] = []
        for line in block.get("lines", []):
            spans = line.get("spans", [])
            if not spans:
                continue
            sizes = [s.get("size", 10.0) for s in spans if s.get("text", "").strip()]
            base_size = max(sizes) if sizes else 10.0

            parts: list[str] = []
            for span in spans:
                txt = span.get("text", "")
                if not txt:
                    continue
                flags = span.get("flags", 0)
                size = span.get("size", base_size)
                is_super = bool(flags & 1) and size < base_size * 0.85
                if is_super and txt.strip() and len(txt.strip()) <= 6:
                    parts.append(f"^{{{txt.strip()}}}")
                else:
                    parts.append(txt)

            line_str = "".join(parts).rstrip()
            # Merge adjacent superscript spans like ^{-}^{1} -> ^{-1}
            while "}^{" in line_str:
                merged = re.sub(r"\^\{([^}]+)\}\^\{([^}]+)\}", r"^{\1\2}", line_str)
                if merged == line_str:
                    break
                line_str = merged
            bbox = line.get("bbox", [0, 0, 0, 0])
            if line_str.strip() in ("MT", "GA") and (
                (bbox[0] < 120 and bbox[1] < 95) or bbox[1] > page.rect.height - 65
            ):
                continue
            if line_str and not _is_boilerplate_line(line_str):
                lines_text.append(line_str)

        joined = "\n".join(lines_text).strip()
        if joined:
            blocks_out.append(
                TextBlock(
                    page=page_num,
                    bbox=[round(v, 2) for v in block.get("bbox", [0, 0, 0, 0])],
                    text=joined,
                    is_ocr=False,
                )
            )

    blocks_out.sort(key=lambda b: (round(b.bbox[1], 1), round(b.bbox[0], 1)))
    return blocks_out


def _run_ocr_on_page(page: pymupdf.Page, dpi: int = 250) -> tuple[str, bool]:
    """Run Tesseract OCR on a scanned page if available. Returns (text, uncertain)."""
    if not HAS_OCR:
        return "", True
    pix = page.get_pixmap(dpi=dpi)
    img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
    try:
        text = pytesseract.image_to_string(img)
        return text.strip(), len(text.strip()) < 80
    except Exception:
        return "", True


def extract_pdf_text(pdf_path: str | Path, ocr_char_threshold: int = 40) -> dict[str, Any]:
    path = Path(pdf_path)
    doc = pymupdf.open(path)
    pages: list[ExtractedPage] = []

    for idx in range(len(doc)):
        page = doc[idx]
        raw_text = page.get_text("text").strip()
        char_count = len(raw_text)
        is_scanned = char_count < ocr_char_threshold
        flags: list[str] = []
        ocr_used = False
        ocr_uncertain = False

        if is_scanned:
            ocr_text, uncertain = _run_ocr_on_page(page)
            if ocr_text:
                ocr_used = True
                ocr_uncertain = uncertain
                flags.append("ocr_extracted")
                if uncertain:
                    flags.append("uncertain_ocr_output")
                blocks = [
                    TextBlock(
                        page=idx + 1,
                        bbox=[0.0, 0.0, round(page.rect.width, 2), round(page.rect.height, 2)],
                        text=ocr_text,
                        is_ocr=True,
                    )
                ]
                full_text = ocr_text
            else:
                flags.append("scanned_page_ocr_unavailable")
                blocks = []
                full_text = ""
        else:
            blocks = _extract_span_text_with_math(page)
            full_text = "\n\n".join(b.text for b in blocks)

        pages.append(
            ExtractedPage(
                page=idx + 1,
                width=round(page.rect.width, 2),
                height=round(page.rect.height, 2),
                char_count=char_count,
                is_scanned=is_scanned,
                ocr_used=ocr_used,
                ocr_uncertain=ocr_uncertain,
                full_text=full_text,
                blocks=blocks,
                flags=flags,
            )
        )

    return {
        "sourcePdf": path.name,
        "totalPages": len(doc),
        "ocrAvailable": HAS_OCR,
        "pages": [
            {
                **asdict(p),
                "blocks": [asdict(b) for b in p.blocks],
            }
            for p in pages
        ],
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract structured text from a GATE MT PDF.")
    parser.add_argument("pdf_path", help="Path to the input PDF file.")
    parser.add_argument("-o", "--output", help="Optional path to write JSON output.")
    args = parser.parse_args()

    result = extract_pdf_text(args.pdf_path)
    payload = json.dumps(result, indent=2, ensure_ascii=False)
    if args.output:
        Path(args.output).write_text(payload, encoding="utf-8")
    else:
        print(payload[:2000])


if __name__ == "__main__":
    main()
