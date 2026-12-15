"use client";

import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { recordStreakPyqSolve } from "@/lib/streak-store";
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
const PENDING_QUEUE_PREFIX = "gate_mt_pending_sync_v1";
const SYNC_META_PREFIX = "gate_mt_sync_meta_v1";
const PROGRESS_EVENT = "gate-mt-progress-change";
const SYNC_TTL_MS = 5 * 60 * 1000;
const FLUSH_DEBOUNCE_MS = 8000;

interface PendingSyncOp {
  kind: "upsert" | "delete";
  outcome?: number;
  updatedAt: string;
}

type PendingQueueMap = Record<string, PendingSyncOp>;

const EMPTY_PROGRESS: ProgressMap = {};
let activeUserId = "guest";
let cachedUserKey = "";
let cachedRaw: string | null = null;
let cachedSnapshot: ProgressMap = EMPTY_PROGRESS;
let flushTimer: number | null = null;
let lifecycleListenersRegistered = false;
const inFlightSyncs = new Map<string, Promise<ProgressMap>>();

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

function readLastSyncAt(userId: string): number {
  if (!isBrowser()) return 0;
  try {
    const raw = window.localStorage.getItem(`${SYNC_META_PREFIX}_${userId}`);
    if (!raw) return 0;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeLastSyncAt(userId: string, ts: number): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(`${SYNC_META_PREFIX}_${userId}`, String(ts));
  } catch {
    // Ignore storage quota failures
  }
}

function readPendingQueue(userId: string): PendingQueueMap {
  if (!isBrowser() || userId === "guest") return {};
  try {
    const raw = window.localStorage.getItem(`${PENDING_QUEUE_PREFIX}_${userId}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
      ? (parsed as PendingQueueMap)
      : {};
  } catch {
    return {};
  }
}

function writePendingQueue(userId: string, queue: PendingQueueMap): void {
  if (!isBrowser() || userId === "guest") return;
  try {
    const key = `${PENDING_QUEUE_PREFIX}_${userId}`;
    if (Object.keys(queue).length === 0) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(queue));
    }
  } catch {
    // Ignore storage quota failures
  }
}

export async function flushPendingProgress(userId = activeUserId): Promise<void> {
  if (!isBrowser() || userId === "guest") return;
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
    flushTimer = null;
  }

  const queue = readPendingQueue(userId);
  const entries = Object.entries(queue);
  if (entries.length === 0) return;

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  const upserts: Array<{
    user_id: string;
    question_id: string;
    outcome: number;
    updated_at: string;
  }> = [];
  const deletes: string[] = [];

  for (const [qId, op] of entries) {
    if (op.kind === "delete") {
      deletes.push(qId);
    } else if (typeof op.outcome === "number") {
      upserts.push({
        user_id: userId,
        question_id: qId,
        outcome: op.outcome,
        updated_at: op.updatedAt,
      });
    }
  }

  // Clear queue optimistically while capturing snapshot; restore failed entries on error
  writePendingQueue(userId, {});

  try {
    if (upserts.length > 0) {
      const { error } = await supabase
        .from("question_progress")
        .upsert(upserts, { onConflict: "user_id,question_id" });
      if (error) throw error;
    }
    if (deletes.length > 0) {
      const { error } = await supabase
        .from("question_progress")
        .delete()
        .eq("user_id", userId)
        .in("question_id", deletes);
      if (error) throw error;
    }
    writeLastSyncAt(userId, Date.now());
  } catch {
    // Re-queue failed ops so nothing is silently lost
    const latest = readPendingQueue(userId);
    writePendingQueue(userId, { ...queue, ...latest });
  }
}

function ensureLifecycleFlushListeners(): void {
  if (!isBrowser() || lifecycleListenersRegistered) return;
  lifecycleListenersRegistered = true;

  const flushOnHide = () => {
    if (activeUserId !== "guest") {
      void flushPendingProgress(activeUserId);
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushOnHide();
    }
  });
  window.addEventListener("pagehide", flushOnHide);
}

function enqueueSyncOp(userId: string, questionId: string, op: PendingSyncOp): void {
  if (!isBrowser() || userId === "guest") return;
  ensureLifecycleFlushListeners();

  const queue = readPendingQueue(userId);
  queue[questionId] = op;
  writePendingQueue(userId, queue);

  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
  }
  flushTimer = window.setTimeout(() => {
    flushTimer = null;
    void flushPendingProgress(userId);
  }, FLUSH_DEBOUNCE_MS);
}

/**
 * Pull compact delta progress rows from Supabase (`question_id`, `outcome`, `updated_at`),
 * respecting a 5-minute TTL cache so reloads and tab switches burn zero DB calls.
 */
export async function syncProgressWithSupabase(
  userId: string,
  options?: { force?: boolean }
): Promise<ProgressMap> {
  setActiveProgressUser(userId);
  const existingPromise = inFlightSyncs.get(userId);
  if (existingPromise && !options?.force) {
    return existingPromise;
  }

  const runSync = async (): Promise<ProgressMap> => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      return readProgressSnapshot(userId);
    }

    await flushPendingProgress(userId);

    const lastSyncAt = readLastSyncAt(userId);
    const localExisting = readProgressSnapshot(userId);
    const hasLocalData = Object.keys(localExisting).length > 0;

    if (
      !options?.force &&
      lastSyncAt > 0 &&
      hasLocalData &&
      Date.now() - lastSyncAt < SYNC_TTL_MS
    ) {
      return localExisting;
    }

    const useDelta = !options?.force && lastSyncAt > 0;
    let query = supabase
      .from("question_progress")
      .select("question_id, outcome, updated_at")
      .eq("user_id", userId);

    if (useDelta) {
      const sinceIso = new Date(Math.max(0, lastSyncAt - 5000)).toISOString();
      query = query.gte("updated_at", sinceIso);
    }

    const { data, error } = await query;

    if (error) {
      return localExisting;
    }

    const baseMap: ProgressMap = useDelta ? { ...localExisting } : {};
    for (const row of data ?? []) {
      const qId = String(row.question_id);
      const outcome = CODE_TO_OUTCOME[Number(row.outcome)] ?? "attempted";
      const updatedAt = row.updated_at ? Date.parse(String(row.updated_at)) : Date.now();
      baseMap[qId] = {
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
    const merged: ProgressMap = { ...baseMap };
    const toUpload: Array<{
      user_id: string;
      question_id: string;
      outcome: number;
      updated_at: string;
    }> = [];

    for (const source of [guestMap, localExisting]) {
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

    writeLastSyncAt(userId, Date.now());
    writeProgressSnapshot(merged, userId);
    return merged;
  };

  const promise = runSync().finally(() => {
    inFlightSyncs.delete(userId);
  });
  inFlightSyncs.set(userId, promise);
  return promise;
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
    enqueueSyncOp(userId, question.id, {
      kind: "upsert",
      outcome: OUTCOME_TO_CODE[outcome],
      updatedAt: new Date(record.updatedAt).toISOString(),
    });
  }

  const streakRes = recordStreakPyqSolve(question.id);
  if (streakRes.newlyQualifiedToday) {
    toast.success(
      `Daily streak active: ${streakRes.currentStreak}-day study streak!`
    );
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
    enqueueSyncOp(userId, questionId, {
      kind: "delete",
      updatedAt: new Date().toISOString(),
    });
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
