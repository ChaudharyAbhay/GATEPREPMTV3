"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  MinusCircle,
  HelpCircle,
  Clock,
  ArrowUpDown,
} from "lucide-react";
import { formatDurationCompact } from "@/components/results/result-analytics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MathRenderer } from "@/components/questions/math-renderer";
import { QuestionImage } from "@/components/questions/question-image";
import { McqRenderer } from "@/components/questions/mcq-renderer";
import { MsqRenderer } from "@/components/questions/msq-renderer";
import { resolveQuestionTextbookRef } from "@/lib/study/topic-mapper";
import { cn, formatMarks } from "@/lib/utils";
import type {
  NatAnswerRange,
  QuestionEvaluation,
  UserResponseValue,
} from "@/types/exam";

interface AnswerReviewProps {
  evaluations: QuestionEvaluation[];
}

type ReviewFilter = "all" | "correct" | "incorrect" | "unanswered" | "unverified";

function formatUserResponse(
  ev: QuestionEvaluation,
  val: UserResponseValue | undefined
): string {
  if (val === undefined || val === null) return "Not Answered";
  if (ev.question.type === "NAT") {
    return typeof val === "string" && val.trim() ? val.trim() : "Not Answered";
  }
  return Array.isArray(val) && val.length > 0
    ? val.join(", ")
    : "Not Answered";
}

function formatOfficialAnswer(ev: QuestionEvaluation): string {
  const ans = ev.question.answer;
  if (ans === null || ans === undefined) {
    return "Unavailable (Answer key not yet verified)";
  }
  if (Array.isArray(ans)) {
    return ans.join(", ");
  }
  const range = ans as NatAnswerRange;
  if (Array.isArray(range.acceptedRanges) && range.acceptedRanges.length > 0) {
    return range.acceptedRanges
      .map((r) => (r.min === r.max ? String(r.min) : `${r.min} to ${r.max}`))
      .join(" OR ");
  }
  if (range.min === range.max) {
    return String(range.min);
  }
  return `${range.min} to ${range.max}`;
}

export function AnswerReview({ evaluations }: AnswerReviewProps) {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [sortSlowest, setSortSlowest] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const hasTimedQuestions = useMemo(
    () => evaluations.some((e) => typeof e.timeSpentSeconds === "number"),
    [evaluations]
  );

  const filtered = useMemo(() => {
    const base =
      filter === "all"
        ? evaluations
        : filter === "correct"
          ? evaluations.filter(
              (e) => e.status === "correct" || e.status === "partial"
            )
          : evaluations.filter((e) => e.status === filter);

    if (!sortSlowest || !hasTimedQuestions) return base;
    return [...base].sort(
      (a, b) => (b.timeSpentSeconds ?? 0) - (a.timeSpentSeconds ?? 0)
    );
  }, [evaluations, filter, sortSlowest, hasTimedQuestions]);

  const safeIdx = Math.min(selectedIdx, Math.max(0, filtered.length - 1));
  const current = filtered[safeIdx];
  const currentTextbookRef = current
    ? resolveQuestionTextbookRef({
        subject: current.question.subject,
        topic: current.question.topic,
        text: current.question.content.text,
      })
    : null;

  const statusBadge = (status: QuestionEvaluation["status"]) => {
    switch (status) {
      case "correct":
        return (
          <Badge variant="success" className="gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Correct
          </Badge>
        );
      case "partial":
        return (
          <Badge variant="warning" className="gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Partial Credit
          </Badge>
        );
      case "incorrect":
        return (
          <Badge variant="destructive" className="gap-1">
            <XCircle className="h-3 w-3" />
            Incorrect
          </Badge>
        );
      case "unverified":
        return (
          <Badge variant="warning" className="gap-1">
            <HelpCircle className="h-3 w-3" />
            Key Unavailable
          </Badge>
        );
      case "unanswered":
      default:
        return (
          <Badge variant="secondary" className="gap-1">
            <MinusCircle className="h-3 w-3" />
            Unanswered
          </Badge>
        );
    }
  };

  return (
    <Card>
      <CardHeader className="border-b border-border pb-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-lg">Detailed Answer Review</CardTitle>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", "All"],
                ["correct", "Correct"],
                ["incorrect", "Incorrect"],
                ["unanswered", "Unanswered"],
                ["unverified", "Unverified Key"],
              ] as const
            ).map(([key, label]) => (
              <Button
                key={key}
                type="button"
                size="sm"
                variant={filter === key ? "default" : "outline"}
                onClick={() => {
                  setFilter(key);
                  setSelectedIdx(0);
                }}
              >
                {label}
              </Button>
            ))}
            {hasTimedQuestions && (
              <Button
                type="button"
                size="sm"
                variant={sortSlowest ? "secondary" : "outline"}
                onClick={() => {
                  setSortSlowest((prev) => !prev);
                  setSelectedIdx(0);
                }}
              >
                <ArrowUpDown className="h-3.5 w-3.5" />
                {sortSlowest ? "Slowest First" : "Sort by Time"}
              </Button>
            )}
          </div>
        </div>

        {filtered.length > 0 && (
          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pt-1">
            {filtered.map((ev, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={ev.question.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "h-8 min-w-8 rounded border px-2 font-mono text-xs font-semibold transition-colors cursor-pointer",
                    ev.status === "correct" &&
                      "border-emerald-600 bg-emerald-600 text-white",
                    ev.status === "incorrect" &&
                      "border-red-600 bg-red-600 text-white",
                    ev.status === "partial" &&
                      "border-amber-500 bg-amber-500 text-white",
                    ev.status === "unverified" &&
                      "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200",
                    ev.status === "unanswered" &&
                      "border-border bg-muted text-muted-foreground",
                    isSelected &&
                      "ring-2 ring-primary ring-offset-2 ring-offset-card"
                  )}
                >
                  {ev.question.number}
                </button>
              );
            })}
          </div>
        )}
      </CardHeader>

      <CardContent className="pt-6">
        {!current ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No questions match this filter.
          </p>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-semibold">
                  Question {current.question.number}
                </span>
                <Badge variant="outline">{current.question.type}</Badge>
                <Badge variant="outline">{current.question.subject}</Badge>
                {statusBadge(current.status)}
                {typeof current.timeSpentSeconds === "number" && (
                  <Badge variant="secondary" className="gap-1 font-mono">
                    <Clock className="h-3 w-3" />
                    {formatDurationCompact(current.timeSpentSeconds)}
                  </Badge>
                )}
              </div>

              <div className="font-mono text-sm font-semibold">
                Marks Awarded:{" "}
                <span
                  className={cn(
                    current.marksAwarded > 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : current.marksAwarded < 0
                        ? "text-red-600 dark:text-red-400"
                        : "text-muted-foreground"
                  )}
                >
                  {current.marksAwarded > 0
                    ? `+${formatMarks(current.marksAwarded)}`
                    : formatMarks(current.marksAwarded)}
                </span>{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  / {current.maxMarks}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <MathRenderer
                text={current.question.content.text || "Question text unavailable."}
                className="text-base"
              />
              {current.question.content.images &&
                current.question.content.images.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {current.question.content.images.map((img, i) => (
                      <QuestionImage key={`${current.question.id}-rev-${i}`} image={img} />
                    ))}
                  </div>
                )}
            </div>

            {current.question.type === "MCQ" && (
              <McqRenderer
                questionId={`review-${current.question.id}`}
                options={current.question.options ?? []}
                selected={
                  Array.isArray(current.userAnswer) ? current.userAnswer : []
                }
                onChange={() => {}}
                disabled
                correctAnswers={
                  Array.isArray(current.question.answer)
                    ? current.question.answer
                    : null
                }
                showFeedback={current.question.answer !== null}
              />
            )}

            {current.question.type === "MSQ" && (
              <MsqRenderer
                questionId={`review-${current.question.id}`}
                options={current.question.options ?? []}
                selected={
                  Array.isArray(current.userAnswer) ? current.userAnswer : []
                }
                onChange={() => {}}
                disabled
                correctAnswers={
                  Array.isArray(current.question.answer)
                    ? current.question.answer
                    : null
                }
                showFeedback={current.question.answer !== null}
              />
            )}

            <div className="grid gap-3 rounded-lg border border-border bg-muted/40 p-4 sm:grid-cols-2 text-sm">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Your Response
                </p>
                <p className="mt-1 font-mono font-semibold text-foreground">
                  {formatUserResponse(current, current.userAnswer)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Official Answer
                </p>
                <p className="mt-1 font-mono font-semibold text-foreground">
                  {formatOfficialAnswer(current)}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-border p-4 text-sm space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Explanation
              </p>
              {current.question.explanation ? (
                <MathRenderer
                  text={current.question.explanation}
                  className="text-sm"
                />
              ) : (
                <p className="text-xs text-muted-foreground">
                  Verified explanation is currently unavailable for this question.
                </p>
              )}

              {currentTextbookRef && (
                <div className="pt-1">
                  <Link
                    href={currentTextbookRef.href}
                    className={cn(
                      "inline-flex flex-wrap items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors",
                      current.status === "incorrect" || current.status === "unanswered"
                        ? "border-amber-500/45 bg-amber-500/10 text-amber-700 hover:bg-amber-500/15 dark:text-amber-300"
                        : "border-border bg-muted/35 text-foreground hover:border-primary/45 hover:text-primary"
                    )}
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      Revise Concept: Vol {currentTextbookRef.volumeNumber} · Ch{" "}
                      {currentTextbookRef.chapterNumber} ({currentTextbookRef.chapterTitle})
                    </span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </Link>
                </div>
              )}
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safeIdx <= 0}
                onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous Question
              </Button>
              <span className="font-mono text-xs text-muted-foreground">
                {safeIdx + 1} / {filtered.length}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safeIdx >= filtered.length - 1}
                onClick={() =>
                  setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1))
                }
              >
                Next Question
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
