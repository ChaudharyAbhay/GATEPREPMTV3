"""
detect_questions.py

Segments extracted PDF pages into individual questions across all GATE MT PDF
layouts:
  1. Standard GATE PDFs (single continuous numbering or two-section GA + MT)
  2. TCS iON / Testbook HTML-to-PDF exports (2015, 2017: "Question Number : X")
  3. IITD 2020 web-print PDF ("Q.No. X")

Detects options (A)-(D), identifies question types (MCQ / MSQ / NAT), parses
embedded answer keys when present, and tracks page + y-coordinate bounds.
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

from extract_text import extract_pdf_text

QUESTION_START_RE = re.compile(r"^\s*Q\.?\s*(\d{1,2})\b(?:\s*[:.)-]|\s+|$)", re.MULTILINE)
ION_Q_HEADER_RE = re.compile(
    r"Question\s+Number\s*:\s*(\d{1,2})(?:.*?(?:Question\s+Type\s*:\s*(MCQ|MSQ|NAT)|Correct\s*:\s*(\d+)\s*Wrong\s*:\s*(-?\d+(?:\.\d+)?)))?",
    re.IGNORECASE | re.DOTALL,
)
IITD_Q_HEADER_RE = re.compile(r"^\s*Q\.?No\.?\s*(\d{1,2})\b", re.MULTILINE | re.IGNORECASE)

SECTION_GA_RE = re.compile(r"General\s+Aptitude|GA\s*-?\s*General\s+Aptitude", re.IGNORECASE)
SECTION_MT_RE = re.compile(
    r"Metallurgical\s+Engineering|METALLURGY\s*-?\s*MT|MT\s*:\s*Metallurgical",
    re.IGNORECASE,
)
MARKS_HEADER_RE = re.compile(
    r"Q\.?\s*(\d{1,2})\s*(?:[–\-–]|to)+\s*Q\.?\s*(\d{1,2})\b.*?\bcarry\s+(ONE|TWO|1|2)\s+mark(?:s)?(?:\s+each)?\.?",
    re.IGNORECASE | re.DOTALL,
)
ANSWER_KEY_MARKER_RE = re.compile(r"Answer\s+Key|Key/Range", re.IGNORECASE)
INSTRUCTIONS_PAGE_RE = re.compile(
    r"General\s+Instructions\s+during\s+Examination|Paper\s+specific\s+instructions|Answering\s+a\s+Question",
    re.IGNORECASE,
)
OPTION_RE = re.compile(r"(?:^|\n)\s*\(([A-D])\)\s*", re.MULTILINE)
MSQ_HINT_RE = re.compile(
    r"\b(is\s*\(are\)|are\s*\(is\)|statement\(s\)|option\(s\)|characteristic\(s\)|relationship\(s\))\b",
    re.IGNORECASE,
)
NAT_HINT_RE = re.compile(
    r"_{3,}|round(?:ed)?\s+off\s+to|nearest\s+integer|in\s+decimal|correct\s+answer\s*:",
    re.IGNORECASE,
)


def _has_garbled_math_font(text: str) -> bool:
    """Detect non-Latin CMap corruption (0x0590-0x1FFF) or SymbolExt tall matrix/fraction brackets."""
    for ch in text:
        cp = ord(ch)
        if 0x0590 <= cp <= 0x1FFF:
            return True
        if 0xF0E6 <= cp <= 0xF0FB or cp == 0xF0B6:
            return True
    return False


_MATH_FRAG_TOKEN_RE = re.compile(
    r"^[\s()\[\]{}=+\-*/×÷·∂∇∫∑∞→⇌<>≤≥≠≈.,:;^_{}0-9a-zA-Zα-ωΑ-Ω∆°′]+$"
)


def _is_broken_equation_line(line: str) -> bool:
    s = line.strip()
    if not s:
        return True
    if re.match(r"^\([A-D]\)", s):
        return False
    # Single-word/symbol math fragments (exclude multi-word English sentences)
    if len(s) <= 12 and " " not in s and not s.endswith(".") and not s.endswith("?"):
        return True
    if len(s) <= 12 and any(op in s for op in ("=", "∂", "∫", "∑", "→", "⇌", "(", ")", "[", "]")) and not s.endswith("."):
        return True
    return False


def _collapse_stacked_equation_runs(text: str) -> tuple[str, bool]:
    """
    Detect runs of 4+ stacked single-token math/reaction lines (from PDF Equation Editor).
    Returns (cleaned_text, had_broken_equations).
    """
    lines = text.splitlines()
    out_lines: list[str] = []
    had_broken = False
    i = 0
    n = len(lines)

    while i < n:
        if _is_broken_equation_line(lines[i]):
            j = i
            while j < n and _is_broken_equation_line(lines[j]):
                j += 1
            non_empty = [lines[k].strip() for k in range(i, j) if lines[k].strip()]
            # Trigger when >= 4 non-empty short tokens and at least half are tiny (<=4 chars) or pure math symbols
            tiny_count = sum(
                1
                for tok in non_empty
                if len(tok) <= 4 or any(op in tok for op in ("=", "∂", "∫", "∑", "→", "⇌", "()", "[]"))
            )
            if len(non_empty) >= 4 and tiny_count >= max(3, len(non_empty) // 2):
                had_broken = True
                if not out_lines or out_lines[-1] != "[Equation / expression shown in attached figure]":
                    out_lines.append("[Equation / expression shown in attached figure]")
                i = j
                continue
        out_lines.append(lines[i])
        i += 1

    cleaned = "\n".join(out_lines)
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned).strip()
    return cleaned, had_broken


def _normalize_unicode_math(text: str) -> str:
    replacements = {
        "\u2212": "-",
        "\u2013": "-",
        "\u2014": "-",
        "\u00a0": " ",
        "−": "-",
        "\uf020": " ",
        "\uf025": "%",
        "\uf026": "&",
        "\uf028": "(",
        "\uf029": ")",
        "\uf02a": "*",
        "\uf02b": "+",
        "\uf02c": ",",
        "\uf02d": "-",
        "\uf02f": "/",
        "\uf030": "0",
        "\uf031": "1",
        "\uf032": "2",
        "\uf033": "3",
        "\uf034": "4",
        "\uf035": "5",
        "\uf036": "6",
        "\uf037": "7",
        "\uf038": "8",
        "\uf039": "9",
        "\uf03a": ":",
        "\uf03b": ";",
        "\uf03c": "<",
        "\uf03d": "=",
        "\uf03e": ">",
        "\uf05b": "[",
        "\uf05d": "]",
        "\uf079": "y",
        "\uf07b": "{",
        "\uf07d": "}",
        "\uf0a3": "≤",
        "\uf0a5": "∞",
        "\uf0ab": "⇌",
        "\uf0ac": "←",
        "\uf0ad": "↑",
        "\uf0ae": "→",
        "\uf0af": "↓",
        "\uf0b0": "°",
        "\uf0b1": "±",
        "\uf0b3": "≥",
        "\uf0b4": "×",
        "\uf0b6": "∂",
        "\uf0b7": "•",
        "\uf0b8": "÷",
        "\uf0b9": "≠",
        "\uf0bb": "≈",
        "\uf0bd": "|",
        "\uf0d1": "∇",
        "\uf0d6": "√",
        "\uf0d7": "·",
        "\uf0de": "⇒",
        "\uf0e5": "∑",
        "\uf0f2": "∫",
        "\uf061": "α",
        "\uf062": "β",
        "\uf067": "γ",
        "\uf064": "δ",
        "\uf065": "ε",
        "\uf071": "θ",
        "\uf06c": "λ",
        "\uf06d": "μ",
        "\uf070": "π",
        "\uf072": "ρ",
        "\uf073": "σ",
        "\uf074": "τ",
        "\uf066": "φ",
        "\uf077": "ω",
        "\uf044": "Δ",
        "\uf057": "Ω",
        "\uf053": "Σ",
        "^{⁰}": "⁰",
        "^{¹}": "¹",
        "^{²}": "²",
        "^{³}": "³",
        "^{⁴}": "⁴",
        "^{⁵}": "⁵",
        "^{⁶}": "⁶",
        "^{⁷}": "⁷",
        "^{⁸}": "⁸",
        "^{⁹}": "⁹",
        "^{⁻}": "⁻",
        "^{⁺}": "⁺",
    }
    for k, v in replacements.items():
        text = text.replace(k, v)

    # Convert Mathematical Alphanumeric Symbols and strip unmapped PUA/Indic-corrupted glyphs
    out_chars: list[str] = []
    for ch in text:
        cp = ord(ch)
        if 0x1D434 <= cp <= 0x1D44D:
            out_chars.append(chr(ord("A") + (cp - 0x1D434)))
        elif 0x1D44E <= cp <= 0x1D467:
            out_chars.append(chr(ord("a") + (cp - 0x1D44E)))
        elif cp == 0x210E:
            out_chars.append("h")
        elif 0xE000 <= cp <= 0xF8FF or cp == 0xFFFD or 0x0590 <= cp <= 0x1FFF:
            # Drop unmapped PUA/corrupted-CMap glyphs cleanly; visual clip preserves the exact equation
            continue
        else:
            out_chars.append(ch)
    text = "".join(out_chars)
    # Clean up empty superscripts/artifacts left after stripping corrupted glyphs
    text = re.sub(r"\^\{\s*\}", "", text)
    text = re.sub(r"_\{\s*\}", "", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def _parse_answer_key_pages(pages: list[dict[str, Any]]) -> dict[int, dict[str, Any]]:
    key_pages = [
        p
        for p in pages
        if ANSWER_KEY_MARKER_RE.search(p.get("full_text", ""))
        or (
            p["page"] >= max(1, len(pages) - 2)
            and re.search(r"\b(MCQ|MSQ|NAT)\b", p.get("full_text", ""))
        )
    ]
    if not key_pages:
        return {}

    combined = "\n".join(p.get("full_text", "") for p in key_pages)
    lines = [ln.strip() for ln in combined.splitlines() if ln.strip()]

    keys: dict[int, dict[str, Any]] = {}
    row_pattern = re.compile(
        r"^(\d{1,2})\s+\d+\s+(MCQ|MSQ|NAT)\s+(GA|MT)\s+(.+?)\s+(1|2)\s*$"
    )
    for ln in lines:
        m = row_pattern.match(ln)
        if m:
            q_num = int(m.group(1))
            keys[q_num] = {
                "type": m.group(2).upper(),
                "section": m.group(3).upper(),
                "rawKey": m.group(4).strip(),
                "marks": int(m.group(5)),
            }

    if keys:
        return keys

    i = 0
    while i + 5 < len(lines):
        if (
            lines[i].isdigit()
            and 1 <= int(lines[i]) <= 65
            and lines[i + 1].isdigit()
            and lines[i + 2] in ("MCQ", "MSQ", "NAT")
            and lines[i + 3] in ("GA", "MT")
            and lines[i + 5] in ("1", "2")
        ):
            q_num = int(lines[i])
            keys[q_num] = {
                "type": lines[i + 2],
                "section": lines[i + 3],
                "rawKey": lines[i + 4].strip(),
                "marks": int(lines[i + 5]),
            }
            i += 6
        else:
            i += 1

    return keys


def _parse_key_value(q_type: str, raw_key: str) -> Any:
    if not raw_key:
        return None
    upper = raw_key.strip().upper()
    if upper in ("MTA", "MARKS TO ALL"):
        return None
    if q_type in ("MCQ", "MSQ"):
        parts = [
            p.strip()
            for p in re.split(r"[,;\s]+", upper)
            if p.strip() in ("A", "B", "C", "D")
        ]
        return parts if parts else None
    if q_type == "NAT":
        m = re.match(
            r"^(-?\d+(?:\.\d+)?)\s*(?:to|:|-)\s*(-?\d+(?:\.\d+)?)$",
            raw_key.strip(),
            re.IGNORECASE,
        )
        if m:
            lo = float(m.group(1))
            hi = float(m.group(2))
            return {
                "min": min(lo, hi),
                "max": max(lo, hi),
                "exact": lo if lo == hi else None,
            }
        try:
            val = float(raw_key.strip())
            return {"min": val, "max": val, "exact": val}
        except ValueError:
            return None
    return None


def _split_statement_and_options(body: str) -> tuple[str, list[dict[str, str]]]:
    matches = list(OPTION_RE.finditer(body))
    if not matches:
        return _normalize_unicode_math(body), []

    statement = _normalize_unicode_math(body[: matches[0].start()])
    options: list[dict[str, str]] = []
    seen_ids: set[str] = set()

    for idx, m in enumerate(matches):
        opt_id = m.group(1)
        start = m.end()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(body)
        opt_text = _normalize_unicode_math(body[start:end])
        if opt_id not in seen_ids:
            seen_ids.add(opt_id)
            options.append({"id": opt_id, "text": opt_text})

    return statement, options


def _detect_ion_or_iitd_layout(pages: list[dict[str, Any]], mode: str) -> dict[str, Any]:
    """Handle 2015/2017 ('Question Number : X') and 2020 ('Q.No. X') image-based PDFs."""
    detected: list[dict[str, Any]] = []
    current_section = "GA"
    seen_ga = False
    mt_offset = 0
    active_q: dict[str, Any] | None = None

    for page_obj in pages:
        page_num = page_obj["page"]

        for blk in page_obj.get("blocks", []):
            txt = blk["text"]
            bbox = blk["bbox"]

            if mode == "iitd" and seen_ga and SECTION_MT_RE.search(txt):
                current_section = "MT"
                mt_offset = 10

            if mode == "ion":
                if re.search(r"Number\s+of\s+Questions\s*:\s*55", txt, re.IGNORECASE):
                    current_section = "MT"

                # Collapse wrapped digits in "Question Number : 1\n 2" (2017)
                normalized_txt = re.sub(
                    r"(Question\s+Number\s*:\s*)(\d)\s+(\d)(?=\s+Correct)",
                    r"\1\2\3",
                    txt,
                    flags=re.IGNORECASE,
                )
                m = ION_Q_HEADER_RE.search(normalized_txt)
                if m:
                    if active_q is not None:
                        detected.append(active_q)
                    raw_num = int(m.group(1))
                    q_num = raw_num
                    sec = "GA" if q_num <= 10 else "MT"
                    if m.group(2):
                        q_type = m.group(2).upper()
                        marks = 1 if (q_num <= 5 or (11 <= q_num <= 35)) else 2
                    elif m.group(3):
                        marks = int(m.group(3))
                        wrong = float(m.group(4))
                        q_type = "NAT" if wrong == 0 else "MCQ"
                    else:
                        q_type = "MCQ"
                        marks = 1 if (q_num <= 5 or (11 <= q_num <= 35)) else 2

                    active_q = {
                        "number": q_num,
                        "section": sec,
                        "type": q_type,
                        "marks": marks,
                        "statement": "",
                        "options": (
                            [{"id": k, "text": f"Option {k}"} for k in ("A", "B", "C", "D")]
                            if q_type in ("MCQ", "MSQ")
                            else []
                        ),
                        "answer": None,
                        "answerSource": "unavailable",
                        "sourcePage": page_num,
                        "startY": bbox[1],
                        "pageBounds": [{"page": page_num, "y0": bbox[1], "y1": bbox[3]}],
                        "flags": ["visual_question_render"],
                    }
                elif active_q is not None:
                    ca = re.search(
                        r"Correct\s+Answer\s*:\s*([-\d.]+\s*(?:to\s*[-\d.]+)?)",
                        txt,
                        re.IGNORECASE,
                    )
                    if ca and active_q["type"] == "NAT":
                        parsed = _parse_key_value("NAT", ca.group(1))
                        if parsed is not None:
                            active_q["answer"] = parsed
                            active_q["answerSource"] = "embedded_pdf_answer"
                    active_q["pageBounds"].append(
                        {"page": page_num, "y0": bbox[1], "y1": bbox[3]}
                    )
            else:
                m = IITD_Q_HEADER_RE.match(txt)
                if m:
                    if active_q is not None:
                        detected.append(active_q)
                    raw_num = int(m.group(1))
                    if seen_ga and raw_num == 1 and len(detected) >= 8:
                        current_section = "MT"
                        mt_offset = 10
                    if current_section == "GA":
                        seen_ga = True
                        q_num = raw_num
                    else:
                        q_num = raw_num + mt_offset
                    sec = "GA" if q_num <= 10 else "MT"
                    marks = 1 if (q_num <= 5 or (11 <= q_num <= 35)) else 2

                    active_q = {
                        "number": q_num,
                        "section": sec,
                        "type": "NAT",
                        "marks": marks,
                        "statement": "",
                        "options": [],
                        "answer": None,
                        "answerSource": "unavailable",
                        "sourcePage": page_num,
                        "startY": bbox[1],
                        "pageBounds": [{"page": page_num, "y0": bbox[1], "y1": bbox[3]}],
                        "flags": ["visual_question_render", "missing_answer_key"],
                        "_optMarkers": set(),
                    }
                elif active_q is not None:
                    opt_m = re.match(r"^\s*\(([A-D])\)\s*$", txt.strip())
                    if opt_m:
                        active_q["_optMarkers"].add(opt_m.group(1))
                        if len(active_q["_optMarkers"]) >= 2:
                            active_q["type"] = "MCQ"
                            active_q["options"] = [
                                {"id": k, "text": f"Option {k}"}
                                for k in ("A", "B", "C", "D")
                            ]
                    active_q["pageBounds"].append(
                        {"page": page_num, "y0": bbox[1], "y1": bbox[3]}
                    )

    if active_q is not None:
        detected.append(active_q)

    for q in detected:
        q.pop("_optMarkers", None)
        if q["answer"] is None and "missing_answer_key" not in q["flags"]:
            q["flags"].append("missing_answer_key")

    return {
        "layoutMode": mode,
        "hasAnswerKeyTable": False,
        "questionCount": len(detected),
        "questions": detected,
    }


def detect_questions_from_extracted(extracted: dict[str, Any]) -> dict[str, Any]:
    pages: list[dict[str, Any]] = extracted.get("pages", [])
    combined_sample = "\n".join(p.get("full_text", "") for p in pages[:6])

    if re.search(r"Question\s+Number\s*:\s*\d+", combined_sample, re.IGNORECASE):
        res = _detect_ion_or_iitd_layout(pages, mode="ion")
        return {
            "sourcePdf": extracted.get("sourcePdf"),
            "totalPages": extracted.get("totalPages"),
            **res,
        }

    if re.search(r"Q\.No\.\s*\d+", combined_sample, re.IGNORECASE):
        res = _detect_ion_or_iitd_layout(pages, mode="iitd")
        return {
            "sourcePdf": extracted.get("sourcePdf"),
            "totalPages": extracted.get("totalPages"),
            **res,
        }

    answer_keys = _parse_answer_key_pages(pages)
    key_page_nums = {
        p["page"]
        for p in pages
        if ANSWER_KEY_MARKER_RE.search(p.get("full_text", ""))
        or (
            answer_keys
            and p["page"] >= max(1, len(pages) - 2)
            and re.search(r"\b(MCQ|MSQ|NAT)\b", p.get("full_text", ""))
        )
    }

    marks_by_num: dict[int, int] = {}
    current_section = "GA"
    seen_ga_questions = False
    mt_restarts_at_one = False
    started_questions = False
    detected_questions: list[dict[str, Any]] = []
    active_q: dict[str, Any] | None = None

    for page_obj in pages:
        page_num = page_obj["page"]
        if page_num in key_page_nums:
            continue

        page_text = page_obj.get("full_text", "")
        if not started_questions and INSTRUCTIONS_PAGE_RE.search(page_text) and not QUESTION_START_RE.search(page_text):
            continue

        # Detect transition from GA section to MT section
        if seen_ga_questions and SECTION_MT_RE.search(page_text) and not SECTION_GA_RE.search(page_text):
            current_section = "MT"
            # Only set restart-at-1 if this MT section actually restarts numbering at Q.1
            if re.search(r"^\s*Q\.?\s*1\b(?:\s*[–\-–:.)]|\s|$)", page_text, re.MULTILINE):
                mt_restarts_at_one = True

        # Determine marks ranges announced on this page
        for mh in MARKS_HEADER_RE.finditer(page_text):
            start_q, end_q = int(mh.group(1)), int(mh.group(2))
            mk_raw = mh.group(3).upper()
            mk = 1 if mk_raw in ("ONE", "1") else 2
            if seen_ga_questions and start_q == 1 and end_q >= 20:
                current_section = "MT"
                mt_restarts_at_one = True
            offset = 10 if (mt_restarts_at_one and current_section == "MT" and start_q <= 55) else 0
            for n in range(start_q, end_q + 1):
                marks_by_num[n + offset] = mk

        blocks = page_obj.get("blocks", [])
        for blk in blocks:
            blk_text = blk["text"]
            blk_bbox = blk["bbox"]

            if MARKS_HEADER_RE.search(blk_text):
                blk_text = MARKS_HEADER_RE.sub("", blk_text)
                cleaned_lines = [
                    ln
                    for ln in blk_text.splitlines()
                    if not SECTION_GA_RE.search(ln)
                    and not SECTION_MT_RE.search(ln)
                ]
                blk_text = "\n".join(cleaned_lines).strip()
                if not blk_text:
                    continue

            q_matches = [
                qm
                for qm in QUESTION_START_RE.finditer(blk_text)
                if 1 <= int(qm.group(1)) <= 65
            ]
            if not q_matches:
                if active_q is not None:
                    active_q["rawChunks"].append(blk_text)
                    active_q["pageBounds"].append(
                        {"page": page_num, "y0": blk_bbox[1], "y1": blk_bbox[3]}
                    )
                continue

            prefix = blk_text[: q_matches[0].start()].strip()
            if prefix and active_q is not None:
                active_q["rawChunks"].append(prefix)

            for idx, qm in enumerate(q_matches):
                raw_num = int(qm.group(1))
                # If MT restarts at Q.1 after Q.10 in GA, offset by +10
                if not started_questions:
                    started_questions = True
                if current_section == "GA" and raw_num <= 10 and not mt_restarts_at_one:
                    seen_ga_questions = True

                # Heuristic: if we already saw Q.1..Q.10 and now see Q.1 again under MT, enable offset
                if seen_ga_questions and raw_num == 1 and len(detected_questions) >= 8:
                    current_section = "MT"
                    mt_restarts_at_one = True

                q_num = raw_num + 10 if (mt_restarts_at_one and current_section == "MT" and raw_num <= 55) else raw_num

                if active_q is not None:
                    detected_questions.append(active_q)

                seg_start = qm.end()
                seg_end = q_matches[idx + 1].start() if idx + 1 < len(q_matches) else len(blk_text)
                seg_text = blk_text[seg_start:seg_end].strip()

                sec = "MT" if (current_section == "MT" or q_num > 10) else "GA"

                active_q = {
                    "number": q_num,
                    "section": sec,
                    "startPage": page_num,
                    "startY": blk_bbox[1],
                    "pageBounds": [{"page": page_num, "y0": blk_bbox[1], "y1": blk_bbox[3]}],
                    "rawChunks": [seg_text] if seg_text else [],
                    "ocrUsed": page_obj.get("ocr_used", False),
                    "pageFlags": list(page_obj.get("flags", [])),
                }

    if active_q is not None:
        detected_questions.append(active_q)

    normalized: list[dict[str, Any]] = []
    for raw_q in detected_questions:
        q_num = raw_q["number"]
        body = "\n".join(c for c in raw_q["rawChunks"] if c).strip()
        needs_visual_clip = _has_garbled_math_font(body)
        statement, options = _split_statement_and_options(body)
        statement, had_broken_stmt = _collapse_stacked_equation_runs(statement)
        if had_broken_stmt:
            needs_visual_clip = True
        for opt in options:
            cleaned_opt, had_broken_opt = _collapse_stacked_equation_runs(opt["text"])
            opt["text"] = cleaned_opt
            if had_broken_opt:
                needs_visual_clip = True

        key_info = answer_keys.get(q_num)
        if key_info:
            q_type = key_info["type"]
            marks = key_info["marks"]
            section = key_info["section"]
            answer = _parse_key_value(q_type, key_info["rawKey"])
            answer_source = "official_key_table"
        else:
            section = raw_q["section"]
            default_mark = 1 if (q_num <= 5 or (11 <= q_num <= 35)) else 2
            marks = marks_by_num.get(q_num, default_mark)
            answer = None
            answer_source = "unavailable"
            if len(options) >= 2:
                q_type = "MSQ" if MSQ_HINT_RE.search(statement) else "MCQ"
            elif NAT_HINT_RE.search(statement) or len(options) == 0:
                q_type = "NAT"
            else:
                q_type = "MCQ"

        flags = list(dict.fromkeys(raw_q["pageFlags"]))
        if q_type in ("MCQ", "MSQ") and len(options) < 4:
            flags.append("missing_or_image_options")
        if not statement:
            flags.append("empty_statement")
        if answer is None:
            flags.append("missing_answer_key")

        normalized.append(
            {
                "number": q_num,
                "section": section,
                "type": q_type,
                "marks": marks,
                "statement": statement,
                "options": options,
                "answer": answer,
                "answerSource": answer_source,
                "sourcePage": raw_q["startPage"],
                "startY": raw_q["startY"],
                "pageBounds": raw_q["pageBounds"],
                "needsVisualClip": needs_visual_clip,
                "flags": flags,
            }
        )

    return {
        "sourcePdf": extracted.get("sourcePdf"),
        "totalPages": extracted.get("totalPages"),
        "layoutMode": "standard",
        "hasAnswerKeyTable": bool(answer_keys),
        "questionCount": len(normalized),
        "questions": normalized,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Detect questions from a GATE MT PDF.")
    parser.add_argument("pdf_path", help="Path to the input PDF file.")
    parser.add_argument("-o", "--output", help="Optional path to write detected JSON.")
    args = parser.parse_args()

    extracted = extract_pdf_text(args.pdf_path)
    detected = detect_questions_from_extracted(extracted)
    payload = json.dumps(detected, indent=2, ensure_ascii=False)
    if args.output:
        Path(args.output).write_text(payload, encoding="utf-8")
    else:
        print(payload[:2500])


if __name__ == "__main__":
    main()
