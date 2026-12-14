"""Generates verified Mock Test Question Pool (data/mocks/pool.json) and 300 Mock Test manifests (data/mocks/catalog.json):
- 150 Full-Length GATE MT Mocks (65 Qs, 100 Marks, 180 min)
- 100 Subject-Wise Tests (15 Qs, 25 Marks, 45 min)
- 50 Topic Mini-Tests (10 Qs, 16 Marks, 30 min)
"""

from __future__ import annotations

import json
import os
import random
from collections import Counter, defaultdict

from conceptual_bank import build_conceptual_bank
from templates_ext_mfg_math_ga import build_ext_mfg_math_ga
from templates_thermo_phy_mech import build_thermo_phy_mech

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
MOCKS_DIR = os.path.join(PROJECT_ROOT, "data", "mocks")

MARKING_SCHEME = {
    "mcq1MarkNegative": 1 / 3,
    "mcq2MarkNegative": 2 / 3,
    "msqNegative": 0,
    "msqPartialCredit": False,
    "natNegative": 0,
}

# Exact 65-question, 100-mark GATE MT Full-Length blueprint
FULL_BLUEPRINT = [
    ("General Aptitude", 1, "MCQ", 5),
    ("General Aptitude", 2, "MCQ", 5),

    ("Engineering Mathematics", 1, "MCQ", 2),
    ("Engineering Mathematics", 1, "NAT", 1),
    ("Engineering Mathematics", 2, "MCQ", 1),
    ("Engineering Mathematics", 2, "MSQ", 1),
    ("Engineering Mathematics", 2, "NAT", 3),

    ("Thermodynamics & Rate Processes", 1, "MCQ", 2),
    ("Thermodynamics & Rate Processes", 1, "MSQ", 1),
    ("Thermodynamics & Rate Processes", 1, "NAT", 2),
    ("Thermodynamics & Rate Processes", 2, "MCQ", 2),
    ("Thermodynamics & Rate Processes", 2, "MSQ", 1),
    ("Thermodynamics & Rate Processes", 2, "NAT", 3),

    ("Physical Metallurgy", 1, "MCQ", 2),
    ("Physical Metallurgy", 1, "MSQ", 1),
    ("Physical Metallurgy", 1, "NAT", 2),
    ("Physical Metallurgy", 2, "MCQ", 1),
    ("Physical Metallurgy", 2, "MSQ", 1),
    ("Physical Metallurgy", 2, "NAT", 3),

    ("Mechanical Metallurgy", 1, "MCQ", 2),
    ("Mechanical Metallurgy", 1, "MSQ", 1),
    ("Mechanical Metallurgy", 1, "NAT", 1),
    ("Mechanical Metallurgy", 2, "MCQ", 1),
    ("Mechanical Metallurgy", 2, "MSQ", 1),
    ("Mechanical Metallurgy", 2, "NAT", 3),

    ("Extractive Metallurgy", 1, "MCQ", 2),
    ("Extractive Metallurgy", 1, "MSQ", 1),
    ("Extractive Metallurgy", 1, "NAT", 1),
    ("Extractive Metallurgy", 2, "MCQ", 1),
    ("Extractive Metallurgy", 2, "MSQ", 1),
    ("Extractive Metallurgy", 2, "NAT", 3),

    ("Manufacturing Processes", 1, "MCQ", 2),
    ("Manufacturing Processes", 1, "MSQ", 1),
    ("Manufacturing Processes", 1, "NAT", 1),
    ("Manufacturing Processes", 2, "MCQ", 1),
    ("Manufacturing Processes", 2, "MSQ", 1),
    ("Manufacturing Processes", 2, "NAT", 2),
]

SUBJECTS = [
    "Thermodynamics & Rate Processes",
    "Physical Metallurgy",
    "Mechanical Metallurgy",
    "Extractive Metallurgy",
    "Manufacturing Processes",
    "Engineering Mathematics",
    "General Aptitude",
]

# 25 high-yield topic clusters -> 2 mini-tests each = 50 Topic Mini-Tests
TOPIC_CLUSTERS = [
    ("Metallurgical Thermodynamics", "Thermodynamics & Rate Processes", ["Metallurgical Thermodynamics", "Solution Thermodynamics", "Reaction Kinetics"]),
    ("Heat, Mass & Fluid Transport", "Thermodynamics & Rate Processes", ["Heat Transfer", "Mass Transfer", "Fluid Flow", "Heat & Mass Transfer"]),
    ("Crystal Structures & XRD", "Physical Metallurgy", ["Crystal Structures", "X-ray Diffraction", "Crystal Defects"]),
    ("Phase Diagrams & Solidification", "Physical Metallurgy", ["Phase Diagrams", "Solidification"]),
    ("Phase Transformations & Heat Treatment", "Physical Metallurgy", ["Phase Transformations", "Heat Treatment"]),
    ("Plastic Deformation & Strengthening", "Mechanical Metallurgy", ["Plastic Deformation", "Strengthening Mechanisms", "Elasticity"]),
    ("Fracture, Fatigue & Creep", "Mechanical Metallurgy", ["Fracture Mechanics", "Fatigue", "Creep", "Mechanical Testing"]),
    ("Mineral Processing & Comminution", "Extractive Metallurgy", ["Mineral Processing"]),
    ("Ironmaking & Steelmaking", "Extractive Metallurgy", ["Ironmaking", "Steelmaking"]),
    ("Electrometallurgy & Non-Ferrous", "Extractive Metallurgy", ["Electrometallurgy", "Non-Ferrous Extraction"]),
    ("Casting & Welding Metallurgy", "Manufacturing Processes", ["Casting", "Welding", "Welding Metallurgy", "Casting & Welding"]),
    ("Forming, Machining & Powder Metallurgy", "Manufacturing Processes", ["Metal Forming", "Sheet Metal Forming", "Machining", "Powder Metallurgy"]),
    ("Linear Algebra, Calculus & ODEs", "Engineering Mathematics", ["Linear Algebra", "Calculus", "Vector Calculus", "Differential Equations", "Complex Analysis"]),
    ("Probability & Numerical Methods", "Engineering Mathematics", ["Probability & Statistics", "Numerical Methods"]),
    ("Quantitative, Verbal & Analytical Aptitude", "General Aptitude", ["Quantitative Aptitude", "Verbal Aptitude", "Analytical Ability", "Spatial & Mensuration"]),
]


def pick_balanced(
    candidates: list[dict],
    needed: int,
    used_qids: set[str],
    used_templates: set[str],
    usage_count: Counter,
    last_used: dict[str, int],
    rng: random.Random,
    allow_same_template: bool = False,
) -> list[dict]:
    avail = [
        q for q in candidates
        if q["id"] not in used_qids
        and (allow_same_template or q.get("templateId", q["id"]) not in used_templates)
    ]
    avail.sort(
        key=lambda q: (
            usage_count[q["id"]],
            last_used.get(q["id"], -9999),
            rng.random(),
        )
    )

    picked: list[dict] = []
    for q in avail:
        tid = q.get("templateId", q["id"])
        if not allow_same_template and tid in used_templates:
            continue
        picked.append(q)
        used_qids.add(q["id"])
        used_templates.add(tid)
        if len(picked) == needed:
            return picked

    if allow_same_template:
        remaining = [q for q in candidates if q["id"] not in used_qids]
        remaining.sort(
            key=lambda q: (
                usage_count[q["id"]],
                last_used.get(q["id"], -9999),
                rng.random(),
            )
        )
        for q in remaining:
            picked.append(q)
            used_qids.add(q["id"])
            if len(picked) == needed:
                return picked

    raise ValueError(f"Insufficient distinct templates/questions: need {needed}, got {len(picked)} from {len(candidates)}")


def main() -> None:
    rng = random.Random(202603)

    pool: list[dict] = []
    pool.extend(build_thermo_phy_mech(rng, variants=18))
    pool.extend(build_ext_mfg_math_ga(rng, variants=18))
    pool.extend(build_conceptual_bank(rng))

    # Index buckets
    buckets = defaultdict(list)
    by_subject_marks = defaultdict(list)
    for q in pool:
        buckets[(q["subject"], q["marks"], q["type"])].append(q)
        by_subject_marks[(q["subject"], q["marks"])].append(q)

    usage_count: Counter = Counter()
    last_used: dict[str, int] = {}
    catalog: list[dict] = []
    global_idx = 0

    # 1. Generate 150 Full-Length GATE MT Mocks (65 Qs, 100 Marks, 180 min)
    for i in range(1, 151):
        global_idx += 1
        used_qids: set[str] = set()
        used_templates: set[str] = set()
        chosen: list[dict] = []

        for subj, marks, qtype, count in FULL_BLUEPRINT:
            picked = pick_balanced(
                buckets[(subj, marks, qtype)],
                count,
                used_qids,
                used_templates,
                usage_count,
                last_used,
                rng,
                allow_same_template=False,
            )
            chosen.extend(picked)

        ga = sorted([q for q in chosen if q["subject"] == "General Aptitude"], key=lambda x: (x["marks"], x["id"]))
        mt = sorted([q for q in chosen if q["subject"] != "General Aptitude"], key=lambda x: (x["marks"], x["subject"], x["id"]))
        ordered = ga + mt

        for q in ordered:
            usage_count[q["id"]] += 1
            last_used[q["id"]] = global_idx

        catalog.append({
            "id": f"MOCK-FULL-{i:03d}",
            "year": 2026,
            "title": f"GATE MT Full-Length Mock Test #{i:03d}",
            "subject": "Metallurgical Engineering",
            "durationMinutes": 180,
            "totalQuestions": len(ordered),
            "totalMarks": sum(q["marks"] for q in ordered),
            "verifiedKeysCount": len(ordered),
            "pdfUrl": None,
            "availabilityStatus": "available",
            "category": "mock_full",
            "mockNumber": i,
            "markingScheme": MARKING_SCHEME,
            "questionIds": [q["id"] for q in ordered],
        })

    # 2. Generate 100 Subject-Wise Tests (15 Qs = 5x1m + 10x2m = 25 Marks, 45 min)
    for i in range(1, 101):
        global_idx += 1
        subj = SUBJECTS[(i - 1) % len(SUBJECTS)]
        subj_round = ((i - 1) // len(SUBJECTS)) + 1
        used_qids = set()
        used_templates = set()

        p1 = pick_balanced(
            by_subject_marks[(subj, 1)],
            5,
            used_qids,
            used_templates,
            usage_count,
            last_used,
            rng,
            allow_same_template=False,
        )
        p2 = pick_balanced(
            by_subject_marks[(subj, 2)],
            10,
            used_qids,
            used_templates,
            usage_count,
            last_used,
            rng,
            allow_same_template=False,
        )
        ordered = p1 + p2
        for q in ordered:
            usage_count[q["id"]] += 1
            last_used[q["id"]] = global_idx

        catalog.append({
            "id": f"MOCK-SUBJ-{i:03d}",
            "year": 2026,
            "title": f"{subj} — Subject Test #{subj_round:02d}",
            "subject": subj,
            "durationMinutes": 45,
            "totalQuestions": len(ordered),
            "totalMarks": sum(q["marks"] for q in ordered),
            "verifiedKeysCount": len(ordered),
            "pdfUrl": None,
            "availabilityStatus": "available",
            "category": "mock_subject",
            "mockNumber": i,
            "markingScheme": MARKING_SCHEME,
            "questionIds": [q["id"] for q in ordered],
        })

    # 3. Generate 50 Topic Mini-Tests (10 Qs = 4x1m + 6x2m = 16 Marks, 30 min)
    for i in range(1, 51):
        global_idx += 1
        cluster_name, subj, topics = TOPIC_CLUSTERS[(i - 1) % len(TOPIC_CLUSTERS)]
        set_no = ((i - 1) // len(TOPIC_CLUSTERS)) + 1
        used_qids = set()
        used_templates = set()

        t1 = [q for q in by_subject_marks[(subj, 1)] if q["topic"] in topics]
        t2 = [q for q in by_subject_marks[(subj, 2)] if q["topic"] in topics]
        if len(t1) < 4:
            t1 = by_subject_marks[(subj, 1)]
        if len(t2) < 6:
            t2 = by_subject_marks[(subj, 2)]

        p1 = pick_balanced(t1, 4, used_qids, used_templates, usage_count, last_used, rng, allow_same_template=True)
        p2 = pick_balanced(t2, 6, used_qids, used_templates, usage_count, last_used, rng, allow_same_template=True)
        ordered = p1 + p2
        for q in ordered:
            usage_count[q["id"]] += 1
            last_used[q["id"]] = global_idx

        catalog.append({
            "id": f"MOCK-TOPIC-{i:03d}",
            "year": 2026,
            "title": f"{cluster_name} — Mini-Test #{set_no:02d}",
            "subject": subj,
            "topicFocus": cluster_name,
            "durationMinutes": 30,
            "totalQuestions": len(ordered),
            "totalMarks": sum(q["marks"] for q in ordered),
            "verifiedKeysCount": len(ordered),
            "pdfUrl": None,
            "availabilityStatus": "available",
            "category": "mock_topic",
            "mockNumber": i,
            "markingScheme": MARKING_SCHEME,
            "questionIds": [q["id"] for q in ordered],
        })

    os.makedirs(MOCKS_DIR, exist_ok=True)
    pool_path = os.path.join(MOCKS_DIR, "pool.json")
    catalog_path = os.path.join(MOCKS_DIR, "catalog.json")

    with open(pool_path, "w", encoding="utf-8") as f:
        json.dump(pool, f, ensure_ascii=False, separators=(",", ":"))

    with open(catalog_path, "w", encoding="utf-8") as f:
        json.dump(catalog, f, ensure_ascii=False, separators=(",", ":"))

    print(f"Pool questions written: {len(pool)} -> {pool_path} ({os.path.getsize(pool_path)/1024:.1f} KB)")
    print(f"Mock manifests written: {len(catalog)} -> {catalog_path} ({os.path.getsize(catalog_path)/1024:.1f} KB)")
    print("Breakdown:", Counter(m["category"] for m in catalog))


if __name__ == "__main__":
    main()
