"use client";

import { useSyncExternalStore } from "react";
import { getActiveProgressUser } from "@/lib/progress-store";

const BOOKMARKS_PREFIX = "gate_mt_bookmarks_v1";
const BOOKMARKS_EVENT = "gate-mt-bookmarks-change";

const EMPTY_BOOKMARKS: string[] = [];
let cachedKey = "";
let cachedRaw: string | null = null;
let cachedList: string[] = EMPTY_BOOKMARKS;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function getStorageKey(userId = getActiveProgressUser()): string {
  return `${BOOKMARKS_PREFIX}_${userId}`;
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

function writeBookmarksSnapshot(ids: string[]): void {
  if (!isBrowser()) return;
  try {
    const key = getStorageKey();
    const raw = JSON.stringify(ids);
    cachedKey = key;
    cachedRaw = raw;
    cachedList = ids;
    window.localStorage.setItem(key, raw);
    window.dispatchEvent(new Event(BOOKMARKS_EVENT));
  } catch {
    // Ignore storage quota errors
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
  const current = readBookmarksSnapshot();
  const exists = current.includes(questionId);
  const next = exists
    ? current.filter((id) => id !== questionId)
    : [...current, questionId];
  writeBookmarksSnapshot(next);
  return !exists;
}
