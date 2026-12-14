"""
validate_questions.py

Validates extracted GATE MT paper and question JSON structures, flagging:
- Missing options for MCQ/MSQ
- Unrecognized question boundaries or missing question numbers
- Missing diagrams when text references figures/tables
- Uncertain OCR output
- Invalid question types
- Missing answer keys
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

VALID_TYPES = {"MCQ", "MSQ", "NAT"}
FIGURE_REF_RE = re.compile(
    r"\b(figure|fig\.|diagram|plot|shown\s+below|given\s+below|referring\s+to\s+the\s+given\s+figure|in\s+the\s+given\s+table)\b",
    re.IGNORECASE,
)


def validate_paper_questions(
    questions: list[dict[str, Any]], expected_total: int | None = 65
) -> dict[str, Any]:
    issues: list[dict[str, Any]] = []
    seen_numbers: set[int] = set()

    for q in questions:
        q_id = q.get("id", f"Q{q.get('number', '?')}")
        q_num = q.get("number")
        q_type = q.get("type")
        flags = list(q.get("verificationFlags", []))

        if isinstance(q_num, int):
            if q_num in seen_numbers:
                flags.append("duplicate_question_number")
            seen_numbers.add(q_num)
        else:
            flags.append("unrecognized_question_number")

        if q_type not in VALID_TYPES:
            flags.append("invalid_question_type")

        text = (q.get("content") or {}).get("text", "").strip()
        images = (q.get("content") or {}).get("images") or []
        if not text and not images:
            flags.append("empty_question_statement")

        options = q.get("options") or []

        if q_type in ("MCQ", "MSQ") and len(options) != 4:
            # Options may appear inside an extracted diagram/image
            if not images:
                flags.append("missing_options")
            else:
                flags.append("options_embedded_in_image")

        if FIGURE_REF_RE.search(text) and not images:
            flags.append("missing_diagram_reference")

        if q.get("answer") is None:
            flags.append("missing_answer_key")

        deduped_flags = list(dict.fromkeys(flags))
        q["verificationFlags"] = deduped_flags

        # Determine verification status conservatively
        critical = {
            "duplicate_question_number",
            "unrecognized_question_number",
            "invalid_question_type",
            "empty_question_statement",
            "missing_options",
            "missing_diagram_reference",
            "uncertain_ocr_output",
            "scanned_page_ocr_unavailable",
        }
        if any(f in critical for f in deduped_flags):
            q["verificationStatus"] = "flagged"
        elif "missing_answer_key" in deduped_flags or "options_embedded_in_image" in deduped_flags:
            q["verificationStatus"] = "pending"
        else:
            q["verificationStatus"] = "verified"

        if deduped_flags:
            issues.append(
                {
                    "id": q_id,
                    "number": q_num,
                    "status": q["verificationStatus"],
                    "flags": deduped_flags,
                }
            )

    missing_numbers = []
    if expected_total:
        missing_numbers = [n for n in range(1, expected_total + 1) if n not in seen_numbers]

    return {
        "totalQuestions": len(questions),
        "missingQuestionNumbers": missing_numbers,
        "verifiedCount": sum(1 for q in questions if q.get("verificationStatus") == "verified"),
        "pendingCount": sum(1 for q in questions if q.get("verificationStatus") == "pending"),
        "flaggedCount": sum(1 for q in questions if q.get("verificationStatus") == "flagged"),
        "issues": issues,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate generated GATE MT question JSON.")
    parser.add_argument("questions_json", help="Path to data/questions/<year>.json")
    parser.add_argument("--expected", type=int, default=65, help="Expected total questions.")
    args = parser.parse_args()

    data = json.loads(Path(args.questions_json).read_text(encoding="utf-8"))
    report = validate_paper_questions(data, expected_total=args.expected)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
