"use client";

import { useSyncExternalStore } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { ExamResultSummary, Question } from "@/types/exam";
import type {
  OverallProgressStats,
  ProgressMap,
  ProgressStorageAdapter,
  QuestionAttemptOutcome,
  QuestionProgressRecord,
  SubjectProgressStats,
} from "@/types/progress";

const STORAGE_KEY_PREFIX = "gate_mt_question_progress_v1";
const PROGRESS_EVENT = "gate-mt-progress-change";

const EMPTY_PROGRESS: ProgressMap = {};
let activeUserId = "guest";
let cachedUserKey = "";
let cachedRaw: string | null = null;
let cachedSnapshot: ProgressMap = EMPTY_PROGRESS;

const OUTCOME_TO_CODE: Record<QuestionAttemptOutcome, number> = {
  attempted: 0,
  correct: 1,
  incorrect: 2,
  completed: 3,
};

const CODE_TO_OUTCOME: Record<number, QuestionAttemptOutcome> = {
  0: "attempted",
  1: "correct",
  2: "incorrect",
  3: "completed",
};

function getStorageKey(userId = activeUserId): string {
  return `${STORAGE_KEY_PREFIX}_${userId}`;
}

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function setActiveProgressUser(userId: string | null): void {
  const nextUser = userId?.trim() ? userId.trim() : "guest";
  if (nextUser !== activeUserId) {
    activeUserId = nextUser;
    cachedUserKey = "";
    cachedRaw = null;
    if (isBrowser()) {
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    }
  }
}

export function getActiveProgressUser(): string {
  return activeUserId;
}

export function readProgressSnapshot(userId = activeUserId): ProgressMap {
  if (!isBrowser()) return EMPTY_PROGRESS;
  try {
    const key = getStorageKey(userId);
    const raw = window.localStorage.getItem(key);
    if (key === cachedUserKey && raw === cachedRaw) {
      return cachedSnapshot;
    }
    cachedUserKey = key;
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

function writeProgressSnapshot(map: ProgressMap, userId = activeUserId): void {
  if (!isBrowser()) return;
  try {
    const key = getStorageKey(userId);
    const raw = JSON.stringify(map);
    cachedUserKey = key;
    cachedRaw = raw;
    cachedSnapshot = map;
    window.localStorage.setItem(key, raw);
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

export const localProgressAdapter: ProgressStorageAdapter = {
  async getAll(userId = activeUserId) {
    return readProgressSnapshot(userId);
  },
  async upsert(record, userId = activeUserId) {
    const current = readProgressSnapshot(userId);
    const next: ProgressMap = {
      ...current,
      [record.questionId]: record,
    };
    writeProgressSnapshot(next, userId);
    return next;
  },
  async remove(questionId, userId = activeUserId) {
    const current = readProgressSnapshot(userId);
    if (!(questionId in current)) return current;
    const next = { ...current };
    delete next[questionId];
    writeProgressSnapshot(next, userId);
    return next;
  },
  async clearSubject(subject, userId = activeUserId) {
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
  async clearAll(userId = activeUserId) {
    writeProgressSnapshot({}, userId);
    return {};
  },
};

export function useQuestionProgress(): ProgressMap {
  return useSyncExternalStore(
    subscribeProgress,
    () => readProgressSnapshot(activeUserId),
    getServerSnapshot
  );
}

/**
 * Pull compact progress rows from Supabase (`question_id`, `outcome`, `updated_at`),
 * merge with any local guest progress, and cache under `userId`.
 */
export async function syncProgressWithSupabase(
  userId: string
): Promise<ProgressMap> {
  setActiveProgressUser(userId);
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return readProgressSnapshot(userId);
  }

  const { data, error } = await supabase
    .from("question_progress")
    .select("question_id, outcome, updated_at")
    .eq("user_id", userId);

  if (error) {
    return readProgressSnapshot(userId);
  }

  const remoteMap: ProgressMap = {};
  for (const row of data ?? []) {
    const qId = String(row.question_id);
    const outcome = CODE_TO_OUTCOME[Number(row.outcome)] ?? "attempted";
    const updatedAt = row.updated_at ? Date.parse(String(row.updated_at)) : Date.now();
    remoteMap[qId] = {
      questionId: qId,
      year: 0,
      subject: "",
      topic: "",
      outcome,
      updatedAt: Number.isFinite(updatedAt) ? updatedAt : Date.now(),
    };
  }

  // Merge any guest or unsynced local rows up to Supabase
  const guestMap = readProgressSnapshot("guest");
  const userLocalMap = readProgressSnapshot(userId);
  const merged: ProgressMap = { ...remoteMap };
  const toUpload: Array<{
    user_id: string;
    question_id: string;
    outcome: number;
    updated_at: string;
  }> = [];

  for (const source of [guestMap, userLocalMap]) {
    for (const [qId, rec] of Object.entries(source)) {
      const existing = merged[qId];
      if (!existing || rec.updatedAt > existing.updatedAt) {
        merged[qId] = rec;
        toUpload.push({
          user_id: userId,
          question_id: qId,
          outcome: OUTCOME_TO_CODE[rec.outcome],
          updated_at: new Date(rec.updatedAt).toISOString(),
        });
      }
    }
  }

  if (toUpload.length > 0) {
    await supabase
      .from("question_progress")
      .upsert(toUpload, { onConflict: "user_id,question_id" });
  }

  writeProgressSnapshot(merged, userId);
  return merged;
}

export function recordQuestionProgress(
  question: Question,
  outcome: QuestionAttemptOutcome,
  userResponse?: string[] | string
): void {
  const userId = activeUserId;
  const record: QuestionProgressRecord = {
    questionId: question.id,
    year: question.year,
    subject: question.subject,
    topic: question.topic,
    outcome,
    userResponse,
    updatedAt: Date.now(),
  };

  void localProgressAdapter.upsert(record, userId);

  if (userId !== "guest") {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      void supabase.from("question_progress").upsert(
        {
          user_id: userId,
          question_id: question.id,
          outcome: OUTCOME_TO_CODE[outcome],
          updated_at: new Date(record.updatedAt).toISOString(),
        },
        { onConflict: "user_id,question_id" }
      );
    }
  }
}

const SYNCED_ATTEMPTS_KEY_PREFIX = "gate_mt_synced_attempts_v1_";

/**
 * Syncs graded CBT/Mock PYQ outcomes into Question Bank progress and Mistake Notebook.
 * Runs at most once per attemptId and executes a single batch Supabase upsert.
 */
export function syncExamResultToProgress(result: ExamResultSummary): void {
  if (!isBrowser() || result.paper.isSampleFixture) return;

  const userId = activeUserId;
  const syncedKey = `${SYNCED_ATTEMPTS_KEY_PREFIX}${userId}`;
  try {
    const rawSynced = window.localStorage.getItem(syncedKey);
    const syncedIds = rawSynced
      ? (JSON.parse(rawSynced) as Record<string, boolean>)
      : {};
    if (syncedIds[result.attemptId]) return;

    const current = readProgressSnapshot(userId);
    const next: ProgressMap = { ...current };
    const toUpload: Array<{
      user_id: string;
      question_id: string;
      outcome: number;
      updated_at: string;
    }> = [];
    const stamp = result.submittedAt || Date.now();
    let changed = false;

    for (const ev of result.evaluations) {
      if (ev.status !== "correct" && ev.status !== "incorrect") continue;
      const q = ev.question;
      // Only sync canonical PYQ IDs compatible with question_progress.question_id varchar(16)
      if (!q.id.startsWith("MT-") || q.id.length > 16) continue;

      const existing = next[q.id];
      if (existing && existing.updatedAt > stamp) continue;

      const outcome: QuestionAttemptOutcome = ev.status;
      next[q.id] = {
        questionId: q.id,
        year: q.year,
        subject: q.subject,
        topic: q.topic,
        outcome,
        userResponse: ev.userAnswer,
        updatedAt: stamp,
      };
      changed = true;

      if (userId !== "guest") {
        toUpload.push({
          user_id: userId,
          question_id: q.id,
          outcome: OUTCOME_TO_CODE[outcome],
          updated_at: new Date(stamp).toISOString(),
        });
      }
    }

    if (changed) {
      writeProgressSnapshot(next, userId);
    }

    if (userId !== "guest" && toUpload.length > 0) {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        void supabase
          .from("question_progress")
          .upsert(toUpload, { onConflict: "user_id,question_id" });
      }
    }

    syncedIds[result.attemptId] = true;
    const keys = Object.keys(syncedIds);
    if (keys.length > 100) {
      for (const oldKey of keys.slice(0, keys.length - 100)) {
        delete syncedIds[oldKey];
      }
    }
    window.localStorage.setItem(syncedKey, JSON.stringify(syncedIds));
  } catch {
    // Ignore storage quota or JSON parse failures
  }
}

export function clearQuestionProgress(questionId: string): void {
  const userId = activeUserId;
  void localProgressAdapter.remove(questionId, userId);

  if (userId !== "guest") {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      void supabase
        .from("question_progress")
        .delete()
        .eq("user_id", userId)
        .eq("question_id", questionId);
    }
  }
}

export function clearSubjectProgress(
  subject: string,
  subjectQuestionIds?: string[]
): void {
  const userId = activeUserId;
  const current = readProgressSnapshot(userId);
  const idSet = subjectQuestionIds ? new Set(subjectQuestionIds) : null;
  const next: ProgressMap = {};
  const removedIds: string[] = [];

  for (const [id, rec] of Object.entries(current)) {
    const matches = idSet ? idSet.has(id) : rec.subject === subject;
    if (matches) {
      removedIds.push(id);
    } else {
      next[id] = rec;
    }
  }
  writeProgressSnapshot(next, userId);

  if (userId !== "guest" && removedIds.length > 0) {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      void supabase
        .from("question_progress")
        .delete()
        .eq("user_id", userId)
        .in("question_id", removedIds);
    }
  }
}

export function clearAllProgress(): void {
  const userId = activeUserId;
  void localProgressAdapter.clearAll(userId);

  if (userId !== "guest") {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      void supabase.from("question_progress").delete().eq("user_id", userId);
    }
  }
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
