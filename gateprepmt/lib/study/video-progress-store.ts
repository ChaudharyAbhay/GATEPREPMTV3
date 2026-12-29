"use client";

import { useSyncExternalStore } from "react";
import { getActiveProgressUser } from "@/lib/progress-store";
import { scheduleStudySync } from "@/lib/study-sync";

const STORAGE_PREFIX = "gate_mt_video_progress_v1";
const VIDEO_PROGRESS_EVENT = "gate-mt-video-progress-change";

export interface VideoProgressState {
  watchedLectureKeys: string[];
  lastCourseSlug: string | null;
  lastVideoId: string | null;
}

const EMPTY_STATE: VideoProgressState = {
  watchedLectureKeys: [],
  lastCourseSlug: null,
  lastVideoId: null,
};

let cachedKey = "";
let cachedRaw: string | null = null;
let cachedSnapshot: VideoProgressState = EMPTY_STATE;

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

function getStorageKey(userId = getActiveProgressUser()): string {
  return `${STORAGE_PREFIX}_${userId}`;
}

export function getLectureKey(courseSlug: string, videoId: string): string {
  return `${courseSlug}:${videoId}`;
}

function normalize(rawObj: unknown): VideoProgressState {
  if (!rawObj || typeof rawObj !== "object") return EMPTY_STATE;
  const obj = rawObj as Partial<VideoProgressState>;
  const watchedLectureKeys = Array.isArray(obj.watchedLectureKeys)
    ? Array.from(
        new Set(
          obj.watchedLectureKeys.filter((x): x is string => typeof x === "string")
        )
      )
    : [];
  return {
    watchedLectureKeys,
    lastCourseSlug:
      typeof obj.lastCourseSlug === "string" ? obj.lastCourseSlug : null,
    lastVideoId: typeof obj.lastVideoId === "string" ? obj.lastVideoId : null,
  };
}

function readSnapshot(): VideoProgressState {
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

function writeSnapshot(next: VideoProgressState): void {
  if (!isBrowser()) return;
  try {
    const key = getStorageKey();
    const normalized = normalize(next);
    const raw = JSON.stringify(normalized);
    window.localStorage.setItem(key, raw);
    cachedKey = key;
    cachedRaw = raw;
    cachedSnapshot = normalized;
    window.dispatchEvent(new Event(VIDEO_PROGRESS_EVENT));
    scheduleStudySync();
  } catch {
    // Ignore storage quota errors
  }
}

function subscribe(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(VIDEO_PROGRESS_EVENT, onChange);
  window.addEventListener("gate-mt-progress-change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(VIDEO_PROGRESS_EVENT, onChange);
    window.removeEventListener("gate-mt-progress-change", onChange);
  };
}

export function useVideoProgress(): VideoProgressState {
  return useSyncExternalStore(subscribe, readSnapshot, () => EMPTY_STATE);
}

export function toggleLectureWatched(courseSlug: string, videoId: string): boolean {
  const cur = readSnapshot();
  const key = getLectureKey(courseSlug, videoId);
  const exists = cur.watchedLectureKeys.includes(key);
  const watchedLectureKeys = exists
    ? cur.watchedLectureKeys.filter((k) => k !== key)
    : [...cur.watchedLectureKeys, key];
  writeSnapshot({ ...cur, watchedLectureKeys });
  return !exists;
}

export function markLectureWatched(courseSlug: string, videoId: string): void {
  const cur = readSnapshot();
  const key = getLectureKey(courseSlug, videoId);
  if (cur.watchedLectureKeys.includes(key)) return;
  writeSnapshot({
    ...cur,
    watchedLectureKeys: [...cur.watchedLectureKeys, key],
  });
}

export function setLastWatchedVideo(courseSlug: string, videoId: string): void {
  const cur = readSnapshot();
  if (cur.lastCourseSlug === courseSlug && cur.lastVideoId === videoId) return;
  writeSnapshot({
    ...cur,
    lastCourseSlug: courseSlug,
    lastVideoId: videoId,
  });
}
