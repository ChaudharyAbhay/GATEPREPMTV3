"""Generates verified Mock Test Question Pool (data/mocks/pool.json),
crisp SVG diagram assets (public/mocks/images/), and 300 stratified Mock Test manifests (data/mocks/catalog.json):
- 150 Full-Length GATE MT Mocks (65 Qs, 100 Marks, 180 min; exact 35 MCQ / 7 MSQ / 23 NAT split; 8-11 diagrams each)
  * #001-#050: Standard GATE Level
  * #051-#100: IIT Tough
  * #101-#150: Rank Booster
- 100 Subject-Wise Tests (15 Qs, 25 Marks, 45 min)
- 50 Topic Mini-Tests (10 Qs, 16 Marks, 30 min)
"""

from __future__ import annotations

import json
import os
import random
from collections import Counter, defaultdict

from conceptual_bank import build_conceptual_bank
from diagrams import build_diagram_questions
from templates_ext_mfg_math_ga import build_ext_mfg_math_ga
from templates_hard import build_hard_bank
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

# Exact GATE MT (2021-2026) 65-question, 100-mark proportional blueprint:
# 15 GA + 13 Engg Math + 16 Thermo + 16 Physical + 14 Mech + 14 Ext + 12 Mfg = 100 Marks
# Question Types: 35 MCQ / 7 MSQ / 23 NAT (matches 2021-2026 avg 35.3 / 6.5 / 23.2)
FULL_BLUEPRINT = [
    ("General Aptitude", 1, "MCQ", 5),
    ("General Aptitude", 2, "MCQ", 5),

    ("Engineering Mathematics", 1, "MCQ", 2),
    ("Engineering Mathematics", 1, "NAT", 1),
    ("Engineering Mathematics", 2, "MCQ", 2),
    ("Engineering Mathematics", 2, "MSQ", 1),
    ("Engineering Mathematics", 2, "NAT", 2),

    ("Thermodynamics & Rate Processes", 1, "MCQ", 2),
    ("Thermodynamics & Rate Processes", 1, "MSQ", 1),
    ("Thermodynamics & Rate Processes", 1, "NAT", 1),
    ("Thermodynamics & Rate Processes", 2, "MCQ", 2),
    ("Thermodynamics & Rate Processes", 2, "MSQ", 1),
    ("Thermodynamics & Rate Processes", 2, "NAT", 3),

    ("Physical Metallurgy", 1, "MCQ", 2),
    ("Physical Metallurgy", 1, "MSQ", 1),
    ("Physical Metallurgy", 1, "NAT", 1),
    ("Physical Metallurgy", 2, "MCQ", 2),
    ("Physical Metallurgy", 2, "MSQ", 1),
    ("Physical Metallurgy", 2, "NAT", 3),

    ("Mechanical Metallurgy", 1, "MCQ", 2),
    ("Mechanical Metallurgy", 1, "NAT", 2),
    ("Mechanical Metallurgy", 2, "MCQ", 2),
    ("Mechanical Metallurgy", 2, "MSQ", 1),
    ("Mechanical Metallurgy", 2, "NAT", 2),

    ("Extractive Metallurgy", 1, "MCQ", 3),
    ("Extractive Metallurgy", 1, "NAT", 1),
    ("Extractive Metallurgy", 2, "MCQ", 2),
    ("Extractive Metallurgy", 2, "NAT", 3),

    ("Manufacturing Processes", 1, "MCQ", 3),
    ("Manufacturing Processes", 1, "MSQ", 1),
    ("Manufacturing Processes", 1, "NAT", 2),
    ("Manufacturing Processes", 2, "MCQ", 1),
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


def has_diagram(q: dict) -> bool:
    return bool((q.get("content") or {}).get("images"))


def get_difficulty_tier(idx_1_based: int, total: int) -> tuple[str, float, int]:
    """Return (tier_key, target_question_difficulty, target_diagram_count)."""
    if total == 150:
        if idx_1_based <= 50:
            return ("standard", 1.75, 8)
        if idx_1_based <= 100:
            return ("tough", 2.35, 9)
        return ("rank_booster", 2.85, 10)
    mod = (idx_1_based - 1) % 3
    if mod == 0:
        return ("standard", 1.85, 2)
    if mod == 1:
        return ("tough", 2.35, 2)
    return ("rank_booster", 2.85, 3)


def pick_balanced(
    candidates: list[dict],
    needed: int,
    used_qids: set[str],
    used_templates: set[str],
    usage_count: Counter,
    last_used: dict[str, int],
    rng: random.Random,
    target_diff: float = 2.0,
    prefer_diagrams: int = 0,
    allow_same_template: bool = False,
) -> list[dict]:
    avail = [
        q for q in candidates
        if q["id"] not in used_qids
        and (allow_same_template or q.get("templateId", q["id"]) not in used_templates)
    ]

    def sort_key(q: dict, want_diagram: bool = False):
        diag_pen = 0 if (want_diagram and has_diagram(q)) else (1 if want_diagram else 0)
        diff_gap = abs(q.get("difficulty", 2) - target_diff)
        # Keep question pool usage strongly balanced while nudging difficulty tier match
        return (
            diag_pen,
            usage_count[q["id"]],
            round(diff_gap, 1),
            last_used.get(q["id"], -9999),
            rng.random(),
        )

    picked: list[dict] = []

    # Optionally prioritize diagram questions first in this bucket
    if prefer_diagrams > 0:
        diag_avail = [q for q in avail if has_diagram(q)]
        diag_avail.sort(key=lambda q: sort_key(q, want_diagram=True))
        for q in diag_avail:
            tid = q.get("templateId", q["id"])
            if not allow_same_template and tid in used_templates:
                continue
            picked.append(q)
            used_qids.add(q["id"])
            used_templates.add(tid)
            if len(picked) >= min(needed, prefer_diagrams):
                break

    if len(picked) < needed:
        rest = [
            q for q in avail
            if q["id"] not in used_qids
            and (allow_same_template or q.get("templateId", q["id"]) not in used_templates)
        ]
        rest.sort(key=lambda q: sort_key(q, want_diagram=False))
        for q in rest:
            tid = q.get("templateId", q["id"])
            if not allow_same_template and tid in used_templates:
                continue
            picked.append(q)
            used_qids.add(q["id"])
            used_templates.add(tid)
            if len(picked) == needed:
                break

    if len(picked) < needed and allow_same_template:
        remaining = [q for q in candidates if q["id"] not in used_qids]
        remaining.sort(key=lambda q: sort_key(q, want_diagram=False))
        for q in remaining:
            picked.append(q)
            used_qids.add(q["id"])
            if len(picked) == needed:
                break

    if len(picked) < needed:
        raise ValueError(f"Insufficient distinct templates/questions: need {needed}, got {len(picked)} from {len(candidates)}")
    return picked


def main() -> None:
    rng = random.Random(202603)

    pool: list[dict] = []
    pool.extend(build_thermo_phy_mech(rng, variants=18))
    pool.extend(build_ext_mfg_math_ga(rng, variants=18))
    pool.extend(build_conceptual_bank(rng))
    pool.extend(build_diagram_questions(rng))
    pool.extend(build_hard_bank(rng, variants=16))

    buckets = defaultdict(list)
    by_subject_marks = defaultdict(list)
    for q in pool:
        buckets[(q["subject"], q["marks"], q["type"])].append(q)
        by_subject_marks[(q["subject"], q["marks"])].append(q)

    usage_count: Counter = Counter()
    last_used: dict[str, int] = {}
    catalog: list[dict] = []
    global_idx = 0

    tier_label_map = {
        "standard": "Standard GATE",
        "tough": "IIT Tough",
        "rank_booster": "Rank Booster",
    }

    # 1. Generate 150 Full-Length GATE MT Mocks (65 Qs, 100 Marks, 180 min)
    for i in range(1, 151):
        global_idx += 1
        tier, target_diff, target_diags = get_difficulty_tier(i, 150)
        used_qids: set[str] = set()
        used_templates: set[str] = set()
        chosen: list[dict] = []

        # Track diagram quota gently across buckets so every full mock lands at 8-11 diagrams
        diags_picked = 0
        for subj, marks, qtype, count in FULL_BLUEPRINT:
            cand = buckets[(subj, marks, qtype)]
            has_diag_here = sum(1 for q in cand if has_diagram(q) and q["id"] not in used_qids)
            want_diag = 1 if (has_diag_here > 0 and diags_picked < target_diags) else 0
            # Allow up to 2 diagrams in heavy 2m NAT buckets if we need more diagrams
            if marks == 2 and qtype == "NAT" and subj in ("Physical Metallurgy", "Thermodynamics & Rate Processes", "Mechanical Metallurgy") and diags_picked + 1 < target_diags:
                want_diag = min(2, count)

            picked = pick_balanced(
                cand,
                count,
                used_qids,
                used_templates,
                usage_count,
                last_used,
                rng,
                target_diff=target_diff,
                prefer_diagrams=want_diag,
                allow_same_template=False,
            )
            diags_picked += sum(1 for q in picked if has_diagram(q))
            chosen.extend(picked)

        # Authentic GATE paper ordering:
        # Q1-Q5: GA 1m | Q6-Q10: GA 2m | Q11-Q35: MT 1m (randomized subjects) | Q36-Q65: MT 2m (randomized subjects)
        ga1 = [q for q in chosen if q["subject"] == "General Aptitude" and q["marks"] == 1]
        ga2 = [q for q in chosen if q["subject"] == "General Aptitude" and q["marks"] == 2]
        mt1 = [q for q in chosen if q["subject"] != "General Aptitude" and q["marks"] == 1]
        mt2 = [q for q in chosen if q["subject"] != "General Aptitude" and q["marks"] == 2]
        rng.shuffle(ga1)
        rng.shuffle(ga2)
        rng.shuffle(mt1)
        rng.shuffle(mt2)
        ordered = ga1 + ga2 + mt1 + mt2

        for q in ordered:
            usage_count[q["id"]] += 1
            last_used[q["id"]] = global_idx

        diag_count = sum(1 for q in ordered if has_diagram(q))
        catalog.append({
            "id": f"MOCK-FULL-{i:03d}",
            "year": 2026,
            "title": f"GATE MT Mock Test #{i:03d} — {tier_label_map[tier]}",
            "subject": "Metallurgical Engineering",
            "durationMinutes": 180,
            "totalQuestions": len(ordered),
            "totalMarks": sum(q["marks"] for q in ordered),
            "verifiedKeysCount": len(ordered),
            "pdfUrl": None,
            "availabilityStatus": "available",
            "category": "mock_full",
            "mockNumber": i,
            "difficulty": tier,
            "diagramCount": diag_count,
            "markingScheme": MARKING_SCHEME,
            "questionIds": [q["id"] for q in ordered],
        })

    # 2. Generate 100 Subject-Wise Tests (15 Qs = 5x1m + 10x2m = 25 Marks, 45 min)
    for i in range(1, 101):
        global_idx += 1
        tier, target_diff, target_diags = get_difficulty_tier(i, 100)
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
            target_diff=target_diff,
            prefer_diagrams=1,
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
            target_diff=target_diff,
            prefer_diagrams=max(1, target_diags - 1),
            allow_same_template=False,
        )
        rng.shuffle(p1)
        rng.shuffle(p2)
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
            "difficulty": tier,
            "diagramCount": sum(1 for q in ordered if has_diagram(q)),
            "markingScheme": MARKING_SCHEME,
            "questionIds": [q["id"] for q in ordered],
        })

    # 3. Generate 50 Topic Mini-Tests (10 Qs = 4x1m + 6x2m = 16 Marks, 30 min)
    for i in range(1, 51):
        global_idx += 1
        tier, target_diff, _ = get_difficulty_tier(i, 50)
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

        p1 = pick_balanced(t1, 4, used_qids, used_templates, usage_count, last_used, rng, target_diff=target_diff, prefer_diagrams=1, allow_same_template=True)
        p2 = pick_balanced(t2, 6, used_qids, used_templates, usage_count, last_used, rng, target_diff=target_diff, prefer_diagrams=1, allow_same_template=True)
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
            "difficulty": tier,
            "diagramCount": sum(1 for q in ordered if has_diagram(q)),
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
    print(f"Distinct templates: {len(set(q['templateId'] for q in pool))}")
    print(f"Diagram questions in pool: {sum(1 for q in pool if has_diagram(q))}")
    print(f"Mock manifests written: {len(catalog)} -> {catalog_path} ({os.path.getsize(catalog_path)/1024:.1f} KB)")
    print("Breakdown:", Counter(m["category"] for m in catalog))
    full_diags = [m["diagramCount"] for m in catalog if m["category"] == "mock_full"]
    print(f"Full-mock diagram count: min={min(full_diags)}, avg={sum(full_diags)/len(full_diags):.2f}, max={max(full_diags)}")


if __name__ == "__main__":
    main()
