import type {
  ExamAttemptState,
  ExamQuestionPayload,
  ExamResultSummary,
  QuestionStatus,
} from "@/types/exam";

const ACTIVE_ATTEMPT_KEY = (year: number) => `gate_mt_active_attempt_${year}`;
const ATTEMPT_KEY = (attemptId: string) => `gate_mt_attempt_${attemptId}`;
const RESULT_KEY = (attemptId: string) => `gate_mt_result_${attemptId}`;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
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
  } catch {
    // Ignore quota errors gracefully
  }
}

export function clearActiveAttempt(year: number): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(ACTIVE_ATTEMPT_KEY(year));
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
