"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getActiveProgressUser } from "@/lib/progress-store";
import { VIDEO_COURSE_ID_INDEX } from "@/lib/study/videos/id-index";

const STUDY_STORAGE_PREFIX = "gate_mt_textbook_progress_v2";
const VIDEO_STORAGE_PREFIX = "gate_mt_video_progress_v1";
const SYNC_DIRTY_PREFIX = "gate_mt_study_sync_dirty_v1";
const STUDY_EVENT = "gate-mt-textbook-progress-change";
const VIDEO_EVENT = "gate-mt-video-progress-change";
const THEME_EVENT = "gate-mt-theme-change";
const FLUSH_DELAY_MS = 6000;

const VALID_PALETTES = new Set([
  "forge",
  "classic",
  "obsidian",
  "emerald",
  "crimson",
  "violet",
  "nordic",
]);

interface CompactStudySyncWire {
  s?: {
    c?: string[];
    b?: string[];
    q?: Record<string, [number, number]>;
    lv?: string;
    lc?: string;
  };
  v?: {
    r?: Record<string, string>;
    lc?: number;
    lv?: number;
  };
  t?: [0 | 1, string];
}

// Precompute fast lookups over VIDEO_COURSE_ID_INDEX
const slugToCourseIdx = new Map<string, number>();
const courseVideoToIdx = new Map<string, Map<string, number>>();
for (let cIdx = 0; cIdx < VIDEO_COURSE_ID_INDEX.length; cIdx++) {
  const entry = VIDEO_COURSE_ID_INDEX[cIdx];
  slugToCourseIdx.set(entry.slug, cIdx);
  const vMap = new Map<string, number>();
  for (let vIdx = 0; vIdx < entry.ids.length; vIdx++) {
    vMap.set(entry.ids[vIdx], vIdx + 1); // 1-based lecture index
  }
  courseVideoToIdx.set(entry.slug, vMap);
}

let flushTimer: number | null = null;
let listenersAttached = false;
let cloudSyncSupported = true;

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

function encodeSortedInts(nums: number[]): string {
  if (nums.length === 0) return "";
  const sorted = Array.from(new Set(nums))
    .filter((n) => Number.isInteger(n) && n > 0)
    .sort((a, b) => a - b);
  if (sorted.length === 0) return "";
  const parts: string[] = [];
  let start = sorted[0];
  let end = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i];
    } else {
      parts.push(start === end ? `${start}` : `${start}-${end}`);
      start = sorted[i];
      end = sorted[i];
    }
  }
  parts.push(start === end ? `${start}` : `${start}-${end}`);
  return parts.join(",");
}

function decodeRangeString(str: string): number[] {
  const out: number[] = [];
  for (const part of str.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const dash = trimmed.indexOf("-");
    if (dash === -1) {
      const n = Number(trimmed);
      if (Number.isInteger(n) && n > 0) out.push(n);
    } else {
      const a = Number(trimmed.slice(0, dash));
      const b = Number(trimmed.slice(dash + 1));
      if (
        Number.isInteger(a) &&
        Number.isInteger(b) &&
        a > 0 &&
        b >= a &&
        b - a <= 500
      ) {
        for (let k = a; k <= b; k++) out.push(k);
      }
    }
  }
  return out;
}

function readLocalStudy(userId: string) {
  try {
    const raw = window.localStorage.getItem(`${STUDY_STORAGE_PREFIX}_${userId}`);
    if (!raw) return null;
    const obj = JSON.parse(raw) as Record<string, unknown>;
    return {
      completedChapterIds: Array.isArray(obj.completedChapterIds)
        ? obj.completedChapterIds.filter((x): x is string => typeof x === "string")
        : [],
      bookmarkedChapterIds: Array.isArray(obj.bookmarkedChapterIds)
        ? obj.bookmarkedChapterIds.filter((x): x is string => typeof x === "string")
        : [],
      checkpointBest:
        obj.checkpointBest && typeof obj.checkpointBest === "object"
          ? (obj.checkpointBest as Record<string, { score: number; total: number }>)
          : {},
      lastReadVolume:
        typeof obj.lastReadVolume === "string" ? obj.lastReadVolume : null,
      lastReadChapterId:
        typeof obj.lastReadChapterId === "string" ? obj.lastReadChapterId : null,
    };
  } catch {
    return null;
  }
}

function readLocalVideo(userId: string) {
  try {
    const raw = window.localStorage.getItem(`${VIDEO_STORAGE_PREFIX}_${userId}`);
    if (!raw) return null;
    const obj = JSON.parse(raw) as Record<string, unknown>;
    return {
      watchedLectureKeys: Array.isArray(obj.watchedLectureKeys)
        ? obj.watchedLectureKeys.filter((x): x is string => typeof x === "string")
        : [],
      lastCourseSlug:
        typeof obj.lastCourseSlug === "string" ? obj.lastCourseSlug : null,
      lastVideoId: typeof obj.lastVideoId === "string" ? obj.lastVideoId : null,
    };
  } catch {
    return null;
  }
}

function buildCompactWirePayload(userId: string): CompactStudySyncWire {
  const payload: CompactStudySyncWire = {};

  const study = readLocalStudy(userId);
  if (study) {
    const qCompact: Record<string, [number, number]> = {};
    for (const [k, v] of Object.entries(study.checkpointBest)) {
      if (
        v &&
        typeof v.score === "number" &&
        typeof v.total === "number" &&
        v.total > 0
      ) {
        qCompact[k] = [v.score, v.total];
      }
    }
    const sOut: NonNullable<CompactStudySyncWire["s"]> = {};
    if (study.completedChapterIds.length > 0) {
      sOut.c = Array.from(new Set(study.completedChapterIds));
    }
    if (study.bookmarkedChapterIds.length > 0) {
      sOut.b = Array.from(new Set(study.bookmarkedChapterIds));
    }
    if (Object.keys(qCompact).length > 0) {
      sOut.q = qCompact;
    }
    if (study.lastReadVolume) sOut.lv = study.lastReadVolume;
    if (study.lastReadChapterId) sOut.lc = study.lastReadChapterId;
    if (Object.keys(sOut).length > 0) {
      payload.s = sOut;
    }
  }

  const video = readLocalVideo(userId);
  if (video) {
    const byCourseIdx = new Map<number, number[]>();
    for (const key of video.watchedLectureKeys) {
      const colon = key.indexOf(":");
      if (colon === -1) continue;
      const slug = key.slice(0, colon);
      const vid = key.slice(colon + 1);
      const cIdx = slugToCourseIdx.get(slug);
      const vIdx = courseVideoToIdx.get(slug)?.get(vid);
      if (cIdx === undefined || vIdx === undefined) continue;
      const arr = byCourseIdx.get(cIdx) ?? [];
      arr.push(vIdx);
      byCourseIdx.set(cIdx, arr);
    }
    const r: Record<string, string> = {};
    for (const [cIdx, indices] of byCourseIdx.entries()) {
      const encoded = encodeSortedInts(indices);
      if (encoded) r[String(cIdx)] = encoded;
    }
    const vOut: NonNullable<CompactStudySyncWire["v"]> = {};
    if (Object.keys(r).length > 0) vOut.r = r;
    if (video.lastCourseSlug && video.lastVideoId) {
      const cIdx = slugToCourseIdx.get(video.lastCourseSlug);
      const vIdx = courseVideoToIdx
        .get(video.lastCourseSlug)
        ?.get(video.lastVideoId);
      if (cIdx !== undefined && vIdx !== undefined) {
        vOut.lc = cIdx;
        vOut.lv = vIdx;
      }
    }
    if (Object.keys(vOut).length > 0) {
      payload.v = vOut;
    }
  }

  const dark = window.localStorage.getItem("gate_mt_theme") === "dark" ? 1 : 0;
  const paletteRaw = window.localStorage.getItem("gate_mt_palette") ?? "forge";
  const palette = VALID_PALETTES.has(paletteRaw) ? paletteRaw : "forge";
  payload.t = [dark, palette];

  return payload;
}

function markDirty(userId: string, dirty: boolean): void {
  if (!isBrowser() || userId === "guest") return;
  try {
    const key = `${SYNC_DIRTY_PREFIX}_${userId}`;
    if (dirty) window.localStorage.setItem(key, "1");
    else window.localStorage.removeItem(key);
  } catch {
    // Ignore storage quota failures
  }
}

function isDirty(userId: string): boolean {
  if (!isBrowser() || userId === "guest") return false;
  try {
    return window.localStorage.getItem(`${SYNC_DIRTY_PREFIX}_${userId}`) === "1";
  } catch {
    return false;
  }
}

export async function flushStudySyncToSupabase(
  userId = getActiveProgressUser()
): Promise<void> {
  if (
    !isBrowser() ||
    !cloudSyncSupported ||
    !userId ||
    userId === "guest" ||
    !isDirty(userId)
  ) {
    return;
  }
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
    flushTimer = null;
  }

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  const wire = buildCompactWirePayload(userId);
  try {
    const { error } = await supabase
      .from("profiles")
      .update({
        study_sync: wire,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (error) {
      if (error.message?.toLowerCase().includes("study_sync")) {
        cloudSyncSupported = false;
      }
      return;
    }
    markDirty(userId, false);
  } catch {
    // Leave dirty flag intact to retry on next flush
  }
}

function ensureLifecycleListeners(): void {
  if (!isBrowser() || listenersAttached) return;
  listenersAttached = true;
  window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      void flushStudySyncToSupabase();
    }
  });
  window.addEventListener("pagehide", () => {
    void flushStudySyncToSupabase();
  });
  window.addEventListener("online", () => {
    void flushStudySyncToSupabase();
  });
}

export function scheduleStudySync(userId = getActiveProgressUser()): void {
  if (!isBrowser() || !userId || userId === "guest" || !cloudSyncSupported) {
    return;
  }
  markDirty(userId, true);
  ensureLifecycleListeners();
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
  }
  flushTimer = window.setTimeout(() => {
    flushTimer = null;
    void flushStudySyncToSupabase(userId);
  }, FLUSH_DELAY_MS);
}

export async function mergeCloudStudySync(
  userId: string,
  rawRemote: unknown
): Promise<void> {
  if (!isBrowser() || !userId || userId === "guest") return;

  const remote =
    rawRemote && typeof rawRemote === "object"
      ? (rawRemote as CompactStudySyncWire)
      : {};
  let needsPush = isDirty(userId);

  // 1. Merge Study Textbook Progress
  const localStudy = readLocalStudy(userId);
  const rStudy = remote.s && typeof remote.s === "object" ? remote.s : null;
  if (rStudy || localStudy) {
    const remoteCompleted = Array.isArray(rStudy?.c)
      ? rStudy.c.filter((x): x is string => typeof x === "string")
      : [];
    const remoteBookmarked = Array.isArray(rStudy?.b)
      ? rStudy.b.filter((x): x is string => typeof x === "string")
      : [];
    const localCompleted = localStudy?.completedChapterIds ?? [];
    const localBookmarked = localStudy?.bookmarkedChapterIds ?? [];

    const mergedCompleted = Array.from(
      new Set([...remoteCompleted, ...localCompleted])
    );
    const mergedBookmarked = Array.from(
      new Set([...remoteBookmarked, ...localBookmarked])
    );

    const mergedQ: Record<string, { score: number; total: number }> = {
      ...(localStudy?.checkpointBest ?? {}),
    };
    if (rStudy?.q && typeof rStudy.q === "object") {
      for (const [k, pair] of Object.entries(rStudy.q)) {
        if (
          Array.isArray(pair) &&
          typeof pair[0] === "number" &&
          typeof pair[1] === "number"
        ) {
          const cur = mergedQ[k];
          if (!cur || pair[0] > cur.score) {
            mergedQ[k] = { score: pair[0], total: pair[1] };
          }
        }
      }
    }

    const lastReadVolume =
      localStudy?.lastReadVolume ??
      (typeof rStudy?.lv === "string" ? rStudy.lv : null);
    const lastReadChapterId =
      localStudy?.lastReadChapterId ??
      (typeof rStudy?.lc === "string" ? rStudy.lc : null);

    if (
      mergedCompleted.length > remoteCompleted.length ||
      mergedBookmarked.length > remoteBookmarked.length ||
      Object.keys(mergedQ).length > Object.keys(rStudy?.q ?? {}).length ||
      (!rStudy?.lc && Boolean(lastReadChapterId))
    ) {
      needsPush = true;
    }

    window.localStorage.setItem(
      `${STUDY_STORAGE_PREFIX}_${userId}`,
      JSON.stringify({
        completedChapterIds: mergedCompleted,
        bookmarkedChapterIds: mergedBookmarked,
        checkpointBest: mergedQ,
        lastReadVolume,
        lastReadChapterId,
      })
    );
    window.dispatchEvent(new Event(STUDY_EVENT));
  }

  // 2. Merge NPTEL Video Progress
  const localVideo = readLocalVideo(userId);
  const rVideo = remote.v && typeof remote.v === "object" ? remote.v : null;
  if (rVideo || localVideo) {
    const remoteKeys: string[] = [];
    if (rVideo?.r && typeof rVideo.r === "object") {
      for (const [cIdxStr, rangeStr] of Object.entries(rVideo.r)) {
        const courseEntry = VIDEO_COURSE_ID_INDEX[Number(cIdxStr)];
        if (!courseEntry || typeof rangeStr !== "string") continue;
        for (const lecIdx of decodeRangeString(rangeStr)) {
          const vid = courseEntry.ids[lecIdx - 1];
          if (vid) remoteKeys.push(`${courseEntry.slug}:${vid}`);
        }
      }
    }
    const localKeys = localVideo?.watchedLectureKeys ?? [];
    const mergedKeys = Array.from(new Set([...remoteKeys, ...localKeys]));

    let remoteLastSlug: string | null = null;
    let remoteLastVid: string | null = null;
    if (typeof rVideo?.lc === "number" && typeof rVideo?.lv === "number") {
      const courseEntry = VIDEO_COURSE_ID_INDEX[rVideo.lc];
      const vid = courseEntry?.ids[rVideo.lv - 1];
      if (courseEntry && vid) {
        remoteLastSlug = courseEntry.slug;
        remoteLastVid = vid;
      }
    }

    const lastCourseSlug = localVideo?.lastCourseSlug ?? remoteLastSlug;
    const lastVideoId = localVideo?.lastVideoId ?? remoteLastVid;

    if (
      mergedKeys.length > remoteKeys.length ||
      (rVideo?.lv === undefined && Boolean(lastVideoId))
    ) {
      needsPush = true;
    }

    window.localStorage.setItem(
      `${VIDEO_STORAGE_PREFIX}_${userId}`,
      JSON.stringify({
        watchedLectureKeys: mergedKeys,
        lastCourseSlug,
        lastVideoId,
      })
    );
    window.dispatchEvent(new Event(VIDEO_EVENT));
  }

  // 3. Sync Theme & Palette (adopt remote when signing in unless local dirty)
  const rTheme = Array.isArray(remote.t) ? remote.t : null;
  if (rTheme && rTheme.length === 2 && !isDirty(userId)) {
    const nextDark = rTheme[0] === 1;
    const nextPalette =
      typeof rTheme[1] === "string" && VALID_PALETTES.has(rTheme[1])
        ? rTheme[1]
        : "forge";
    window.localStorage.setItem("gate_mt_theme", nextDark ? "dark" : "light");
    window.localStorage.setItem("gate_mt_palette", nextPalette);
    window.dispatchEvent(new Event(THEME_EVENT));
  } else if (!rTheme) {
    needsPush = true;
  }

  if (needsPush) {
    markDirty(userId, true);
    await flushStudySyncToSupabase(userId);
  }
}
