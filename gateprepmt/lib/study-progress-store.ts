"use client";

import { useSyncExternalStore } from "react";
import { getActiveProgressUser } from "@/lib/progress-store";

const STORAGE_PREFIX = "gate_mt_study_trails_v1";
const STUDY_TRAILS_EVENT = "gate-mt-study-trails-change";

export interface StudyTrailProgressState {
  completedNodeIds: string[];
  checkpointBest: Record<string, { score: number; total: number }>;
  lastVisitedSlug: string | null;
  lastVisitedNodeId: string | null;
}

const EMPTY_STATE: StudyTrailProgressState = {
  completedNodeIds: [],
  checkpointBest: {},
  lastVisitedSlug: null,
  lastVisitedNodeId: null,
};

let cachedKey = "";
let cachedRaw: string | null = null;
let cachedSnapshot: StudyTrailProgressState = EMPTY_STATE;

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

function getStorageKey(userId = getActiveProgressUser()): string {
  return `${STORAGE_PREFIX}_${userId}`;
}

function normalizeState(rawObj: unknown): StudyTrailProgressState {
  if (!rawObj || typeof rawObj !== "object") return EMPTY_STATE;
  const obj = rawObj as Partial<StudyTrailProgressState>;
  const completedNodeIds = Array.isArray(obj.completedNodeIds)
    ? Array.from(
        new Set(
          obj.completedNodeIds.filter((id): id is string => typeof id === "string")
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
    completedNodeIds,
    checkpointBest,
    lastVisitedSlug:
      typeof obj.lastVisitedSlug === "string" ? obj.lastVisitedSlug : null,
    lastVisitedNodeId:
      typeof obj.lastVisitedNodeId === "string" ? obj.lastVisitedNodeId : null,
  };
}

function readSnapshot(): StudyTrailProgressState {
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
    cachedSnapshot = normalizeState(JSON.parse(raw));
    return cachedSnapshot;
  } catch {
    return EMPTY_STATE;
  }
}

function writeSnapshot(next: StudyTrailProgressState): void {
  if (!isBrowser()) return;
  try {
    const key = getStorageKey();
    const raw = JSON.stringify(next);
    cachedKey = key;
    cachedRaw = raw;
    cachedSnapshot = next;
    window.localStorage.setItem(key, raw);
    window.dispatchEvent(new Event(STUDY_TRAILS_EVENT));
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
  window.addEventListener(STUDY_TRAILS_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  window.addEventListener("gate-mt-progress-change", onChange);
  return () => {
    window.removeEventListener(STUDY_TRAILS_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("gate-mt-progress-change", onChange);
  };
}

export function useStudyTrailProgress(): StudyTrailProgressState {
  return useSyncExternalStore(
    subscribe,
    readSnapshot,
    () => EMPTY_STATE
  );
}

export function setTrailNodeCompleted(
  nodeId: string,
  completed: boolean,
  slug?: string
): void {
  const current = readSnapshot();
  const has = current.completedNodeIds.includes(nodeId);
  const completedNodeIds = completed
    ? has
      ? current.completedNodeIds
      : [...current.completedNodeIds, nodeId]
    : current.completedNodeIds.filter((id) => id !== nodeId);

  writeSnapshot({
    ...current,
    completedNodeIds,
    lastVisitedSlug: slug ?? current.lastVisitedSlug,
    lastVisitedNodeId: nodeId,
  });
}

export function recordTrailCheckpoint(
  nodeId: string,
  score: number,
  total: number,
  slug?: string
): void {
  const current = readSnapshot();
  const prev = current.checkpointBest[nodeId];
  const bestScore = prev ? Math.max(prev.score, score) : score;
  const passedAll = total > 0 && score === total;
  const completedNodeIds =
    passedAll && !current.completedNodeIds.includes(nodeId)
      ? [...current.completedNodeIds, nodeId]
      : current.completedNodeIds;

  writeSnapshot({
    ...current,
    completedNodeIds,
    checkpointBest: {
      ...current.checkpointBest,
      [nodeId]: { score: bestScore, total },
    },
    lastVisitedSlug: slug ?? current.lastVisitedSlug,
    lastVisitedNodeId: nodeId,
  });
}

export function markTrailNodeVisited(slug: string, nodeId: string): void {
  const current = readSnapshot();
  if (
    current.lastVisitedSlug === slug &&
    current.lastVisitedNodeId === nodeId
  ) {
    return;
  }
  writeSnapshot({
    ...current,
    lastVisitedSlug: slug,
    lastVisitedNodeId: nodeId,
  });
}

export interface MetallurgistRankInfo {
  level: number;
  title: string;
  nextTitle: string | null;
  currentMinXp: number;
  nextMinXp: number | null;
  progressPct: number;
}

const RANKS = [
  { level: 1, title: "Apprentice", minXp: 0 },
  { level: 2, title: "Lab Analyst", minXp: 250 },
  { level: 3, title: "Heat Treater", minXp: 700 },
  { level: 4, title: "Process Engineer", minXp: 1400 },
  { level: 5, title: "Metallographer", minXp: 2300 },
  { level: 6, title: "Chief Metallurgist", minXp: 3300 },
];

export function computeMetallurgistRank(xp: number): MetallurgistRankInfo {
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) idx = i;
  }
  const curr = RANKS[idx];
  const next = RANKS[idx + 1] ?? null;
  if (!next) {
    return {
      level: curr.level,
      title: curr.title,
      nextTitle: null,
      currentMinXp: curr.minXp,
      nextMinXp: null,
      progressPct: 100,
    };
  }
  const span = next.minXp - curr.minXp;
  const progressPct = Math.min(
    100,
    Math.max(0, Math.round(((xp - curr.minXp) / span) * 100))
  );
  return {
    level: curr.level,
    title: curr.title,
    nextTitle: next.title,
    currentMinXp: curr.minXp,
    nextMinXp: next.minXp,
    progressPct,
  };
}
