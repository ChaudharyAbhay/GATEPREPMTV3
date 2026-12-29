import { useSyncExternalStore } from "react";
import {
  recordCloudAttemptFromResult,
  removeCloudAttempt,
} from "@/lib/cloud-attempts-store";
import {
  deleteCloudExamAttempt,
  pushSubmittedExamAnswers,
} from "@/lib/exam-cloud-sync";
import { recordStreakTestCompleted } from "@/lib/streak-store";
import type {
  ExamAttemptState,
  ExamQuestionPayload,
  ExamResultSummary,
  QuestionStatus,
} from "@/types/exam";

const ACTIVE_ATTEMPT_PREFIX = "gate_mt_active_attempt_";
const ACTIVE_ATTEMPT_KEY = (year: number) => `${ACTIVE_ATTEMPT_PREFIX}${year}`;
const ACTIVE_PAPER_PREFIX = "gate_mt_active_paper_";
const ACTIVE_PAPER_KEY = (paperId: string) => `${ACTIVE_PAPER_PREFIX}${paperId}`;
const ATTEMPT_KEY = (attemptId: string) => `gate_mt_attempt_${attemptId}`;
const RESULT_PREFIX = "gate_mt_result_";
const RESULT_KEY = (attemptId: string) => `${RESULT_PREFIX}${attemptId}`;
const EXAM_STORAGE_EVENT = "gate-mt-exam-storage-change";

const EMPTY_YEARS: number[] = [];
const EMPTY_PAPER_IDS: string[] = [];
const EMPTY_RESULTS: ExamResultSummary[] = [];

let cachedYearsRaw: string | null = null;
let cachedYearsList: number[] = EMPTY_YEARS;

let cachedPaperIdsRaw: string | null = null;
let cachedPaperIdsList: string[] = EMPTY_PAPER_IDS;

let cachedResultsRaw: string | null = null;
let cachedResultsList: ExamResultSummary[] = EMPTY_RESULTS;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function notifyExamStorageChanged(): void {
  if (!isBrowser()) return;
  cachedYearsRaw = null;
  cachedPaperIdsRaw = null;
  cachedResultsRaw = null;
  const dispatch = () => window.dispatchEvent(new Event(EXAM_STORAGE_EVENT));
  if (typeof queueMicrotask === "function") {
    queueMicrotask(dispatch);
  } else {
    window.setTimeout(dispatch, 0);
  }
}

function subscribeExamStorage(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(EXAM_STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EXAM_STORAGE_EVENT, callback);
  };
}

export function generateAttemptId(year: number): string {
  const rand =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `mt-${year}-${Date.now().toString(36)}-${rand}`;
}

export function createFreshAttempt(
  paperId: string,
  year: number,
  durationMinutes: number,
  questions: ExamQuestionPayload[]
): ExamAttemptState {
  const now = Date.now();
  const endAt = now + durationMinutes * 60 * 1000;
  const statuses: Record<string, QuestionStatus> = {};
  const visited: Record<string, boolean> = {};
  const markedForReview: Record<string, boolean> = {};

  for (let i = 0; i < questions.length; i++) {
    const qId = questions[i].id;
    statuses[qId] = i === 0 ? "not_answered" : "not_visited";
    visited[qId] = i === 0;
    markedForReview[qId] = false;
  }

  return {
    attemptId: generateAttemptId(year),
    paperId,
    year,
    startedAt: now,
    endAt,
    durationMinutes,
    currentQuestionIndex: 0,
    answers: {},
    statuses,
    markedForReview,
    visited,
    submitted: false,
    timeSpentSeconds: {},
  };
}

export function loadActiveAttempt(year: number): ExamAttemptState | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_ATTEMPT_KEY(year));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ExamAttemptState;
    if (!parsed || typeof parsed.attemptId !== "string" || parsed.submitted) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function loadActiveAttemptByPaperId(
  paperId: string,
  year?: number
): ExamAttemptState | null {
  if (!isBrowser()) return null;
  try {
    const rawById = window.localStorage.getItem(ACTIVE_PAPER_KEY(paperId));
    if (rawById) {
      const parsed = JSON.parse(rawById) as ExamAttemptState;
      if (parsed && typeof parsed.attemptId === "string" && !parsed.submitted) {
        return parsed;
      }
    }
    if (!paperId.startsWith("MOCK-") && typeof year === "number") {
      return loadActiveAttempt(year);
    }
    return null;
  } catch {
    return null;
  }
}

export function saveActiveAttempt(attempt: ExamAttemptState): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(ATTEMPT_KEY(attempt.attemptId), JSON.stringify(attempt));
    const isMock = attempt.paperId.startsWith("MOCK-");
    const activeKey = isMock
      ? ACTIVE_PAPER_KEY(attempt.paperId)
      : ACTIVE_ATTEMPT_KEY(attempt.year);
    if (attempt.submitted) {
      window.localStorage.removeItem(activeKey);
      void pushSubmittedExamAnswers(attempt);
    } else {
      window.localStorage.setItem(activeKey, JSON.stringify(attempt));
    }
    notifyExamStorageChanged();
  } catch {
    // Ignore quota errors gracefully
  }
}

export function clearActiveAttempt(year: number): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(ACTIVE_ATTEMPT_KEY(year));
    notifyExamStorageChanged();
  } catch {
    // Ignore
  }
}

export function loadAttemptById(attemptId: string): ExamAttemptState | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(ATTEMPT_KEY(attemptId));
    if (!raw) return null;
    return JSON.parse(raw) as ExamAttemptState;
  } catch {
    return null;
  }
}

export function saveEvaluatedResult(
  result: ExamResultSummary,
  options?: { skipCloudAndStreak?: boolean }
): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(RESULT_KEY(result.attemptId), JSON.stringify(result));
    if (!options?.skipCloudAndStreak) {
      recordCloudAttemptFromResult(result);
      if (!result.paper.isSampleFixture) {
        recordStreakTestCompleted(result.attemptId);
      }
    }
    notifyExamStorageChanged();
  } catch {
    // Ignore
  }
}

export function loadEvaluatedResult(attemptId: string): ExamResultSummary | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(RESULT_KEY(attemptId));
    if (!raw) return null;
    return JSON.parse(raw) as ExamResultSummary;
  } catch {
    return null;
  }
}

export function deleteSubmittedResult(attemptId: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(RESULT_KEY(attemptId));
    window.localStorage.removeItem(ATTEMPT_KEY(attemptId));
    removeCloudAttempt(attemptId);
    void deleteCloudExamAttempt(attemptId);
    notifyExamStorageChanged();
  } catch {
    // Ignore
  }
}

function readActiveAttemptYearsSnapshot(): number[] {
  if (!isBrowser()) return EMPTY_YEARS;
  try {
    const years: number[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(ACTIVE_ATTEMPT_PREFIX)) {
        const yr = Number(k.slice(ACTIVE_ATTEMPT_PREFIX.length));
        if (Number.isInteger(yr) && loadActiveAttempt(yr)) {
          years.push(yr);
        }
      }
    }
    years.sort((a, b) => b - a);
    const sig = years.join(",");
    if (sig === cachedYearsRaw) return cachedYearsList;
    cachedYearsRaw = sig;
    cachedYearsList = years.length === 0 ? EMPTY_YEARS : years;
    return cachedYearsList;
  } catch {
    return EMPTY_YEARS;
  }
}

function readSubmittedResultsSnapshot(): ExamResultSummary[] {
  if (!isBrowser()) return EMPTY_RESULTS;
  try {
    const list: ExamResultSummary[] = [];
    const sigParts: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(RESULT_PREFIX)) {
        const raw = window.localStorage.getItem(k);
        if (!raw) continue;
        sigParts.push(`${k}=${raw}`);
        const parsed = JSON.parse(raw) as ExamResultSummary;
        if (parsed && typeof parsed.attemptId === "string" && parsed.paper) {
          list.push(parsed);
        }
      }
    }
    sigParts.sort();
    const sig = sigParts.join("|");
    if (sig === cachedResultsRaw) return cachedResultsList;
    list.sort((a, b) => (b.submittedAt ?? 0) - (a.submittedAt ?? 0));
    cachedResultsRaw = sig;
    cachedResultsList = list.length === 0 ? EMPTY_RESULTS : list;
    return cachedResultsList;
  } catch {
    return EMPTY_RESULTS;
  }
}

function readActiveAttemptPaperIdsSnapshot(): string[] {
  if (!isBrowser()) return EMPTY_PAPER_IDS;
  try {
    const ids: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(ACTIVE_PAPER_PREFIX)) {
        const paperId = k.slice(ACTIVE_PAPER_PREFIX.length);
        if (paperId && loadActiveAttemptByPaperId(paperId)) {
          ids.push(paperId);
        }
      }
    }
    ids.sort();
    const sig = ids.join(",");
    if (sig === cachedPaperIdsRaw) return cachedPaperIdsList;
    cachedPaperIdsRaw = sig;
    cachedPaperIdsList = ids.length === 0 ? EMPTY_PAPER_IDS : ids;
    return cachedPaperIdsList;
  } catch {
    return EMPTY_PAPER_IDS;
  }
}

export function useActiveAttemptYears(): Set<number> {
  const list = useSyncExternalStore(
    subscribeExamStorage,
    readActiveAttemptYearsSnapshot,
    () => EMPTY_YEARS
  );
  return new Set(list);
}

export function useActiveAttemptPaperIds(): Set<string> {
  const list = useSyncExternalStore(
    subscribeExamStorage,
    readActiveAttemptPaperIdsSnapshot,
    () => EMPTY_PAPER_IDS
  );
  return new Set(list);
}

export function useSubmittedResults(): ExamResultSummary[] {
  return useSyncExternalStore(
    subscribeExamStorage,
    readSubmittedResultsSnapshot,
    () => EMPTY_RESULTS
  );
}
