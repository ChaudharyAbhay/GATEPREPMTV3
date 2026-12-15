"use client";

import { evaluateExamAttempt } from "@/lib/marking";
import type {
  ExamAttemptState,
  ExamPaperPayload,
  ExamResultSummary,
  NatAnswerRange,
  PaperWithQuestions,
  Question,
} from "@/types/exam";

interface CompactKeyEntry {
  a: Question["answer"];
  r?: NatAnswerRange | null;
  e?: string | null;
}

type CompactKeyMap = Record<string, CompactKeyEntry>;

const keyBundleCache = new Map<string, CompactKeyMap>();

async function loadKeyBundle(url: string): Promise<CompactKeyMap | null> {
  const cached = keyBundleCache.get(url);
  if (cached) return cached;

  const res = await fetch(url, { cache: "force-cache" });
  if (!res.ok) return null;

  const parsed = (await res.json()) as CompactKeyMap;
  keyBundleCache.set(url, parsed);
  return parsed;
}

/**
 * Evaluates a submitted exam attempt 100% client-side using CDN-cached
 * compact key bundles fetched only at submit time (0 Vercel server calls).
 */
export async function evaluatePaperClientSide(
  paper: ExamPaperPayload,
  attempt: ExamAttemptState
): Promise<ExamResultSummary | null> {
  if (paper.isSampleFixture) {
    return null;
  }

  const isMock = attempt.paperId.startsWith("MOCK-");
  const keyUrl = isMock
    ? "/eval-keys/mocks-pool.json"
    : `/eval-keys/papers/${paper.year}.json`;

  const keyMap = await loadKeyBundle(keyUrl);
  if (!keyMap) return null;

  const hydratedPaper: PaperWithQuestions = {
    ...paper,
    questions: paper.questions.map((q) => {
      const key = keyMap[q.id];
      return {
        ...q,
        answer: key ? key.a : null,
        ...(key?.r ? { natRange: key.r } : {}),
        explanation: key?.e ?? null,
      };
    }),
  };

  return evaluateExamAttempt(hydratedPaper, attempt);
}
