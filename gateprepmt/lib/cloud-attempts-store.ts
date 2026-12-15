"use client";

import { useSyncExternalStore } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { predictGatePerformance } from "@/lib/gate-predictor";
import { getActiveProgressUser } from "@/lib/progress-store";
import type { ExamResultSummary } from "@/types/exam";

const CLOUD_ATTEMPTS_PREFIX = "gate_mt_cloud_attempts_v1";
const CLOUD_ATTEMPTS_EVENT = "gate-mt-cloud-attempts-change";
const MAX_ATTEMPTS = 30;

export interface CloudAttemptEntry {
  attemptId: string;
  paperId: string;
  year: number;
  title: string;
  marksObtained: number;
  maxMarks: number;
  accuracyPercentage: number;
  gateScore: number;
  submittedAt: number;
}

interface CompactWireAttempt {
  id: string;
  p: string;
  y: number;
  t: string;
  m: number;
  mx: number;
  a: number;
  gs: number;
  at: number;
}

const EMPTY_CLOUD_ATTEMPTS: CloudAttemptEntry[] = [];
let cachedUserKey = "";
let cachedRaw: string | null = null;
let cachedList: CloudAttemptEntry[] = EMPTY_CLOUD_ATTEMPTS;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function getKey(userId = getActiveProgressUser()): string {
  return `${CLOUD_ATTEMPTS_PREFIX}_${userId}`;
}

function toWire(entry: CloudAttemptEntry): CompactWireAttempt {
  return {
    id: entry.attemptId,
    p: entry.paperId,
    y: entry.year,
    t: entry.title,
    m: entry.marksObtained,
    mx: entry.maxMarks,
    a: entry.accuracyPercentage,
    gs: entry.gateScore,
    at: entry.submittedAt,
  };
}

function fromWire(raw: unknown): CloudAttemptEntry | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const attemptId = typeof r.id === "string" ? r.id : typeof r.attemptId === "string" ? r.attemptId : null;
  const paperId = typeof r.p === "string" ? r.p : typeof r.paperId === "string" ? r.paperId : null;
  if (!attemptId || !paperId) return null;
  return {
    attemptId,
    paperId,
    year: typeof r.y === "number" ? r.y : typeof r.year === "number" ? r.year : 0,
    title: typeof r.t === "string" ? r.t : typeof r.title === "string" ? r.title : paperId,
    marksObtained: typeof r.m === "number" ? r.m : typeof r.marksObtained === "number" ? r.marksObtained : 0,
    maxMarks: typeof r.mx === "number" ? r.mx : typeof r.maxMarks === "number" ? r.maxMarks : 100,
    accuracyPercentage:
      typeof r.a === "number" ? r.a : typeof r.accuracyPercentage === "number" ? r.accuracyPercentage : 0,
    gateScore: typeof r.gs === "number" ? r.gs : typeof r.gateScore === "number" ? r.gateScore : 0,
    submittedAt: typeof r.at === "number" ? r.at : typeof r.submittedAt === "number" ? r.submittedAt : 0,
  };
}

export function readCloudAttemptsForUser(
  userId = getActiveProgressUser()
): CloudAttemptEntry[] {
  if (!isBrowser() || userId === "guest") return EMPTY_CLOUD_ATTEMPTS;
  try {
    const key = getKey(userId);
    const raw = window.localStorage.getItem(key);
    if (key === cachedUserKey && raw === cachedRaw) {
      return cachedList;
    }
    cachedUserKey = key;
    cachedRaw = raw;
    if (!raw) {
      cachedList = EMPTY_CLOUD_ATTEMPTS;
      return cachedList;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      cachedList = EMPTY_CLOUD_ATTEMPTS;
      return cachedList;
    }
    cachedList = parsed
      .map(fromWire)
      .filter((x): x is CloudAttemptEntry => x !== null)
      .sort((a, b) => b.submittedAt - a.submittedAt)
      .slice(0, MAX_ATTEMPTS);
    return cachedList;
  } catch {
    return EMPTY_CLOUD_ATTEMPTS;
  }
}

function writeCloudAttempts(userId: string, entries: CloudAttemptEntry[]): void {
  if (!isBrowser() || userId === "guest") return;
  try {
    const dedup = new Map<string, CloudAttemptEntry>();
    for (const item of entries) {
      dedup.set(item.attemptId, item);
    }
    const sorted = Array.from(dedup.values())
      .sort((a, b) => b.submittedAt - a.submittedAt)
      .slice(0, MAX_ATTEMPTS);

    const key = getKey(userId);
    const raw = JSON.stringify(sorted.map(toWire));
    cachedUserKey = key;
    cachedRaw = raw;
    cachedList = sorted;
    window.localStorage.setItem(key, raw);
    window.dispatchEvent(new Event(CLOUD_ATTEMPTS_EVENT));
  } catch {
    // Ignore storage errors
  }
}

async function pushCloudAttemptsToSupabase(
  userId: string,
  entries: CloudAttemptEntry[]
): Promise<void> {
  if (!isBrowser() || userId === "guest") return;
  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  try {
    await supabase
      .from("profiles")
      .update({
        attempt_history: entries.slice(0, MAX_ATTEMPTS).map(toWire),
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);
  } catch {
    // Ignore silently if column migration hasn't run yet
  }
}

export function summaryToCloudAttempt(result: ExamResultSummary): CloudAttemptEntry {
  const pred = predictGatePerformance(result, "UR");
  return {
    attemptId: result.attemptId,
    paperId: result.paper.id,
    year: result.paper.year,
    title: result.paper.title,
    marksObtained: Number(result.marksObtained.toFixed(2)),
    maxMarks: result.maxMarks,
    accuracyPercentage: result.accuracyPercentage,
    gateScore: pred.gateScore,
    submittedAt: result.submittedAt,
  };
}

export function recordCloudAttemptFromResult(result: ExamResultSummary): void {
  const userId = getActiveProgressUser();
  if (!isBrowser() || userId === "guest" || result.paper.isSampleFixture) return;

  const entry = summaryToCloudAttempt(result);
  const current = readCloudAttemptsForUser(userId);
  const next = [entry, ...current.filter((x) => x.attemptId !== entry.attemptId)].slice(
    0,
    MAX_ATTEMPTS
  );
  writeCloudAttempts(userId, next);
  void pushCloudAttemptsToSupabase(userId, next);
}

export function removeCloudAttempt(attemptId: string): void {
  const userId = getActiveProgressUser();
  if (!isBrowser() || userId === "guest") return;
  const current = readCloudAttemptsForUser(userId);
  const next = current.filter((x) => x.attemptId !== attemptId);
  if (next.length !== current.length) {
    writeCloudAttempts(userId, next);
    void pushCloudAttemptsToSupabase(userId, next);
  }
}

function readLocalFullResultSummaries(): CloudAttemptEntry[] {
  if (!isBrowser()) return [];
  const items: CloudAttemptEntry[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith("gate_mt_result_")) {
        const raw = window.localStorage.getItem(k);
        if (!raw) continue;
        const parsed = JSON.parse(raw) as ExamResultSummary;
        if (parsed?.attemptId && parsed?.paper && !parsed.paper.isSampleFixture) {
          items.push(summaryToCloudAttempt(parsed));
        }
      }
    }
  } catch {
    // Ignore parse failures
  }
  return items;
}

export async function mergeCloudAttempts(
  userId: string,
  rawRemoteHistory: unknown
): Promise<void> {
  if (!isBrowser() || !userId || userId === "guest") return;

  const remoteList = Array.isArray(rawRemoteHistory)
    ? rawRemoteHistory.map(fromWire).filter((x): x is CloudAttemptEntry => x !== null)
    : [];
  const remoteIds = new Set(remoteList.map((r) => r.attemptId));

  const localCloud = readCloudAttemptsForUser(userId);
  const localFull = readLocalFullResultSummaries();
  const mergedMap = new Map<string, CloudAttemptEntry>();

  for (const item of [...remoteList, ...localCloud, ...localFull]) {
    mergedMap.set(item.attemptId, item);
  }

  const merged = Array.from(mergedMap.values())
    .sort((a, b) => b.submittedAt - a.submittedAt)
    .slice(0, MAX_ATTEMPTS);

  writeCloudAttempts(userId, merged);

  const hasNewForCloud = merged.some((item) => !remoteIds.has(item.attemptId));
  if (hasNewForCloud) {
    await pushCloudAttemptsToSupabase(userId, merged);
  }
}

function subscribeCloudAttempts(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(CLOUD_ATTEMPTS_EVENT, callback);
  window.addEventListener("gate-mt-progress-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CLOUD_ATTEMPTS_EVENT, callback);
    window.removeEventListener("gate-mt-progress-change", callback);
  };
}

export function useCloudAttemptHistory(): CloudAttemptEntry[] {
  return useSyncExternalStore(
    subscribeCloudAttempts,
    () => readCloudAttemptsForUser(getActiveProgressUser()),
    () => EMPTY_CLOUD_ATTEMPTS
  );
}
