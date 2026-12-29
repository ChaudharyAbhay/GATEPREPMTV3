"use client";

import { useSyncExternalStore } from "react";
import { getActiveProgressUser } from "@/lib/progress-store";
import { scheduleStudySync } from "@/lib/study-sync";

const STORAGE_PREFIX = "gate_mt_textbook_progress_v2";
const STUDY_PROGRESS_EVENT = "gate-mt-textbook-progress-change";

export interface TextbookProgressState {
  completedChapterIds: string[];
  bookmarkedChapterIds: string[];
  checkpointBest: Record<string, { score: number; total: number }>;
  lastReadVolume: string | null;
  lastReadChapterId: string | null;
}

const EMPTY_STATE: TextbookProgressState = {
  completedChapterIds: [],
  bookmarkedChapterIds: [],
  checkpointBest: {},
  lastReadVolume: null,
  lastReadChapterId: null,
};

let cachedKey = "";
let cachedRaw: string | null = null;
let cachedSnapshot: TextbookProgressState = EMPTY_STATE;

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

function getStorageKey(userId = getActiveProgressUser()): string {
  return `${STORAGE_PREFIX}_${userId}`;
}

function normalize(rawObj: unknown): TextbookProgressState {
  if (!rawObj || typeof rawObj !== "object") return EMPTY_STATE;
  const obj = rawObj as Partial<TextbookProgressState>;
  const completedChapterIds = Array.isArray(obj.completedChapterIds)
    ? Array.from(
        new Set(
          obj.completedChapterIds.filter((x): x is string => typeof x === "string")
        )
      )
    : [];
  const bookmarkedChapterIds = Array.isArray(obj.bookmarkedChapterIds)
    ? Array.from(
        new Set(
          obj.bookmarkedChapterIds.filter((x): x is string => typeof x === "string")
        )
      )
    : [];
  const checkpointBest: Record<string, { score: number; total: number }> = {};
  if (obj.checkpointBest && typeof obj.checkpointBest === "object") {
    for (const [k, v] of Object.entries(obj.checkpointBest)) {
      if (
        v &&
        typeof v === "object" &&
        typeof v.score === "number" &&
        typeof v.total === "number"
      ) {
        checkpointBest[k] = { score: v.score, total: v.total };
      }
    }
  }
  return {
    completedChapterIds,
    bookmarkedChapterIds,
    checkpointBest,
    lastReadVolume:
      typeof obj.lastReadVolume === "string" ? obj.lastReadVolume : null,
    lastReadChapterId:
      typeof obj.lastReadChapterId === "string" ? obj.lastReadChapterId : null,
  };
}

function readSnapshot(): TextbookProgressState {
  if (!isBrowser()) return EMPTY_STATE;
  try {
    const key = getStorageKey();
    const raw = window.localStorage.getItem(key);
    if (key === cachedKey && raw === cachedRaw) {
      return cachedSnapshot;
    }
    cachedKey = key;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_STATE;
      return cachedSnapshot;
    }
    cachedSnapshot = normalize(JSON.parse(raw));
    return cachedSnapshot;
  } catch {
    return EMPTY_STATE;
  }
}

function writeSnapshot(next: TextbookProgressState): void {
  if (!isBrowser()) return;
  try {
    const key = getStorageKey();
    const raw = JSON.stringify(next);
    cachedKey = key;
    cachedRaw = raw;
    cachedSnapshot = next;
    window.localStorage.setItem(key, raw);
    window.dispatchEvent(new Event(STUDY_PROGRESS_EVENT));
    scheduleStudySync();
  } catch {
    // Ignore storage quota errors
  }
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onChange = () => callback();
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key.startsWith(STORAGE_PREFIX)) {
      cachedKey = "";
      cachedRaw = null;
      callback();
    }
  };
  window.addEventListener(STUDY_PROGRESS_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  window.addEventListener("gate-mt-progress-change", onChange);
  return () => {
    window.removeEventListener(STUDY_PROGRESS_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("gate-mt-progress-change", onChange);
  };
}

export function useTextbookProgress(): TextbookProgressState {
  return useSyncExternalStore(
    subscribe,
    readSnapshot,
    () => EMPTY_STATE
  );
}

export function toggleChapterCompleted(
  chapterId: string,
  completed: boolean,
  volumeSlug?: string
): void {
  const cur = readSnapshot();
  const has = cur.completedChapterIds.includes(chapterId);
  const completedChapterIds = completed
    ? has
      ? cur.completedChapterIds
      : [...cur.completedChapterIds, chapterId]
    : cur.completedChapterIds.filter((id) => id !== chapterId);

  writeSnapshot({
    ...cur,
    completedChapterIds,
    lastReadVolume: volumeSlug ?? cur.lastReadVolume,
    lastReadChapterId: chapterId,
  });
}

export function toggleChapterBookmark(chapterId: string): void {
  const cur = readSnapshot();
  const has = cur.bookmarkedChapterIds.includes(chapterId);
  const bookmarkedChapterIds = has
    ? cur.bookmarkedChapterIds.filter((id) => id !== chapterId)
    : [...cur.bookmarkedChapterIds, chapterId];
  writeSnapshot({ ...cur, bookmarkedChapterIds });
}

export function recordChapterCheckpoint(
  chapterId: string,
  score: number,
  total: number,
  volumeSlug?: string
): void {
  const cur = readSnapshot();
  const prev = cur.checkpointBest[chapterId];
  const bestScore = prev ? Math.max(prev.score, score) : score;
  const completedChapterIds =
    total > 0 && score === total && !cur.completedChapterIds.includes(chapterId)
      ? [...cur.completedChapterIds, chapterId]
      : cur.completedChapterIds;
  writeSnapshot({
    ...cur,
    completedChapterIds,
    checkpointBest: {
      ...cur.checkpointBest,
      [chapterId]: { score: bestScore, total },
    },
    lastReadVolume: volumeSlug ?? cur.lastReadVolume,
    lastReadChapterId: chapterId,
  });
}

export function markChapterVisited(volumeSlug: string, chapterId: string): void {
  const cur = readSnapshot();
  if (
    cur.lastReadVolume === volumeSlug &&
    cur.lastReadChapterId === chapterId
  ) {
    return;
  }
  writeSnapshot({
    ...cur,
    lastReadVolume: volumeSlug,
    lastReadChapterId: chapterId,
  });
}
