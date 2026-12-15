"use client";

import { useSyncExternalStore } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getActiveProgressUser } from "@/lib/progress-store";

const LEGACY_MASTERED_KEY = "gate_mt_flashcards_mastered_v1";
const FLASHCARDS_PREFIX = "gate_mt_flashcards_mastered_v2";
const FLASHCARDS_DIRTY_PREFIX = "gate_mt_flashcards_dirty_v1";
const FLASHCARDS_EVENT = "gate-mt-flashcards-mastered-change";
const FLUSH_DELAY_MS = 6000;
const MAX_FLASHCARDS = 250;

const EMPTY_IDS: string[] = [];
let cachedKey = "";
let cachedRaw: string | null = null;
let cachedList: string[] = EMPTY_IDS;
let flushTimer: number | null = null;
let listenersAdded = false;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function getStorageKey(userId = getActiveProgressUser()): string {
  return `${FLASHCARDS_PREFIX}_${userId}`;
}

function readLegacyMastered(): string[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(LEGACY_MASTERED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

function readForUser(userId: string): string[] {
  if (!isBrowser()) return EMPTY_IDS;
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) {
      return userId === "guest" ? readLegacyMastered() : [];
    }
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

function readSnapshot(): string[] {
  if (!isBrowser()) return EMPTY_IDS;
  try {
    const userId = getActiveProgressUser();
    const key = getStorageKey(userId);
    let raw = window.localStorage.getItem(key);
    if (!raw && userId === "guest") {
      raw = window.localStorage.getItem(LEGACY_MASTERED_KEY);
    }
    if (key === cachedKey && raw === cachedRaw) {
      return cachedList;
    }
    cachedKey = key;
    cachedRaw = raw;
    if (!raw) {
      cachedList = EMPTY_IDS;
      return cachedList;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedList = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : EMPTY_IDS;
    return cachedList;
  } catch {
    return EMPTY_IDS;
  }
}

function writeSnapshot(ids: string[], userId = getActiveProgressUser()): void {
  if (!isBrowser()) return;
  try {
    const clean = Array.from(new Set(ids)).slice(0, MAX_FLASHCARDS);
    const key = getStorageKey(userId);
    const raw = JSON.stringify(clean);
    cachedKey = key;
    cachedRaw = raw;
    cachedList = clean;
    window.localStorage.setItem(key, raw);
    window.dispatchEvent(new Event(FLASHCARDS_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function markDirty(userId: string, dirty: boolean): void {
  if (!isBrowser() || userId === "guest") return;
  try {
    const key = `${FLASHCARDS_DIRTY_PREFIX}_${userId}`;
    if (dirty) window.localStorage.setItem(key, "1");
    else window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

function isDirty(userId: string): boolean {
  if (!isBrowser() || userId === "guest") return false;
  try {
    return window.localStorage.getItem(`${FLASHCARDS_DIRTY_PREFIX}_${userId}`) === "1";
  } catch {
    return false;
  }
}

export async function flushFlashcardsToSupabase(
  userId = getActiveProgressUser()
): Promise<void> {
  if (!isBrowser() || userId === "guest" || !isDirty(userId)) return;
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
    flushTimer = null;
  }

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  const list = readForUser(userId);
  try {
    const { error } = await supabase
      .from("profiles")
      .update({
        flashcards: list,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);
    if (!error) {
      markDirty(userId, false);
    }
  } catch {
    // Ignore gracefully if schema migration hasn't added flashcards column yet
  }
}

function ensureLifecycleListeners(): void {
  if (!isBrowser() || listenersAdded) return;
  listenersAdded = true;

  const onHide = () => {
    const uid = getActiveProgressUser();
    if (uid !== "guest") void flushFlashcardsToSupabase(uid);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") onHide();
  });
  window.addEventListener("pagehide", onHide);
}

function scheduleFlush(userId: string): void {
  if (!isBrowser() || userId === "guest") return;
  markDirty(userId, true);
  ensureLifecycleListeners();

  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
  }
  flushTimer = window.setTimeout(() => {
    flushTimer = null;
    void flushFlashcardsToSupabase(userId);
  }, FLUSH_DELAY_MS);
}

export async function mergeCloudFlashcards(
  userId: string,
  remoteIds: string[]
): Promise<void> {
  if (!isBrowser() || !userId || userId === "guest") return;
  await flushFlashcardsToSupabase(userId);

  const guestIds = readForUser("guest");
  const localIds = readForUser(userId);
  const remoteSet = new Set(remoteIds);

  const merged = Array.from(new Set([...remoteIds, ...localIds, ...guestIds])).slice(
    0,
    MAX_FLASHCARDS
  );
  writeSnapshot(merged, userId);

  if (merged.some((id) => !remoteSet.has(id))) {
    markDirty(userId, true);
    await flushFlashcardsToSupabase(userId);
  }
}

function subscribe(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(FLASHCARDS_EVENT, callback);
  window.addEventListener("gate-mt-progress-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(FLASHCARDS_EVENT, callback);
    window.removeEventListener("gate-mt-progress-change", callback);
  };
}

export function useMasteredFlashcards(): string[] {
  return useSyncExternalStore(subscribe, readSnapshot, () => EMPTY_IDS);
}

export function toggleMasteredFlashcard(cardId: string): boolean {
  const userId = getActiveProgressUser();
  const current = readSnapshot();
  const exists = current.includes(cardId);
  const next = exists
    ? current.filter((id) => id !== cardId)
    : [...current, cardId];
  writeSnapshot(next, userId);

  if (userId !== "guest") {
    scheduleFlush(userId);
  }
  return !exists;
}
