<div align="center">

<img src="gateprepmt/public/logo-mark.png" alt="GATEPrepMT Logo" width="64" height="64" />

# GATEPrepMT

**GATE Metallurgical Engineering (MT) CBT simulator, 20-year PYQ archive, Study Hub & 300 algorithmic mocks.**

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Sync-3ecf8e?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)

[Overview](#overview) · [Mock Engine](#mock-test-engine) · [Architecture](#architecture) · [Local Setup](#local-setup)

</div>

---

## Overview

| Module | Coverage | Highlights |
| :--- | :--- | :--- |
| **PYQ Archive** | `2007–2026` · `1,335` Qs | `180m` GATE CBT mode, downloadable PDFs, official keys, & `100%` KaTeX solutions |
| **Question Bank** | `7` Core Subjects | Subject-first launcher, equation/ID search, bookmarks, & Mistake Notebook filter |
| **Mock Series** | `300` Tests · `2,247` Qs | `150` Full (`65Q/100M`), `100` Subject (`15Q/25M`), `50` Topic (`10Q/16M`), & `136` SVG diagrams |
| **Study Hub** | `/study` (`5` Tools) | Formula sheets, concept guides, cloud-synced flashcards, PYQ trends, & reference tables |
| **Client Analytics** | Zero-Proxy Scoring | Prebuilt `eval-keys`, GATE Score & AIR predictor, timing audit, & downloadable PDF scorecard |
| **Free-Tier Sync** | `< 500 MB` Footprint | Media on Git/jsDelivr (`0 MB` Supabase Storage); batched sync for profile, streak, & flashcards |

---

## Architecture

Exam papers, mock pools, diagrams, and grading bundles ship as static assets so scoring and navigation run entirely on the client, with optional batched Postgres sync for signed-in students.

```mermaid
flowchart LR
    A["Static JSON + SVG/WebP + jsDelivr PDFs"] --> B["Next.js 16 App Router (686 SSG Pages)"]
    B --> C["CBT Engine + Client Scorer (eval-keys)"]
    C --> D["localStorage (Attempts, Streak, Flashcards)"]
    D <-->|"Debounced RLS Sync"| E["Supabase Postgres"]
```

---

## Mock Test Engine

Mocks are compiled offline via [`scripts/mock-generation/`](gateprepmt/scripts/mock-generation/generate_mocks.py) into a normalized pool ([`pool.json`](gateprepmt/data/mocks/pool.json)) and `300` lightweight manifests ([`catalog.json`](gateprepmt/data/mocks/catalog.json)), then assembled on demand in [`lib/mocks.ts`](gateprepmt/lib/mocks.ts).

- **Modern GATE Format (`65 Qs · 100 Marks · 180m`):** `35 MCQ / 7 MSQ / 23 NAT`, `Q1–Q10` General Aptitude (`15M`) + `Q11–Q65` Core MT & Math (`85M`), `8–11` vector SVG diagrams per exam (`avg 9.45`), and `0` template repeats inside any paper.
- **Difficulty Tiers:** `#001–050` **Standard GATE**, `#051–100` **IIT Tough**, `#101–150` **Rank Booster** (coupled multi-step derivations & conceptual traps).

<details>
<summary><strong>Full-Length Blueprint, Pool & Verification Metrics</strong></summary>

| Subject | Pool Size | Full Mock (`Qs / Marks`) | `1M` (`MCQ/MSQ/NAT`) | `2M` (`MCQ/MSQ/NAT`) |
| :--- | :---: | :---: | :---: | :---: |
| **General Aptitude** | `255` | `10 / 15` | `5 / 0 / 0` | `5 / 0 / 0` |
| **Thermodynamics & Rate** | `379` | `10 / 16` | `2 / 1 / 1` | `2 / 1 / 3` |
| **Physical Metallurgy** | `361` | `10 / 16` | `2 / 1 / 1` | `2 / 1 / 3` |
| **Mechanical Metallurgy** | `348` | `9 / 14` | `2 / 0 / 2` | `2 / 1 / 2` |
| **Extractive Metallurgy** | `301` | `9 / 14` | `3 / 0 / 1` | `2 / 0 / 3` |
| **Engineering Mathematics** | `302` | `8 / 13` | `2 / 0 / 1` | `2 / 1 / 2` |
| **Manufacturing Processes** | `301` | `9 / 12` | `3 / 1 / 2` | `1 / 0 / 2` |
| **Total Verified Pool** | **`2,247`** | **`65 / 100`** | **`19 / 3 / 8`** | **`16 / 4 / 15`** |

- **QA Invariants ([`verify_mocks.py`](gateprepmt/scripts/mock-generation/verify_mocks.py)):** `213` unique templates, `136` SVG diagrams, `0` schema/KaTeX/image errors, adjacent-5 full-mock overlap `avg 2.62 / 65`.

</details>

<details>
<summary><strong>Repository Structure</strong></summary>

```text
gateprepmt/
├── app/                   # App Router pages (papers, questions, mock-tests, study, profile, results)
├── components/            # CBT simulator, mock catalog, study modules, KaTeX & auth UI
├── data/
│   ├── papers/ & questions/  # 2007–2026 papers + 1,335 normalized PYQs
│   └── mocks/{catalog,pool}.json
├── lib/                   # Data/mock loaders, marking, client-evaluate, predictor, PDF scorecard, sync stores
├── public/                # Prebuilt eval-keys/, mock SVGs, PYQ WebPs & official PDFs
├── scripts/               # build-eval-keys.mjs, mock-generation/, pdf-extraction/
└── supabase/schema.sql    # Minimal RLS schema (profiles + question_progress)
```

</details>

---

## Local Setup

```bash
cd gateprepmt
npm install
npm run dev
```

For optional cloud sync, add `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local` and run [`supabase/schema.sql`](gateprepmt/supabase/schema.sql).

<details>
<summary><strong>Build, Verification & Mock Regeneration Commands</strong></summary>

```bash
# Typecheck, lint & production build (auto-builds public/eval-keys/)
cd gateprepmt && npx tsc --noEmit && npm run lint && npm run build

# Regenerate & verify 300 mock tests + 136 SVG diagrams
cd gateprepmt && python scripts/mock-generation/generate_mocks.py && python scripts/mock-generation/verify_mocks.py
```

</details>

---

<div align="center">

Created by **Abhay Singh** · Contributor: **Arpit Mishra**

</div>
