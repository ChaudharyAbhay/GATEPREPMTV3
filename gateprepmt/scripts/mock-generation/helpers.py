"""Shared builders and strict invariant checks for verified GATE MT mock questions."""

from __future__ import annotations

import math
import random
from typing import Callable


def make_nat(
    qid: str,
    template_id: str,
    marks: int,
    subject: str,
    topic: str,
    text: str,
    exact: float,
    tol: float | None = None,
    precision: int = 2,
    explanation: str = "",
    unit: str | None = None,
    images: list[dict] | None = None,
    difficulty: int = 2,
) -> dict:
    section = "GA" if subject == "General Aptitude" else "MT"
    val = round(float(exact), precision)
    if tol is None:
        if precision == 0:
            tol = 0.0
        elif abs(val) >= 100:
            tol = max(round(abs(val) * 0.015, precision), 10 ** (-precision))
        elif abs(val) >= 10:
            tol = max(round(abs(val) * 0.02, precision), 0.1)
        elif abs(val) >= 1:
            tol = max(0.05, 10 ** (-precision) * 2)
        else:
            tol = max(round(abs(val) * 0.03, max(precision, 3)), 10 ** (-precision) * 2)

    low = round(val - tol, max(precision, 3))
    high = round(val + tol, max(precision, 3))
    if low > high:
        low, high = high, low

    nat_ans: dict = {"min": low, "max": high, "exact": val}
    if unit:
        nat_ans["unit"] = unit

    content: dict = {"format": "latex", "text": text}
    if images:
        content["images"] = images

    return {
        "id": qid,
        "paperId": "MOCK-POOL",
        "year": 2026,
        "number": 1,
        "section": section,
        "type": "NAT",
        "marks": marks,
        "subject": subject,
        "topic": topic,
        "difficulty": difficulty,
        "templateId": template_id,
        "content": content,
        "answer": nat_ans,
        "explanation": explanation.strip(),
        "verificationStatus": "verified",
    }


def make_mcq(
    qid: str,
    template_id: str,
    marks: int,
    subject: str,
    topic: str,
    text: str,
    correct_text: str,
    distractors: list[str],
    explanation: str,
    rng: random.Random,
    images: list[dict] | None = None,
    difficulty: int = 2,
) -> dict:
    section = "GA" if subject == "General Aptitude" else "MT"
    unique_distractors: list[str] = []
    seen = {correct_text.strip()}
    for d in distractors:
        ds = d.strip()
        if ds and ds not in seen:
            seen.add(ds)
            unique_distractors.append(ds)
    if len(unique_distractors) < 3:
        raise ValueError(f"{qid}: need 3 distinct distractors, got {unique_distractors} vs {correct_text}")

    pool = [correct_text.strip()] + unique_distractors[:3]
    rng.shuffle(pool)
    labels = ["A", "B", "C", "D"]
    options = [{"id": labels[i], "text": pool[i]} for i in range(4)]
    ans_id = labels[pool.index(correct_text.strip())]

    content: dict = {"format": "latex", "text": text}
    if images:
        content["images"] = images

    return {
        "id": qid,
        "paperId": "MOCK-POOL",
        "year": 2026,
        "number": 1,
        "section": section,
        "type": "MCQ",
        "marks": marks,
        "subject": subject,
        "topic": topic,
        "difficulty": difficulty,
        "templateId": template_id,
        "content": content,
        "options": options,
        "answer": [ans_id],
        "explanation": explanation.strip(),
        "verificationStatus": "verified",
    }


def make_num_mcq(
    qid: str,
    template_id: str,
    marks: int,
    subject: str,
    topic: str,
    text: str,
    exact: float,
    wrong_values: list[float],
    fmt: Callable[[float], str],
    explanation: str,
    rng: random.Random,
    images: list[dict] | None = None,
    difficulty: int = 2,
) -> dict:
    correct_str = fmt(exact)
    dists: list[str] = []
    seen = {correct_str}
    for w in wrong_values:
        ws = fmt(w)
        if ws not in seen:
            seen.add(ws)
            dists.append(ws)
    # Deterministic fallback offsets if rounding caused a collision
    mults = [1.25, 0.75, 1.5, 0.5, 2.0, 0.85]
    for m in mults:
        if len(dists) >= 3:
            break
        cand = fmt(exact * m if abs(exact) > 1e-9 else m)
        if cand not in seen:
            seen.add(cand)
            dists.append(cand)
    return make_mcq(qid, template_id, marks, subject, topic, text, correct_str, dists[:3], explanation, rng, images=images, difficulty=difficulty)


def make_msq(
    qid: str,
    template_id: str,
    marks: int,
    subject: str,
    topic: str,
    text: str,
    statements_with_truth: list[tuple[str, bool]],
    explanation: str,
    rng: random.Random,
    images: list[dict] | None = None,
    difficulty: int = 2,
) -> dict:
    if len(statements_with_truth) != 4:
        raise ValueError(f"{qid}: MSQ must have exactly 4 options")
    if not any(t for _, t in statements_with_truth):
        raise ValueError(f"{qid}: MSQ must have at least 1 true option")

    section = "GA" if subject == "General Aptitude" else "MT"
    items = list(statements_with_truth)
    rng.shuffle(items)
    labels = ["A", "B", "C", "D"]
    options = [{"id": labels[i], "text": items[i][0].strip()} for i in range(4)]
    ans = [labels[i] for i in range(4) if items[i][1]]
    if len(set(o["text"] for o in options)) != 4:
        raise ValueError(f"{qid}: duplicate MSQ option text")

    content: dict = {"format": "latex", "text": text}
    if images:
        content["images"] = images

    return {
        "id": qid,
        "paperId": "MOCK-POOL",
        "year": 2026,
        "number": 1,
        "section": section,
        "type": "MSQ",
        "marks": marks,
        "subject": subject,
        "topic": topic,
        "difficulty": difficulty,
        "templateId": template_id,
        "content": content,
        "options": options,
        "answer": ans,
        "explanation": explanation.strip(),
        "verificationStatus": "verified",
    }
