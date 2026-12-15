"use client";

import { useSyncExternalStore } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getActiveProgressUser } from "@/lib/progress-store";

export const DAILY_PYQ_GOAL = 5;
export const DAILY_TEST_GOAL = 1;

const STREAK_PREFIX = "gate_mt_streak_v1";
const STREAK_DIRTY_PREFIX = "gate_mt_streak_dirty_v1";
const RECORDED_TESTS_PREFIX = "gate_mt_streak_tests_v1";
const STREAK_EVENT = "gate-mt-streak-change";
const FLUSH_DELAY_MS = 8000;

interface StoredStreakState {
  c: number;
  b: number;
  d: string;
  qd: string;
  qIds: string[];
  qCount: number;
  m: number;
}

interface CompactWireStreak {
  c: number;
  b: number;
  d: string;
  qd: string;
  q: number;
  m: number;
}

export interface StreakView {
  currentStreak: number;
  bestStreak: number;
  todayPyqs: number;
  todayTests: number;
  pyqGoal: number;
  remainingPyqs: number;
  completedToday: boolean;
  isAtRisk: boolean;
  lastQualifiedDate: string | null;
}

const DEFAULT_STATE: StoredStreakState = {
  c: 0,
  b: 0,
  d: "",
  qd: "",
  qIds: [],
  qCount: 0,
  m: 0,
};

const EMPTY_VIEW: StreakView = {
  currentStreak: 0,
  bestStreak: 0,
  todayPyqs: 0,
  todayTests: 0,
  pyqGoal: DAILY_PYQ_GOAL,
  remainingPyqs: DAILY_PYQ_GOAL,
  completedToday: false,
  isAtRisk: false,
  lastQualifiedDate: null,
};

let cachedUserDateKey = "";
let cachedRawStr: string | null = null;
let cachedView: StreakView = EMPTY_VIEW;
let streakFlushTimer: number | null = null;
let listenersRegistered = false;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getLocalDateKey(offsetDays = 0): string {
  const dt = new Date();
  if (offsetDays !== 0) {
    dt.setDate(dt.getDate() + offsetDays);
  }
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getKey(userId = getActiveProgressUser()): string {
  return `${STREAK_PREFIX}_${userId}`;
}

function normalizeState(raw: unknown): StoredStreakState {
  if (!raw || typeof raw !== "object") return { ...DEFAULT_STATE };
  const r = raw as Record<string, unknown>;
  const qIds = Array.isArray(r.qIds)
    ? r.qIds.filter((x): x is string => typeof x === "string")
    : [];
  const qCountRaw =
    typeof r.qCount === "number"
      ? r.qCount
      : typeof r.q === "number"
        ? r.q
        : 0;
  return {
    c: typeof r.c === "number" && r.c >= 0 ? Math.floor(r.c) : 0,
    b: typeof r.b === "number" && r.b >= 0 ? Math.floor(r.b) : 0,
    d: typeof r.d === "string" ? r.d : "",
    qd: typeof r.qd === "string" ? r.qd : "",
    qIds,
    qCount: Math.max(qIds.length, Math.floor(qCountRaw)),
    m: typeof r.m === "number" && r.m >= 0 ? Math.floor(r.m) : 0,
  };
}

function readStateForUser(userId = getActiveProgressUser()): StoredStreakState {
  if (!isBrowser()) return { ...DEFAULT_STATE };
  try {
    const raw = window.localStorage.getItem(getKey(userId));
    if (!raw) return { ...DEFAULT_STATE };
    return normalizeState(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function writeStateForUser(
  state: StoredStreakState,
  userId = getActiveProgressUser()
): void {
  if (!isBrowser()) return;
  try {
    const key = getKey(userId);
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(key, serialized);
    cachedUserDateKey = "";
    cachedRawStr = null;
    window.dispatchEvent(new Event(STREAK_EVENT));
  } catch {
    // Ignore storage errors
  }
}

function toWire(state: StoredStreakState): CompactWireStreak {
  const today = getLocalDateKey(0);
  const isToday = state.d === today;
  return {
    c: state.c,
    b: state.b,
    d: state.d,
    qd: state.qd,
    q: isToday ? Math.min(99, Math.max(state.qIds.length, state.qCount)) : 0,
    m: isToday ? state.m : 0,
  };
}

function computeStreakView(state: StoredStreakState): StreakView {
  const today = getLocalDateKey(0);
  const yesterday = getLocalDateKey(-1);

  const isToday = state.d === today;
  const todayPyqs = isToday ? Math.max(state.qIds.length, state.qCount) : 0;
  const todayTests = isToday ? state.m : 0;

  const completedToday =
    state.qd === today || todayPyqs >= DAILY_PYQ_GOAL || todayTests >= DAILY_TEST_GOAL;

  const isAlive = state.qd === today || state.qd === yesterday;
  const currentStreak = isAlive ? state.c : 0;
  const bestStreak = Math.max(state.b, currentStreak);
  const isAtRisk = !completedToday && state.qd === yesterday && state.c > 0;

  return {
    currentStreak,
    bestStreak,
    todayPyqs,
    todayTests,
    pyqGoal: DAILY_PYQ_GOAL,
    remainingPyqs: completedToday ? 0 : Math.max(0, DAILY_PYQ_GOAL - todayPyqs),
    completedToday,
    isAtRisk,
    lastQualifiedDate: state.qd || null,
  };
}

function readStreakViewSnapshot(): StreakView {
  if (!isBrowser()) return EMPTY_VIEW;
  const userId = getActiveProgressUser();
  const today = getLocalDateKey(0);
  const key = getKey(userId);
  try {
    const raw = window.localStorage.getItem(key);
    const cacheId = `${key}|${today}`;
    if (cacheId === cachedUserDateKey && raw === cachedRawStr) {
      return cachedView;
    }
    const state = raw ? normalizeState(JSON.parse(raw)) : { ...DEFAULT_STATE };
    const view = computeStreakView(state);
    cachedUserDateKey = cacheId;
    cachedRawStr = raw;
    cachedView = view;
    return cachedView;
  } catch {
    return EMPTY_VIEW;
  }
}

function markDirty(userId: string, dirty: boolean): void {
  if (!isBrowser() || userId === "guest") return;
  try {
    const key = `${STREAK_DIRTY_PREFIX}_${userId}`;
    if (dirty) window.localStorage.setItem(key, "1");
    else window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

function isDirty(userId: string): boolean {
  if (!isBrowser() || userId === "guest") return false;
  try {
    return window.localStorage.getItem(`${STREAK_DIRTY_PREFIX}_${userId}`) === "1";
  } catch {
    return false;
  }
}

export async function flushStreakToSupabase(
  userId = getActiveProgressUser()
): Promise<void> {
  if (!isBrowser() || userId === "guest" || !isDirty(userId)) return;
  if (streakFlushTimer !== null) {
    window.clearTimeout(streakFlushTimer);
    streakFlushTimer = null;
  }

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  const state = readStateForUser(userId);
  try {
    const { error } = await supabase
      .from("profiles")
      .update({
        streak: toWire(state),
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);
    if (!error) {
      markDirty(userId, false);
    }
  } catch {
    // Retry on next event; safe if column migration hasn't run yet
  }
}

function ensureLifecycleListeners(): void {
  if (!isBrowser() || listenersRegistered) return;
  listenersRegistered = true;

  const onHide = () => {
    const uid = getActiveProgressUser();
    if (uid !== "guest") void flushStreakToSupabase(uid);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") onHide();
  });
  window.addEventListener("pagehide", onHide);
}

function scheduleStreakSync(userId: string, immediate: boolean): void {
  if (!isBrowser() || userId === "guest") return;
  markDirty(userId, true);
  ensureLifecycleListeners();

  if (immediate) {
    void flushStreakToSupabase(userId);
    return;
  }

  if (streakFlushTimer !== null) {
    window.clearTimeout(streakFlushTimer);
  }
  streakFlushTimer = window.setTimeout(() => {
    streakFlushTimer = null;
    void flushStreakToSupabase(userId);
  }, FLUSH_DELAY_MS);
}

function rolloverToToday(state: StoredStreakState, today: string): StoredStreakState {
  if (state.d === today) return state;
  return {
    ...state,
    d: today,
    qIds: [],
    qCount: 0,
    m: 0,
  };
}

function qualifyIfEligible(
  state: StoredStreakState,
  today: string,
  yesterday: string
): { next: StoredStreakState; newlyQualifiedToday: boolean } {
  const todayPyqs = Math.max(state.qIds.length, state.qCount);
  const qualifies = todayPyqs >= DAILY_PYQ_GOAL || state.m >= DAILY_TEST_GOAL;
  if (!qualifies || state.qd === today) {
    return { next: state, newlyQualifiedToday: false };
  }

  const nextCount = state.qd === yesterday ? state.c + 1 : 1;
  return {
    next: {
      ...state,
      c: nextCount,
      b: Math.max(state.b, nextCount),
      qd: today,
    },
    newlyQualifiedToday: true,
  };
}

/**
 * Records a solved PYQ toward today's 5-PYQ daily streak target.
 */
export function recordStreakPyqSolve(questionId: string): {
  newlyQualifiedToday: boolean;
  currentStreak: number;
} {
  if (!isBrowser()) {
    return { newlyQualifiedToday: false, currentStreak: 0 };
  }

  const userId = getActiveProgressUser();
  const today = getLocalDateKey(0);
  const yesterday = getLocalDateKey(-1);

  const rolled = rolloverToToday(readStateForUser(userId), today);
  const alreadySolvedToday = rolled.qIds.includes(questionId);
  if (alreadySolvedToday) {
    return {
      newlyQualifiedToday: false,
      currentStreak: computeStreakView(rolled).currentStreak,
    };
  }

  const updatedIds = [...rolled.qIds, questionId].slice(0, 100);
  const withSolve: StoredStreakState = {
    ...rolled,
    qIds: updatedIds,
    qCount: Math.max(rolled.qCount + 1, updatedIds.length),
  };

  const { next, newlyQualifiedToday } = qualifyIfEligible(
    withSolve,
    today,
    yesterday
  );
  writeStateForUser(next, userId);
  scheduleStreakSync(userId, newlyQualifiedToday);

  return {
    newlyQualifiedToday,
    currentStreak: computeStreakView(next).currentStreak,
  };
}

/**
 * Records a submitted CBT/Mock attempt (completes today's streak immediately).
 */
export function recordStreakTestCompleted(attemptId: string): {
  newlyQualifiedToday: boolean;
  currentStreak: number;
} {
  if (!isBrowser()) {
    return { newlyQualifiedToday: false, currentStreak: 0 };
  }

  const userId = getActiveProgressUser();
  const recordedKey = `${RECORDED_TESTS_PREFIX}_${userId}`;
  try {
    const raw = window.localStorage.getItem(recordedKey);
    const seen = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    if (seen[attemptId]) {
      return {
        newlyQualifiedToday: false,
        currentStreak: computeStreakView(readStateForUser(userId)).currentStreak,
      };
    }
    seen[attemptId] = true;
    const keys = Object.keys(seen);
    if (keys.length > 50) {
      for (const old of keys.slice(0, keys.length - 50)) delete seen[old];
    }
    window.localStorage.setItem(recordedKey, JSON.stringify(seen));
  } catch {
    // Continue even if storage fails
  }

  const today = getLocalDateKey(0);
  const yesterday = getLocalDateKey(-1);

  const rolled = rolloverToToday(readStateForUser(userId), today);
  const withTest: StoredStreakState = {
    ...rolled,
    m: rolled.m + 1,
  };

  const { next, newlyQualifiedToday } = qualifyIfEligible(
    withTest,
    today,
    yesterday
  );
  writeStateForUser(next, userId);
  scheduleStreakSync(userId, true);

  return {
    newlyQualifiedToday,
    currentStreak: computeStreakView(next).currentStreak,
  };
}

/**
 * Merges remote Supabase streak with local/guest progress safely across devices.
 */
export async function mergeCloudStreak(
  userId: string,
  rawRemote: unknown
): Promise<void> {
  if (!isBrowser() || !userId || userId === "guest") return;
  await flushStreakToSupabase(userId);

  const today = getLocalDateKey(0);
  const yesterday = getLocalDateKey(-1);
  const remote = normalizeState(rawRemote);
  const local = readStateForUser(userId);
  const guest = readStateForUser("guest");

  const candidates = [remote, local, guest];
  let bestQd = "";
  let bestCForQd = 0;
  let maxBest = 0;
  let todayPyqs = 0;
  const todayIds = new Set<string>();
  let todayTests = 0;

  for (const s of candidates) {
    maxBest = Math.max(maxBest, s.b);
    if (s.qd && s.qd > bestQd) {
      bestQd = s.qd;
      bestCForQd = s.c;
    } else if (s.qd && s.qd === bestQd) {
      bestCForQd = Math.max(bestCForQd, s.c);
    }

    if (s.d === today) {
      todayPyqs = Math.max(todayPyqs, s.qIds.length, s.qCount);
      for (const id of s.qIds) todayIds.add(id);
      todayTests = Math.max(todayTests, s.m);
    }
  }

  // Keep today's activity if any source recorded today
  const baseMerged: StoredStreakState = {
    c: bestCForQd,
    b: Math.max(maxBest, bestCForQd),
    d: todayPyqs > 0 || todayTests > 0 ? today : remote.d || local.d,
    qd: bestQd,
    qIds: Array.from(todayIds).slice(0, 100),
    qCount: Math.max(todayIds.size, todayPyqs),
    m: todayTests,
  };

  const { next } = qualifyIfEligible(baseMerged, today, yesterday);
  writeStateForUser(next, userId);

  const remoteWire = JSON.stringify(toWire(remote));
  const nextWire = JSON.stringify(toWire(next));
  if (remoteWire !== nextWire) {
    markDirty(userId, true);
    await flushStreakToSupabase(userId);
  }
}

function subscribeStreak(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(STREAK_EVENT, callback);
  window.addEventListener("gate-mt-progress-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STREAK_EVENT, callback);
    window.removeEventListener("gate-mt-progress-change", callback);
  };
}

export function useStreak(): StreakView {
  return useSyncExternalStore(
    subscribeStreak,
    readStreakViewSnapshot,
    () => EMPTY_VIEW
  );
}
