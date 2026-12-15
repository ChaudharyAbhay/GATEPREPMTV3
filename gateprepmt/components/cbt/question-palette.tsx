"use client";

import React from "react";
import { QuestionStatusLegend } from "@/components/cbt/question-status-legend";
import { Separator } from "@/components/ui/separator";
import type { ExamQuestionPayload, QuestionStatus } from "@/types/exam";
import { cn } from "@/lib/utils";

interface QuestionPaletteProps {
  questions: ExamQuestionPayload[];
  currentIndex: number;
  statuses: Record<string, QuestionStatus>;
  onSelectQuestion: (index: number) => void;
}

function getStatusClasses(status: QuestionStatus, isCurrent: boolean): string {
  const baseRing = isCurrent ? "ring-2 ring-primary ring-offset-2 ring-offset-card" : "";

  switch (status) {
    case "answered":
      return cn(
        "bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700",
        baseRing
      );
    case "not_answered":
      return cn(
        "bg-red-600 text-white border-red-700 hover:bg-red-700",
        baseRing
      );
    case "marked_for_review":
      return cn(
        "bg-violet-600 text-white border-violet-700 hover:bg-violet-700",
        baseRing
      );
    case "answered_and_marked":
      return cn(
        "bg-violet-600 text-white border-violet-700 hover:bg-violet-700",
        baseRing
      );
    case "not_visited":
    default:
      return cn(
        "bg-slate-200 text-slate-800 border-slate-300 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700",
        baseRing
      );
  }
}

export function QuestionPalette({
  questions,
  currentIndex,
  statuses,
  onSelectQuestion,
}: QuestionPaletteProps) {
  const counts = {
    answered: 0,
    not_answered: 0,
    marked_for_review: 0,
    answered_and_marked: 0,
    not_visited: 0,
  };

  for (const q of questions) {
    const st = statuses[q.id] ?? "not_visited";
    counts[st] += 1;
  }

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="shrink-0">
        <h2 className="text-sm font-semibold text-foreground">
          Question Palette
        </h2>
        <p className="text-xs text-muted-foreground">
          Click any question number to jump directly.
        </p>
      </div>

      <div className="shrink-0">
        <QuestionStatusLegend compact />
      </div>

      <Separator className="shrink-0" />

      <div className="grid flex-1 min-h-0 grid-cols-5 content-start gap-2 overflow-y-auto pr-1">
        {questions.map((q, idx) => {
          const st = statuses[q.id] ?? "not_visited";
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(idx)}
              className={cn(
                "relative flex h-9 w-full items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors cursor-pointer",
                getStatusClasses(st, isCurrent)
              )}
              aria-label={`Question ${q.number}, status: ${st.replace(/_/g, " ")}`}
              aria-current={isCurrent ? "step" : undefined}
            >
              {q.number}
              {st === "answered_and_marked" && (
                <span
                  className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-white bg-emerald-400"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <Separator className="shrink-0" />

      <div className="grid shrink-0 grid-cols-2 gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span>
          Answered:{" "}
          <strong className="font-mono text-foreground">
            {counts.answered + counts.answered_and_marked}
          </strong>
        </span>
        <span>
          Unanswered:{" "}
          <strong className="font-mono text-foreground">
            {counts.not_answered}
          </strong>
        </span>
        <span>
          Marked:{" "}
          <strong className="font-mono text-foreground">
            {counts.marked_for_review + counts.answered_and_marked}
          </strong>
        </span>
        <span>
          Not Visited:{" "}
          <strong className="font-mono text-foreground">
            {counts.not_visited}
          </strong>
        </span>
      </div>
    </div>
  );
}
