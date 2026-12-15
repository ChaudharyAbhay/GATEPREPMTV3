"use client";

import { useSyncExternalStore } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getActiveProgressUser } from "@/lib/progress-store";

const BOOKMARKS_PREFIX = "gate_mt_bookmarks_v1";
const BOOKMARKS_DIRTY_PREFIX = "gate_mt_bookmarks_dirty_v1";
const BOOKMARKS_EVENT = "gate-mt-bookmarks-change";
const FLUSH_DELAY_MS = 6000;
const MAX_BOOKMARKS = 500;

const EMPTY_BOOKMARKS: string[] = [];
let cachedKey = "";
let cachedRaw: string | null = null;
let cachedList: string[] = EMPTY_BOOKMARKS;
let bookmarkFlushTimer: number | null = null;
let bookmarkListenersAdded = false;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function getStorageKey(userId = getActiveProgressUser()): string {
  return `${BOOKMARKS_PREFIX}_${userId}`;
}

function readBookmarksForUser(userId: string): string[] {
  if (!isBrowser()) return EMPTY_BOOKMARKS;
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

function readBookmarksSnapshot(): string[] {
  if (!isBrowser()) return EMPTY_BOOKMARKS;
  try {
    const key = getStorageKey();
    const raw = window.localStorage.getItem(key);
    if (key === cachedKey && raw === cachedRaw) {
      return cachedList;
    }
    cachedKey = key;
    cachedRaw = raw;
    if (!raw) {
      cachedList = EMPTY_BOOKMARKS;
      return cachedList;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      cachedList = EMPTY_BOOKMARKS;
      return cachedList;
    }
    cachedList = parsed.filter((x): x is string => typeof x === "string");
    return cachedList;
  } catch {
    return EMPTY_BOOKMARKS;
  }
}

function writeBookmarksSnapshot(
  ids: string[],
  userId = getActiveProgressUser()
): void {
  if (!isBrowser()) return;
  try {
    const clean = Array.from(new Set(ids)).slice(0, MAX_BOOKMARKS);
    const key = getStorageKey(userId);
    const raw = JSON.stringify(clean);
    cachedKey = key;
    cachedRaw = raw;
    cachedList = clean;
    window.localStorage.setItem(key, raw);
    window.dispatchEvent(new Event(BOOKMARKS_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function markBookmarksDirty(userId: string, dirty: boolean): void {
  if (!isBrowser() || userId === "guest") return;
  try {
    const key = `${BOOKMARKS_DIRTY_PREFIX}_${userId}`;
    if (dirty) window.localStorage.setItem(key, "1");
    else window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

function isBookmarksDirty(userId: string): boolean {
  if (!isBrowser() || userId === "guest") return false;
  try {
    return window.localStorage.getItem(`${BOOKMARKS_DIRTY_PREFIX}_${userId}`) === "1";
  } catch {
    return false;
  }
}

export async function flushBookmarksToSupabase(
  userId = getActiveProgressUser()
): Promise<void> {
  if (!isBrowser() || userId === "guest" || !isBookmarksDirty(userId)) return;
  if (bookmarkFlushTimer !== null) {
    window.clearTimeout(bookmarkFlushTimer);
    bookmarkFlushTimer = null;
  }

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  const list = readBookmarksForUser(userId);
  try {
    const { error } = await supabase
      .from("profiles")
      .update({
        bookmarks: list,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);
    if (!error) {
      markBookmarksDirty(userId, false);
    }
  } catch {
    // Retry on next toggle/sync; ignore gracefully if migration hasn't run yet
  }
}

function ensureBookmarkLifecycleListeners(): void {
  if (!isBrowser() || bookmarkListenersAdded) return;
  bookmarkListenersAdded = true;

  const onHide = () => {
    const uid = getActiveProgressUser();
    if (uid !== "guest") void flushBookmarksToSupabase(uid);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") onHide();
  });
  window.addEventListener("pagehide", onHide);
}

function scheduleBookmarkFlush(userId: string): void {
  if (!isBrowser() || userId === "guest") return;
  markBookmarksDirty(userId, true);
  ensureBookmarkLifecycleListeners();

  if (bookmarkFlushTimer !== null) {
    window.clearTimeout(bookmarkFlushTimer);
  }
  bookmarkFlushTimer = window.setTimeout(() => {
    bookmarkFlushTimer = null;
    void flushBookmarksToSupabase(userId);
  }, FLUSH_DELAY_MS);
}

/**
 * Merges remote Supabase bookmarks with local/guest bookmarks without overwriting.
 */
export async function mergeCloudBookmarks(
  userId: string,
  remoteIds: string[]
): Promise<void> {
  if (!isBrowser() || !userId || userId === "guest") return;
  await flushBookmarksToSupabase(userId);

  const guestIds = readBookmarksForUser("guest");
  const localIds = readBookmarksForUser(userId);
  const remoteSet = new Set(remoteIds);

  const merged = Array.from(new Set([...remoteIds, ...localIds, ...guestIds])).slice(
    0,
    MAX_BOOKMARKS
  );
  writeBookmarksSnapshot(merged, userId);

  const hasUnsyncedLocal = merged.some((id) => !remoteSet.has(id));
  if (hasUnsyncedLocal) {
    markBookmarksDirty(userId, true);
    await flushBookmarksToSupabase(userId);
  }
}

function subscribeBookmarks(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(BOOKMARKS_EVENT, callback);
  window.addEventListener("gate-mt-progress-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(BOOKMARKS_EVENT, callback);
    window.removeEventListener("gate-mt-progress-change", callback);
  };
}

export function useBookmarks(): Set<string> {
  const list = useSyncExternalStore(
    subscribeBookmarks,
    readBookmarksSnapshot,
    () => EMPTY_BOOKMARKS
  );
  return new Set(list);
}

export function toggleBookmark(questionId: string): boolean {
  const userId = getActiveProgressUser();
  const current = readBookmarksSnapshot();
  const exists = current.includes(questionId);
  const next = exists
    ? current.filter((id) => id !== questionId)
    : [...current, questionId];
  writeBookmarksSnapshot(next, userId);

  if (userId !== "guest") {
    scheduleBookmarkFlush(userId);
  }
  return !exists;
}
