import { useSyncExternalStore } from "react";
import type {
  ExamAttemptState,
  ExamQuestionPayload,
  ExamResultSummary,
  QuestionStatus,
} from "@/types/exam";

const ACTIVE_ATTEMPT_PREFIX = "gate_mt_active_attempt_";
const ACTIVE_ATTEMPT_KEY = (year: number) => `${ACTIVE_ATTEMPT_PREFIX}${year}`;
const ATTEMPT_KEY = (attemptId: string) => `gate_mt_attempt_${attemptId}`;
const RESULT_PREFIX = "gate_mt_result_";
const RESULT_KEY = (attemptId: string) => `${RESULT_PREFIX}${attemptId}`;
const EXAM_STORAGE_EVENT = "gate-mt-exam-storage-change";

const EMPTY_YEARS: number[] = [];
const EMPTY_RESULTS: ExamResultSummary[] = [];

let cachedYearsRaw: string | null = null;
let cachedYearsList: number[] = EMPTY_YEARS;

let cachedResultsRaw: string | null = null;
let cachedResultsList: ExamResultSummary[] = EMPTY_RESULTS;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function notifyExamStorageChanged(): void {
  if (!isBrowser()) return;
  cachedYearsRaw = null;
  cachedResultsRaw = null;
  window.dispatchEvent(new Event(EXAM_STORAGE_EVENT));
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

export function saveActiveAttempt(attempt: ExamAttemptState): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(ATTEMPT_KEY(attempt.attemptId), JSON.stringify(attempt));
    if (attempt.submitted) {
      window.localStorage.removeItem(ACTIVE_ATTEMPT_KEY(attempt.year));
    } else {
      window.localStorage.setItem(
        ACTIVE_ATTEMPT_KEY(attempt.year),
        JSON.stringify(attempt)
      );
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

export function saveEvaluatedResult(result: ExamResultSummary): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(RESULT_KEY(result.attemptId), JSON.stringify(result));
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

export function useActiveAttemptYears(): Set<number> {
  const list = useSyncExternalStore(
    subscribeExamStorage,
    readActiveAttemptYearsSnapshot,
    () => EMPTY_YEARS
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
