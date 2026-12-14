"use client";

import { useSyncExternalStore } from "react";
import type { Question } from "@/types/exam";
import type {
  OverallProgressStats,
  ProgressMap,
  ProgressStorageAdapter,
  QuestionAttemptOutcome,
  SubjectProgressStats,
} from "@/types/progress";

const STORAGE_KEY_PREFIX = "gate_mt_question_progress_v1";
const PROGRESS_EVENT = "gate-mt-progress-change";

const EMPTY_PROGRESS: ProgressMap = {};
let cachedRaw: string | null = null;
let cachedSnapshot: ProgressMap = EMPTY_PROGRESS;

function getStorageKey(userId = "guest"): string {
  return `${STORAGE_KEY_PREFIX}_${userId}`;
}

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readProgressSnapshot(userId = "guest"): ProgressMap {
  if (!isBrowser()) return EMPTY_PROGRESS;
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_PROGRESS;
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      cachedSnapshot = EMPTY_PROGRESS;
      return cachedSnapshot;
    }
    cachedSnapshot = parsed as ProgressMap;
    return cachedSnapshot;
  } catch {
    return EMPTY_PROGRESS;
  }
}

function writeProgressSnapshot(map: ProgressMap, userId = "guest"): void {
  if (!isBrowser()) return;
  try {
    const raw = JSON.stringify(map);
    cachedRaw = raw;
    cachedSnapshot = map;
    window.localStorage.setItem(getStorageKey(userId), raw);
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeProgress(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(PROGRESS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PROGRESS_EVENT, callback);
  };
}

function getServerSnapshot(): ProgressMap {
  return EMPTY_PROGRESS;
}

/**
 * LocalStorage implementation of ProgressStorageAdapter.
 * Replace or wrap with a Supabase client adapter once Email/Google Auth
 * and student profiles are connected.
 */
export const localProgressAdapter: ProgressStorageAdapter = {
  async getAll(userId = "guest") {
    return readProgressSnapshot(userId);
  },
  async upsert(record, userId = "guest") {
    const current = readProgressSnapshot(userId);
    const next: ProgressMap = {
      ...current,
      [record.questionId]: record,
    };
    writeProgressSnapshot(next, userId);
    return next;
  },
  async remove(questionId, userId = "guest") {
    const current = readProgressSnapshot(userId);
    if (!(questionId in current)) return current;
    const next = { ...current };
    delete next[questionId];
    writeProgressSnapshot(next, userId);
    return next;
  },
  async clearSubject(subject, userId = "guest") {
    const current = readProgressSnapshot(userId);
    const next: ProgressMap = {};
    for (const [id, rec] of Object.entries(current)) {
      if (rec.subject !== subject) {
        next[id] = rec;
      }
    }
    writeProgressSnapshot(next, userId);
    return next;
  },
  async clearAll(userId = "guest") {
    writeProgressSnapshot({}, userId);
    return {};
  },
};

export function useQuestionProgress(userId = "guest"): ProgressMap {
  return useSyncExternalStore(
    subscribeProgress,
    () => readProgressSnapshot(userId),
    getServerSnapshot
  );
}

export function recordQuestionProgress(
  question: Question,
  outcome: QuestionAttemptOutcome,
  userResponse?: string[] | string
): void {
  void localProgressAdapter.upsert({
    questionId: question.id,
    year: question.year,
    subject: question.subject,
    topic: question.topic,
    outcome,
    userResponse,
    updatedAt: Date.now(),
  });
}

export function clearQuestionProgress(questionId: string): void {
  void localProgressAdapter.remove(questionId);
}

export function clearSubjectProgress(subject: string): void {
  void localProgressAdapter.clearSubject(subject);
}

export function clearAllProgress(): void {
  void localProgressAdapter.clearAll();
}

export function computeOverallProgress(
  questions: Question[],
  progress: ProgressMap
): OverallProgressStats {
  const bySubject: Record<string, SubjectProgressStats> = {};
  let attemptedCount = 0;
  let correctCount = 0;
  let incorrectCount = 0;

  for (const q of questions) {
    if (!bySubject[q.subject]) {
      bySubject[q.subject] = {
        subject: q.subject,
        total: 0,
        attempted: 0,
        correct: 0,
        incorrect: 0,
        percentage: 0,
      };
    }
    const subStats = bySubject[q.subject];
    subStats.total += 1;

    const rec = progress[q.id];
    if (rec) {
      attemptedCount += 1;
      subStats.attempted += 1;
      if (rec.outcome === "correct") {
        correctCount += 1;
        subStats.correct += 1;
      } else if (rec.outcome === "incorrect") {
        incorrectCount += 1;
        subStats.incorrect += 1;
      }
    }
  }

  for (const subStats of Object.values(bySubject)) {
    subStats.percentage =
      subStats.total > 0
        ? Math.round((subStats.attempted / subStats.total) * 100)
        : 0;
  }

  const totalQuestions = questions.length;
  const completionPercentage =
    totalQuestions > 0 ? Math.round((attemptedCount / totalQuestions) * 100) : 0;

  const gradedTotal = correctCount + incorrectCount;
  const accuracyPercentage =
    gradedTotal > 0 ? Math.round((correctCount / gradedTotal) * 100) : null;

  return {
    totalQuestions,
    attemptedCount,
    correctCount,
    incorrectCount,
    completionPercentage,
    accuracyPercentage,
    bySubject,
  };
}
