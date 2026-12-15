"""Strict QA verifier for generated GATE MT mock question pool & 300 mock manifests."""

from __future__ import annotations

import json
import math
import os
from collections import Counter

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
MOCKS_DIR = os.path.join(PROJECT_ROOT, "data", "mocks")


def main() -> None:
    pool_path = os.path.join(MOCKS_DIR, "pool.json")
    catalog_path = os.path.join(MOCKS_DIR, "catalog.json")

    with open(pool_path, encoding="utf-8") as f:
        pool = json.load(f)
    with open(catalog_path, encoding="utf-8") as f:
        catalog = json.load(f)

    errors: list[str] = []
    qmap: dict[str, dict] = {}

    # 1. Verify every pool question
    for q in pool:
        qid = q.get("id")
        if not qid or qid in qmap:
            errors.append(f"Duplicate/missing question id: {qid}")
            continue
        qmap[qid] = q

        if q.get("verificationStatus") != "verified":
            errors.append(f"{qid}: verificationStatus != verified")
        if not q.get("explanation") or not str(q["explanation"]).strip():
            errors.append(f"{qid}: missing explanation")
        if q.get("marks") not in (1, 2):
            errors.append(f"{qid}: invalid marks {q.get('marks')}")
        text = (q.get("content") or {}).get("text", "")
        if not text.strip():
            errors.append(f"{qid}: empty question text")

        qtype = q.get("type")
        ans = q.get("answer")
        if qtype in ("MCQ", "MSQ"):
            opts = q.get("options") or []
            if len(opts) != 4:
                errors.append(f"{qid}: expected 4 options, got {len(opts)}")
            opt_ids = [o.get("id") for o in opts]
            opt_texts = [o.get("text") for o in opts]
            if opt_ids != ["A", "B", "C", "D"]:
                errors.append(f"{qid}: invalid option IDs {opt_ids}")
            if len(set(opt_texts)) != 4:
                errors.append(f"{qid}: duplicate option texts {opt_texts}")
            if not isinstance(ans, list) or len(ans) == 0:
                errors.append(f"{qid}: empty MCQ/MSQ answer {ans}")
            elif qtype == "MCQ" and len(ans) != 1:
                errors.append(f"{qid}: MCQ must have exactly 1 answer, got {ans}")
            elif any(a not in opt_ids for a in ans):
                errors.append(f"{qid}: answer {ans} outside option IDs")
        elif qtype == "NAT":
            if not isinstance(ans, dict):
                errors.append(f"{qid}: NAT answer must be dict, got {ans}")
            else:
                lo, hi, ex = ans.get("min"), ans.get("max"), ans.get("exact")
                if not all(isinstance(v, (int, float)) and math.isfinite(v) for v in (lo, hi, ex)):
                    errors.append(f"{qid}: non-finite NAT values {ans}")
                elif not (lo <= ex <= hi):
                    errors.append(f"{qid}: NAT invariant min <= exact <= max violated: {ans}")
        else:
            errors.append(f"{qid}: invalid type {qtype}")

    # 2. Verify all 300 manifests
    if len(catalog) != 300:
        errors.append(f"Expected 300 manifests, got {len(catalog)}")

    cats = Counter(m.get("category") for m in catalog)
    if cats.get("mock_full") != 150 or cats.get("mock_subject") != 100 or cats.get("mock_topic") != 50:
        errors.append(f"Unexpected category counts: {dict(cats)}")

    full_overlaps = []
    full_sets: list[set[str]] = []

    for m in catalog:
        mid = m["id"]
        qids = m.get("questionIds", [])
        if len(qids) != len(set(qids)):
            errors.append(f"{mid}: duplicate questionIds in single test")
        if len(qids) != m.get("totalQuestions"):
            errors.append(f"{mid}: totalQuestions mismatch")

        qs = [qmap.get(qid) for qid in qids]
        if any(x is None for x in qs):
            errors.append(f"{mid}: missing question references")
            continue

        marks_sum = sum(x["marks"] for x in qs)
        if marks_sum != m.get("totalMarks"):
            errors.append(f"{mid}: marks sum {marks_sum} != totalMarks {m.get('totalMarks')}")

        # Ensure zero duplicate templateId in Full & Subject tests
        if m["category"] in ("mock_full", "mock_subject"):
            tids = [x.get("templateId", x["id"]) for x in qs]
            if len(tids) != len(set(tids)):
                errors.append(f"{mid}: duplicate templateId inside test")

        # Verify every referenced SVG/image file exists under public/
        for x in qs:
            for img in (x.get("content") or {}).get("images") or []:
                img_path = os.path.join(PROJECT_ROOT, "public", img["src"].lstrip("/"))
                if not os.path.exists(img_path):
                    errors.append(f"{mid}/{x['id']}: missing image file {img_path}")

        if m["category"] == "mock_full":
            if len(qs) != 65 or marks_sum != 100:
                errors.append(f"{mid}: full mock must be 65Q/100M, got {len(qs)}Q/{marks_sum}M")
            ga = qs[:10]
            mt = qs[10:]
            if any(x["subject"] != "General Aptitude" for x in ga):
                errors.append(f"{mid}: Q1-Q10 must all be General Aptitude")
            if sum(x["marks"] for x in ga) != 15 or sum(x["marks"] for x in mt) != 85:
                errors.append(f"{mid}: GA/MT mark split must be 15/85")
            if m.get("difficulty") not in ("standard", "tough", "rank_booster"):
                errors.append(f"{mid}: invalid difficulty {m.get('difficulty')}")
            d_cnt = sum(1 for x in qs if (x.get("content") or {}).get("images"))
            if d_cnt < 7:
                errors.append(f"{mid}: expected >=7 diagram questions, got {d_cnt}")
            full_sets.append(set(qids))

    # Measure max/avg overlap between consecutive full mocks & first 15 full mocks
    for i in range(len(full_sets)):
        for j in range(i + 1, min(i + 6, len(full_sets))):
            full_overlaps.append(len(full_sets[i] & full_sets[j]))

    if errors:
        print(f"VERIFICATION FAILED ({len(errors)} errors):")
        for e in errors[:25]:
            print(" -", e)
        raise SystemExit(1)

    print("ALL VERIFICATION CHECKS PASSED (0 errors)!")
    print(f"Verified pool size: {len(pool)} questions (100% answered & explained)")
    print(f"Catalog manifests: {dict(cats)}")
    print(f"Adjacent window (next-5) full-mock overlap: min={min(full_overlaps)}, avg={sum(full_overlaps)/len(full_overlaps):.2f}, max={max(full_overlaps)} / 65")


if __name__ == "__main__":
    main()
