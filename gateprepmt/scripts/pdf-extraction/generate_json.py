"""
generate_json.py

End-to-end orchestrator that runs text extraction, question detection, diagram
extraction, subject/topic classification, and validation to produce:
  - data/papers/<year>.json
  - data/questions/<year>.json
  - public/questions/<year>/images/*
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

from detect_questions import detect_questions_from_extracted
from extract_images import extract_question_images
from extract_text import extract_pdf_text
from validate_questions import validate_paper_questions


SUBJECT_KEYWORDS: list[tuple[str, str, list[str]]] = [
    (
        "Physical Metallurgy",
        "Crystal Structures & Phase Diagrams",
        [
            "fcc",
            "bcc",
            "hcp",
            "crystal",
            "dislocation",
            "burgers",
            "x-ray",
            "bragg",
            "eutectic",
            "peritectic",
            "austenite",
            "martensite",
            "pearlite",
            "bainite",
            "grain",
            "annealing",
            "recrystallization",
            "solid solution",
            "hume-rothery",
            "phase diagram",
            "lever rule",
            "fick",
            "diffusion",
            "miller indices",
            "precipitate",
        ],
    ),
    (
        "Thermodynamics & Rate Processes",
        "Metallurgical Thermodynamics",
        [
            "enthalpy",
            "entropy",
            "gibbs",
            "ellingham",
            "activity",
            "equilibrium constant",
            "clausius",
            "fugacity",
            "chemical potential",
            "partial molar",
            "raoult",
            "henry",
            "heat capacity",
            "richardson",
            "arrhenius",
            "activation energy",
            "rate constant",
        ],
    ),
    (
        "Extractive Metallurgy",
        "Iron, Steel & Non-Ferrous Extraction",
        [
            "blast furnace",
            "bof",
            "basic oxygen",
            "slag",
            "matte",
            "smelting",
            "roasting",
            "calcination",
            "leaching",
            "hall-heroult",
            "bayer",
            "kroll",
            "flotation",
            "froth",
            "electrorefining",
            "electrowinning",
            "reduction",
            "coke",
            "tuyere",
            "copper",
            "aluminium",
            "alumina",
            "titanium",
            "zinc",
        ],
    ),
    (
        "Mechanical Metallurgy",
        "Deformation, Fracture & Testing",
        [
            "stress",
            "strain",
            "tensile",
            "yield",
            "creep",
            "fatigue",
            "fracture",
            "griffith",
            "stress intensity",
            "hardness",
            "charpy",
            "impact",
            "mohr",
            "von mises",
            "tresca",
            "schmid",
            "hall-petch",
            "slip",
            "twinning",
            "paris",
            "elastic modulus",
            "poisson",
        ],
    ),
    (
        "Manufacturing Processes",
        "Casting, Welding, Forming & NDT",
        [
            "casting",
            "riser",
            "sprue",
            "solidification",
            "chvorinov",
            "welding",
            "arc",
            "haz",
            "forging",
            "rolling",
            "extrusion",
            "wire drawing",
            "powder metallurgy",
            "sintering",
            "ultrasonic",
            "dye-penetrant",
            "radiography",
            "ndt",
        ],
    ),
    (
        "Engineering Mathematics",
        "Linear Algebra, Calculus & Numerical Methods",
        [
            "eigenvalue",
            "eigenvector",
            "matrix",
            "determinant",
            "differential equation",
            "laplace",
            "integral",
            "derivative",
            "taylor",
            "newton-raphson",
            "simpson",
            "trapezoidal",
            "probability",
            "distribution",
            "variance",
            "gradient",
            "divergence",
            "curl",
        ],
    ),
]


def _classify_subject_topic(section: str, text: str) -> tuple[str, str]:
    if section == "GA":
        lower = text.lower()
        if any(k in lower for k in ["grammar", "sentence", "blank", "synonym", "passage", "author"]):
            return "General Aptitude", "Verbal Aptitude"
        return "General Aptitude", "Quantitative & Analytical Aptitude"

    lower = text.lower()
    best_subject = "Metallurgical Engineering"
    best_topic = "Core Metallurgy"
    best_hits = 0

    for subject, topic, keywords in SUBJECT_KEYWORDS:
        hits = sum(1 for kw in keywords if re.search(rf"\b{re.escape(kw)}", lower))
        if hits > best_hits:
            best_hits = hits
            best_subject = subject
            best_topic = topic

    return best_subject, best_topic


def generate_year_dataset(
    pdf_path: str | Path,
    year: int,
    project_root: str | Path,
    pdf_public_path: str | None = None,
) -> dict[str, Any]:
    root = Path(project_root)
    extracted = extract_pdf_text(pdf_path)
    detected = detect_questions_from_extracted(extracted)
    raw_questions = detected.get("questions", [])

    images_dir = root / "public" / "questions" / str(year) / "images"
    images_map = extract_question_images(
        pdf_path,
        year,
        raw_questions,
        images_dir,
        public_url_prefix=f"/questions/{year}/images",
        layout_mode=detected.get("layoutMode", "standard"),
    )

    paper_id = f"GATE-MT-{year}"
    public_pdf = pdf_public_path or f"/papers/{year}.pdf"

    questions_out: list[dict[str, Any]] = []
    for rq in raw_questions:
        q_num = rq["number"]
        subject, topic = _classify_subject_topic(rq["section"], rq["statement"])
        imgs = images_map.get(q_num, [])

        content_images = [
            {
                "src": im["src"],
                "alt": im["alt"],
                "width": im["width"],
                "height": im["height"],
            }
            for im in imgs
        ]

        q_obj: dict[str, Any] = {
            "id": f"MT-{year}-Q{q_num:02d}",
            "paperId": paper_id,
            "year": year,
            "number": q_num,
            "section": rq["section"],
            "type": rq["type"],
            "marks": rq["marks"],
            "subject": subject,
            "topic": topic,
            "content": {
                "format": "latex",
                "text": rq["statement"],
                **({"images": content_images} if content_images else {}),
            },
            "answer": rq["answer"],
            "explanation": None,
            "verificationStatus": "pending",
            "verificationFlags": rq["flags"],
            "source": {
                "pdf": public_pdf,
                "page": rq["sourcePage"],
            },
        }
        if rq["type"] in ("MCQ", "MSQ"):
            q_obj["options"] = rq["options"]

        questions_out.append(q_obj)

    questions_out.sort(key=lambda item: item["number"])
    validation_report = validate_paper_questions(questions_out, expected_total=65)

    total_marks = sum(q["marks"] for q in questions_out) if questions_out else None

    paper_meta: dict[str, Any] = {
        "id": paper_id,
        "year": year,
        "title": f"GATE Metallurgical Engineering (MT) {year}",
        "subject": "Metallurgical Engineering",
        "durationMinutes": 180,
        "totalQuestions": len(questions_out) if questions_out else None,
        "totalMarks": total_marks,
        "pdfUrl": public_pdf,
        "availabilityStatus": "available" if questions_out else "unavailable",
        "markingScheme": {
            "mcq1MarkNegative": round(1 / 3, 6),
            "mcq2MarkNegative": round(2 / 3, 6),
            "msqNegative": 0,
            "msqPartialCredit": False,
            "natNegative": 0,
        },
    }

    papers_dir = root / "data" / "papers"
    questions_dir = root / "data" / "questions"
    papers_dir.mkdir(parents=True, exist_ok=True)
    questions_dir.mkdir(parents=True, exist_ok=True)

    (papers_dir / f"{year}.json").write_text(
        json.dumps(paper_meta, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    (questions_dir / f"{year}.json").write_text(
        json.dumps(questions_out, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    return {
        "paper": paper_meta,
        "validation": validation_report,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate GATE MT paper & question JSON from PDF.")
    parser.add_argument("pdf_path", help="Path to the input GATE MT PDF.")
    parser.add_argument("--year", type=int, required=True, help="Examination year (e.g. 2022).")
    parser.add_argument(
        "--project-root",
        default=".",
        help="Path to the Next.js project root containing data/ and public/.",
    )
    args = parser.parse_args()

    result = generate_year_dataset(args.pdf_path, args.year, args.project_root)
    print(json.dumps(result, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
