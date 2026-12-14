<div align="center">

<img src="GATEPREPMTV3/gateprepmt/public/logo-mark.png" alt="GATE MT Logo" width="76" height="76" />

# GATE MT — Practice & CBT Simulator Platform

**Authentic GATE Metallurgical Engineering (MT) examination simulator, 20-year PYQ archive (`2007–2026`), and a 300-test algorithmic mock engine.**

[![Next.js](https://img.shields.io/badge/Next.js-16.5.1-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-087ea4?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![KaTeX](https://img.shields.io/badge/Math-KaTeX_0.19-329b7a?style=flat-square)](https://katex.org/)
[![Supabase](https://img.shields.io/badge/Auth_%26_Sync-Supabase-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com/)

[Features](#platform-highlights) · [Mock Test Engine](#how-mock-tests-work--generation-architecture) · [CBT Engine & Analytics](#cbt-examination-engine--analytics) · [Architecture](#system-architecture) · [Setup & Scripts](#local-development--scripts)

</div>

---

## Platform Highlights

| Pillar | Scale & Coverage | Key Capabilities |
| :--- | :--- | :--- |
| **Previous Year Papers** | **20 Years (`2007–2026`)** · `1,335` Questions | Full `180m` GATE CBT simulator, downloadable official PDFs, verified IIT final keys (`1,232` keys + `7` official `MTA`), and `800` step-by-step explanations |
| **PYQ Question Bank** | **7 Core Subjects** + General Aptitude | Subject-first launcher, topic/type/marks/year filters, search by ID or equation, bookmarking, Mistake Notebook mode, and progress rings |
| **Algorithmic Mock Tests** | **300 Curated Tests** · `1,733` Verified Items | `150` Full-Length Mocks (`65Q / 100M`), `100` Subject Tests (`15Q / 25M`), `50` Topic Mini-Tests (`10Q / 16M`) with `0` template repeats per exam |
| **Post-Exam Analytics** | **Server-Verified Evaluation** (`/api/evaluate`) | Section & question-type splits, **subject-wise breakdown**, **per-question active timing**, negative-mark loss audit, and one-click weak-subject drills |
| **Cloud Sync Footprint** | **< 500 MB Free-Tier Safe** | All PDFs, figures, and JSONs live in Git/Vercel (`0 MB` Supabase Storage); Supabase only stores compact user profiles & 2-byte progress outcome codes |

---

## System Architecture

The platform runs **database-free for examination content**—serving validated static JSON catalogs via Next.js App Router while keeping active CBT sessions resilient in `localStorage` and syncing compact study progress to Supabase when signed in.

```mermaid
flowchart LR
    subgraph Content["Static Repository Assets (Git + Vercel)"]
        PYQ["data/papers/*.json & data/questions/*.json\n(2007–2026 · 1,335 PYQs)"]
        MPOOL["data/mocks/pool.json\n(1,733 Verified Mock Items)"]
        MCAT["data/mocks/catalog.json\n(300 Manifests · questionIds)"]
        IMG["public/questions/*/images/*\n& public/papers/*.pdf"]
    end

    subgraph Runtime["Next.js 16 App Router Engine"]
        DATA["lib/data.ts & lib/mocks.ts\n(Schema Validation + Pool Assembly)"]
        CBT["CBTExamSession\n(Timer, Palette, Time-Per-Q Tracking)"]
        EVAL["POST /api/evaluate\n(lib/marking.ts Scoring)"]
    end

    subgraph Persistence["Browser & Cloud State"]
        LS["localStorage\n(Active Attempts, Results, Bookmarks, Progress)"]
        SB["Supabase Auth + Postgres\n(profiles & compact question_progress)"]
    end

    PYQ --> DATA
    MPOOL --> DATA
    MCAT --> DATA
    IMG --> CBT
    DATA --> CBT
    CBT --> LS
    CBT --> EVAL
    EVAL --> LS
    LS <-->|"Single Batch Upsert (~60B/row)"| SB
```

---

## How Mock Tests Work — Generation Architecture

Rather than duplicating `16,750+` question JSON payloads across `300` separate files—or risking unverified, hallucinated numerical keys—the mock subsystem uses a **decoupled Pool + Manifest engine** generated deterministically in Python (`scripts/mock-generation/`) and assembled on demand in TypeScript (`lib/mocks.ts`).

### 1. Why a Normalized Pool + Manifest Design?

1. **Compact Storage & Fast Builds:**
   All `300` mock tests share a single normalized pool ([`data/mocks/pool.json`](GATEPREPMTV3/gateprepmt/data/mocks/pool.json), `1,733` questions) paired with lightweight test manifests ([`data/mocks/catalog.json`](GATEPREPMTV3/gateprepmt/data/mocks/catalog.json)) that store only metadata and ordered `questionIds`.
2. **Runtime Assembly (`lib/mocks.ts`):**
   `getMockPaperById(mockId)` loads and validates the manifest and pool once (cached in module memory), resolves each `questionId` into its full `Question` object, assigns sequential numbers `1..N`, computes `totalMarks` and `verifiedKeysCount`, and feeds the exact same `<CBTExam />` and `/api/evaluate` pipeline used by Previous Year Papers.

```mermaid
flowchart TD
    SEED["Seeded RNG · random.Random(202603)"]
    T1["build_thermo_phy_mech(rng, variants=18)\nThermo, Physical & Mechanical Templates"]
    T2["build_ext_mfg_math_ga(rng, variants=18)\nExtractive, Mfg, Engg Math & GA Templates"]
    CB["build_conceptual_bank(rng)\nTextbook-Verified MCQ & MSQ Bank"]

    POOL["1,733 Verified Pool Items\n(972 NAT · 572 MCQ · 189 MSQ · 152 Template Families)"]
    BUCKETS["Indexed Buckets\n(subject, marks, type) & (subject, marks)"]

    PICK["pick_balanced()\n1. Exclude already picked QID & templateId\n2. Sort by (usage_count, last_used_idx, rng)\n3. Enforce distinct templates per test"]

    FULL["150 Full-Length Mocks\nMOCK-FULL-001..150 (65 Qs · 100 Marks · 180 min)"]
    SUBJ["100 Subject-Wise Tests\nMOCK-SUBJ-001..100 (15 Qs · 25 Marks · 45 min)"]
    TOPIC["50 Topic Mini-Tests\nMOCK-TOPIC-001..050 (10 Qs · 16 Marks · 30 min)"]
    QA["verify_mocks.py\nZero-Error Invariant & Overlap Audit"]

    SEED --> T1 & T2 & CB --> POOL --> BUCKETS --> PICK
    PICK --> FULL & SUBJ & TOPIC --> QA
```

---

### 2. Two-Track Question Synthesis (`Pool = 1,733 Questions`)

Every item in `pool.json` carries a `templateId`, `verificationStatus: "verified"`, and a step-by-step KaTeX `explanation`.

#### A. Parameterized Physics & Numerical Templates (`variants=18`)
[`templates_thermo_phy_mech.py`](GATEPREPMTV3/gateprepmt/scripts/mock-generation/templates_thermo_phy_mech.py) and [`templates_ext_mfg_math_ga.py`](GATEPREPMTV3/gateprepmt/scripts/mock-generation/templates_ext_mfg_math_ga.py) model canonical GATE MT equations—such as Gibbs free energy & $\ln K_{\text{eq}}$, Sieverts' law, Hall–Petch strengthening, Griffith fracture, Orowan bypass stress, Faraday electrolysis, Bond's comminution law, Fickian diffusion, Chvorinov's solidification rule, and engineering mathematics—generating **18 physically realistic parameter combinations** per problem family:

* **`make_nat()` (`972` questions):** Computes the exact floating-point result rounded to `precision`, automatically derives an exam-authentic `[min, max]` tolerance window around `exact` (or applies an explicit physical `tol`), and stores `{"min", "max", "exact", "unit"}` alongside an instantiated step-by-step solution.
* **`make_num_mcq()`:** Computes the true value plus realistic misconception values (`wrong_values`, such as forgetting unit conversions, sign inversions, or diameter vs. radius errors), enforces uniqueness via deterministic fallback multipliers, shuffles `[A, B, C, D]`, and records the matching option ID.

#### B. Textbook-Verified Conceptual MCQ & MSQ Bank
[`conceptual_bank.py`](GATEPREPMTV3/gateprepmt/scripts/mock-generation/conceptual_bank.py) builds conceptual `MCQ` (`572` total across the pool) and multi-select `MSQ` (`189` total across the pool) questions via `make_mcq()` and `make_msq()`:

* Every `MCQ` validates that 3 distractors are strictly distinct from the correct option, shuffles the 4 options with the seeded RNG, and maps `answer: [ans_id]`.
* Every `MSQ` takes 4 `(statement, is_true)` tuples, asserts at least one true statement and 4 unique option strings, shuffles their order, and derives the exact sorted subset `answer: [...]`.

#### Pool Distribution by Subject & Format

| Subject | Pool Size | Role in Mocks |
| :--- | :---: | :--- |
| **Thermodynamics & Rate Processes** | `279` | 10 Qs per Full Mock (`16` marks) + Subject Tests + 2 Topic Clusters |
| **Physical Metallurgy** | `261` | 10 Qs per Full Mock (`15` marks) + Subject Tests + 3 Topic Clusters |
| **Mechanical Metallurgy** | `259` | 9 Qs per Full Mock (`14` marks) + Subject Tests + 2 Topic Clusters |
| **Extractive Metallurgy** | `240` | 9 Qs per Full Mock (`14` marks) + Subject Tests + 3 Topic Clusters |
| **Manufacturing Processes** | `240` | 8 Qs per Full Mock (`12` marks) + Subject Tests + 2 Topic Clusters |
| **General Aptitude** | `232` | 10 Qs per Full Mock (`15` marks) + Subject Tests + 1 Topic Cluster |
| **Engineering Mathematics** | `222` | 9 Qs per Full Mock (`14` marks) + Subject Tests + 2 Topic Clusters |
| **Total Verified Pool** | **`1,733`** | **`972` NAT · `572` MCQ · `189` MSQ** across **`152` `templateId` families** |

---

### 3. Exact Full-Length Blueprint (`65 Questions · 100 Marks · 180 Minutes`)

Each of the `150` Full-Length Mocks (`MOCK-FULL-001` through `MOCK-FULL-150`) is assembled slot-by-slot from `FULL_BLUEPRINT` in [`generate_mocks.py`](GATEPREPMTV3/gateprepmt/scripts/mock-generation/generate_mocks.py), ordered cleanly with **General Aptitude (`Q1–Q10`, 15 marks)** followed by **Metallurgical Engineering (`Q11–Q65`, 85 marks)**:

| Section / Subject | 1-Mark (`MCQ / MSQ / NAT`) | 2-Mark (`MCQ / MSQ / NAT`) | Questions | Total Marks |
| :--- | :---: | :---: | :---: | :---: |
| **General Aptitude** | `5 / 0 / 0` | `5 / 0 / 0` | `10` | `15` |
| **Engineering Mathematics** | `2 / 0 / 1` | `1 / 1 / 3` | `8` | `13` |
| **Thermodynamics & Rate Processes** | `2 / 1 / 2` | `2 / 1 / 3` | `11` | `17` |
| **Physical Metallurgy** | `2 / 1 / 2` | `1 / 1 / 3` | `10` | `15` |
| **Mechanical Metallurgy** | `2 / 1 / 1` | `1 / 1 / 3` | `9` | `14` |
| **Extractive Metallurgy** | `2 / 1 / 1` | `1 / 1 / 3` | `9` | `14` |
| **Manufacturing Processes** | `2 / 1 / 1` | `1 / 1 / 2` | `8` | `12` |
| **Total Full-Length Exam** | **`17 MCQ · 5 MSQ · 8 NAT`** | **`12 MCQ · 6 MSQ · 17 NAT`** | **`65`** | **`100`** |

> **Marking Scheme:** Matches official GATE MT grading—MCQ `1M` (`-1/3`), MCQ `2M` (`-2/3`), MSQ (`0` negative, no partial credit), NAT (`0` negative).

### 4. Balanced Anti-Overlap Selection (`pick_balanced`)

If mocks simply sampled questions uniformly at random, consecutive tests would repeat formulas or reuse the same question IDs. Instead, `pick_balanced()` tracks global `usage_count` and `last_used` test index across all `300` mocks:

1. **Template Exclusion Inside an Exam:** For Full-Length (`150`) and Subject-Wise (`100`) mocks, `allow_same_template=False` guarantees **no two questions in the same paper share a `templateId`**. You will never solve two numerical variants of Sieverts' law in the same exam.
2. **Global Least-Used Priority:** Candidates in each `(subject, marks, type)` bucket are sorted by `(usage_count[id], last_used.get(id, -9999), rng.random())`, ensuring the entire `1,733`-question pool rotates evenly before any question reappears.
3. **Subject & Topic Tiers:**
   * **100 Subject-Wise Tests (`MOCK-SUBJ-001..100`):** Round-robin across the 7 subjects—`5 × 1M + 10 × 2M = 15 Qs / 25 Marks` (`45 min`), with zero template repetition.
   * **50 Topic Mini-Tests (`MOCK-TOPIC-001..050`):** Cycles across `15` high-yield `TOPIC_CLUSTERS`—`4 × 1M + 6 × 2M = 10 Qs / 16 Marks` (`30 min`), drawing targeted variants from each topic cluster.

### 5. Automated QA & Overlap Verification (`verify_mocks.py`)

Running [`verify_mocks.py`](GATEPREPMTV3/gateprepmt/scripts/mock-generation/verify_mocks.py) enforces strict mathematical and structural invariants before any deployment:
- `1,733 / 1,733` pool items verified (`verificationStatus === "verified"`, non-empty LaTeX stem & explanation, 4 unique options for MCQ/MSQ, `min <= exact <= max` for NAT).
- `300 / 300` manifests match exact category totals (`150` full, `100` subject, `50` topic), question counts, mark totals, and `15 / 85` GA-to-MT splits.
- **Measured Adjacent-Window (next-5) Full-Mock Overlap:** **`min = 1`**, **`avg = 1.80`**, **`max = 5` out of `65` questions**.

---

## CBT Examination Engine & Analytics

The shared CBT engine (`components/cbt/`) powers both Previous Year Papers (`/papers/[year]/test`) and Mock Tests (`/mock-tests/[mockId]/test`):

* **Drift-Free Persistent Timer:** Anchored to a stored `endAt` timestamp in `localStorage` rather than raw interval ticks; persists across refreshes, warns at `5:00` and `1:00`, and triggers automatic evaluation at `00:00`.
* **Authentic Controls & Palette:** Interactive 5-state Question Palette (*Not Visited*, *Not Answered*, *Answered*, *Marked for Review*, *Answered & Marked*), scientific calculator modal, full question-paper overview modal, font-size scaler (`A- / A / A+`), fullscreen toggle, and keyboard shortcuts (`N` / `→` Save & Next, `P` / `←` Previous, `M` Mark for Review).
* **Active Per-Question Time Tracking:** Measures seconds spent per `questionId` on navigation boundaries and 10-second checkpoints, pausing automatically via `visibilitychange` when switching browser tabs.
* **Post-Exam Result Analytics (`/results/[attemptId]`):**
  * Overall KPIs, accuracy %, negative marks lost, **Type Breakdown** (`MCQ / MSQ / NAT`), and **Section Breakdown** (`GA / MT`).
  * **Subject-Wise Performance Breakdown:** Score, accuracy badge, negative marks lost, active time per subject, and direct **Drill Subject** / **Mistake Notebook** CTAs.
  * **Time Management Insights:** Total active time, average seconds per attempted question, and top highest time-sink questions, plus a **Sort by Time / Slowest First** toggle inside **Detailed Answer Review**.
* **Mistake Notebook Sync:** Submitting a PYQ CBT attempt automatically syncs graded canonical `MT-*` outcomes (`correct` / `incorrect`) into `progress-store.ts` (and a single idempotent Supabase upsert per `attemptId`), allowing instant filtering at `/questions?subject=all&progress=incorrect`.

---

## PYQ Dataset (`2007–2026`) & PDF Extraction Pipeline

* **Dataset Status:** `1,335` questions across `20` years (`2007–2026`), `0` empty-text entries, `0` KaTeX parse errors, `0` broken image references.
* **Answer Key Integrity:** `2008–2026` incorporate verified official IIT answer keys (`1,232` verified answers + `7` official `MTA` *Marks to All* declarations). Years without a published official IIT key (`2007`, `85` questions) remain transparently flagged as `pending`—keys are never fabricated.
* **PDF Extraction Pipeline (`scripts/pdf-extraction/`):** PyMuPDF (`pymupdf`) pipeline supporting reading-order extraction, OCR fallback hooks, watermark removal, diagram cropping, and strict validation checks (`validate_questions.py`).

---

## Project Layout

```text
GATEPREPMTV3/
├── readme.md                              # Root project & architecture documentation
└── GATEPREPMTV3/gateprepmt/               # Next.js 16 Application Root
    ├── app/                               # App Router pages & /api/evaluate route
    │   ├── papers/                        # PYQ catalog, [year] details, instructions, CBT test
    │   ├── questions/                     # Subject selector, filters, Mistake Notebook mode
    │   ├── mock-tests/                    # 300-test catalog (Full, Subject, Topic) + CBT test
    │   ├── results/[attemptId]/           # Analytics summary, time insights & answer review
    │   └── login/ & profile/              # Email + Google OAuth & student progress overview
    ├── components/
    │   ├── cbt/                           # ExamHeader, Timer, Palette, Calculator, CBTExamSession
    │   ├── mocks/                         # Catalog filters & launch cards
    │   ├── questions/                     # MathRenderer (KaTeX), QuestionImage zoom, Mcq/Msq/Nat
    │   └── results/                       # ResultSummary, ResultAnalytics, AnswerReview
    ├── data/
    │   ├── papers/*.json                  # 2007–2026 exam metadata & marking schemes
    │   ├── questions/*.json               # 1,335 PYQ entries (schema-validated)
    │   └── mocks/{catalog,pool}.json      # 300 manifests + 1,733 verified mock pool items
    ├── lib/
    │   ├── data.ts & mocks.ts             # Cached loaders & manifest-to-paper assembler
    │   ├── marking.ts                     # MCQ / MSQ / NAT (ranges + exact) evaluator
    │   ├── exam-storage.ts                # localStorage attempt & result persistence
    │   └── progress-store.ts              # Local + batch Supabase progress & Mistake Notebook sync
    ├── public/
    │   ├── papers/*.pdf                   # Official downloadable GATE MT PDFs
    │   └── questions/*/images/            # Clean white-background diagrams & micrographs
    ├── scripts/
    │   ├── mock-generation/               # Deterministic 300-mock generator & QA suite
    │   └── pdf-extraction/                # PyMuPDF PDF-to-JSON extraction & validator
    └── supabase/schema.sql                # Minimal RLS schema (profiles + question_progress)
```

---

## Local Development & Scripts

### 1. Run the Next.js Application
```bash
cd GATEPREPMTV3/gateprepmt
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000). To enable optional cloud sync across devices, configure `.env.local` using [`supabase/README.md`](GATEPREPMTV3/gateprepmt/supabase/README.md) (`NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`) and execute [`supabase/schema.sql`](GATEPREPMTV3/gateprepmt/supabase/schema.sql).

### 2. Type Check, Lint & Production Build
```bash
cd GATEPREPMTV3/gateprepmt
npx tsc --noEmit
npm run lint
npm run build
```

### 3. Regenerate & Verify the 300 Mock Tests
```bash
cd GATEPREPMTV3/gateprepmt
python scripts/mock-generation/generate_mocks.py
python scripts/mock-generation/verify_mocks.py
```

---

<div align="center">

Built for GATE Metallurgical Engineering aspirants · Contributors: **Abhay Singh** & **Arpit Mishra**

</div>
