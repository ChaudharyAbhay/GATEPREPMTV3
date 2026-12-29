"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getActiveProgressUser } from "@/lib/progress-store";
import type { ExamAttemptState, UserResponseValue } from "@/types/exam";

let examTableSupported = true;

function compactAnswers(
  answers: Record<string, UserResponseValue>
): Record<string, UserResponseValue> {
  const out: Record<string, UserResponseValue> = {};
  for (const [qId, val] of Object.entries(answers)) {
    if (Array.isArray(val)) {
      if (val.length > 0) out[qId] = val;
    } else if (typeof val === "string" && val.trim() !== "") {
      out[qId] = val;
    }
  }
  return out;
}

export async function pushSubmittedExamAnswers(
  attempt: ExamAttemptState
): Promise<void> {
  if (typeof window === "undefined" || !examTableSupported || !attempt.submitted) {
    return;
  }
  const userId = getActiveProgressUser();
  if (!userId || userId === "guest") return;
  if (attempt.paperId.includes("sample")) return;

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  try {
    const { error } = await supabase.from("exam_attempts").upsert({
      user_id: userId,
      attempt_id: attempt.attemptId,
      paper_id: attempt.paperId,
      year: attempt.year,
      answers: compactAnswers(attempt.answers),
      submitted_at: Date.now(),
    });
    if (error && error.message?.toLowerCase().includes("exam_attempts")) {
      examTableSupported = false;
    }
  } catch {
    // Fail silently if table is unavailable or offline
  }
}

export async function fetchCloudExamAttempt(
  attemptId: string
): Promise<ExamAttemptState | null> {
  if (typeof window === "undefined" || !examTableSupported || !attemptId) {
    return null;
  }
  const userId = getActiveProgressUser();
  if (!userId || userId === "guest") return null;

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("exam_attempts")
      .select("attempt_id, paper_id, year, answers, submitted_at")
      .eq("user_id", userId)
      .eq("attempt_id", attemptId)
      .maybeSingle();

    if (error) {
      if (error.message?.toLowerCase().includes("exam_attempts")) {
        examTableSupported = false;
      }
      return null;
    }
    if (!data) return null;

    const submittedAt =
      typeof data.submitted_at === "number" ? data.submitted_at : Date.now();
    const answers =
      data.answers && typeof data.answers === "object"
        ? (data.answers as Record<string, UserResponseValue>)
        : {};

    return {
      attemptId: String(data.attempt_id),
      paperId: String(data.paper_id),
      year: Number(data.year),
      startedAt: submittedAt,
      endAt: submittedAt,
      durationMinutes: 180,
      currentQuestionIndex: 0,
      answers,
      statuses: {},
      markedForReview: {},
      visited: {},
      submitted: true,
      submittedAt,
      timeSpentSeconds: {},
    };
  } catch {
    return null;
  }
}

export async function deleteCloudExamAttempt(attemptId: string): Promise<void> {
  if (typeof window === "undefined" || !examTableSupported || !attemptId) {
    return;
  }
  const userId = getActiveProgressUser();
  if (!userId || userId === "guest") return;

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  try {
    await supabase
      .from("exam_attempts")
      .delete()
      .eq("user_id", userId)
      .eq("attempt_id", attemptId);
  } catch {
    // Ignore delete failures
  }
}
