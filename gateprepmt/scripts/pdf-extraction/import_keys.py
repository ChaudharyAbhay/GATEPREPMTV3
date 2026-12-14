"""
import_keys.py

Merges an answer-key JSON file (e.g., data/keys/2025.json) into
data/questions/<year>.json, preserving extracted question statements,
options, and diagram images while updating type, marks, subject, topic,
answer, explanation, and verificationStatus.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any

from validate_questions import validate_paper_questions


def merge_keys_for_year(
    year: int,
    keys_path: str | Path,
    project_root: str | Path = ".",
) -> dict[str, Any]:
    root = Path(project_root)
    q_file = root / "data" / "questions" / f"{year}.json"
    p_file = root / "data" / "papers" / f"{year}.json"

    questions: list[dict[str, Any]] = json.loads(q_file.read_text(encoding="utf-8"))
    keys_list: list[dict[str, Any]] = json.loads(Path(keys_path).read_text(encoding="utf-8"))
    keys_by_num = {int(item["number"]): item for item in keys_list if "number" in item}

    updated_count = 0
    for q in questions:
        num = q["number"]
        key = keys_by_num.get(num)
        if not key:
            continue

        updated_count += 1
        if key.get("type") in ("MCQ", "MSQ", "NAT"):
            q["type"] = key["type"]
        if key.get("marks") in (1, 2):
            q["marks"] = key["marks"]
        if key.get("section") in ("GA", "MT"):
            q["section"] = key["section"]
        if isinstance(key.get("subject"), str) and key["subject"].strip():
            q["subject"] = key["subject"].strip()
        if isinstance(key.get("topic"), str) and key["topic"].strip():
            q["topic"] = key["topic"].strip()

        q["answer"] = key.get("answer")
        if isinstance(key.get("explanation"), str) and key["explanation"].strip():
            q["explanation"] = key["explanation"].strip()

        flags = [f for f in q.get("verificationFlags", []) if f != "missing_answer_key"]
        if q["answer"] is None and "missing_answer_key" not in flags:
            flags.append("missing_answer_key")
        q["verificationFlags"] = flags

    report = validate_paper_questions(questions, expected_total=65)

    # Respect explicit pending status from key file when flagged/uncertain
    for q in questions:
        key = keys_by_num.get(q["number"])
        if key and key.get("verificationStatus") == "pending" and q.get("verificationStatus") == "verified":
            q["verificationStatus"] = "pending"

    q_file.write_text(json.dumps(questions, indent=2, ensure_ascii=False), encoding="utf-8")

    if p_file.exists():
        paper_meta = json.loads(p_file.read_text(encoding="utf-8"))
        paper_meta["totalQuestions"] = len(questions)
        paper_meta["totalMarks"] = sum(q["marks"] for q in questions)
        p_file.write_text(json.dumps(paper_meta, indent=2, ensure_ascii=False), encoding="utf-8")

    return {
        "year": year,
        "updatedQuestions": updated_count,
        "validation": report,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Merge answer keys JSON into questions JSON.")
    parser.add_argument("--year", type=int, required=True, help="Examination year (e.g., 2025).")
    parser.add_argument("--keys", required=True, help="Path to keys JSON file (e.g., data/keys/2025.json).")
    parser.add_argument("--project-root", default=".", help="Next.js project root directory.")
    args = parser.parse_args()

    res = merge_keys_for_year(args.year, args.keys, args.project_root)
    print(json.dumps(res, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
