"use client";

import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { MathRenderer } from "@/components/questions/math-renderer";
import type { QuestionOption } from "@/types/exam";
import { cn } from "@/lib/utils";

interface MsqRendererProps {
  questionId: string;
  options: QuestionOption[];
  selected: string[];
  onChange: (next: string[]) => void;
  disabled?: boolean;
  correctAnswers?: string[] | null;
  showFeedback?: boolean;
}

export function MsqRenderer({
  questionId,
  options,
  selected,
  onChange,
  disabled = false,
  correctAnswers = null,
  showFeedback = false,
}: MsqRendererProps) {
  if (options.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-amber-300 bg-amber-50/70 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        Options for this question are embedded in the attached figure or pending verification.
      </div>
    );
  }

  const toggleOption = (optId: string, checked: boolean) => {
    if (disabled) return;
    if (checked) {
      const next = Array.from(new Set([...selected, optId])).sort();
      onChange(next);
    } else {
      onChange(selected.filter((id) => id !== optId));
    }
  };

  return (
    <div className="space-y-2.5" role="group" aria-label={`Options for ${questionId}`}>
      <p className="text-xs text-muted-foreground">
        Select one or more correct options.
      </p>
      {options.map((opt) => {
        const isSelected = selected.includes(opt.id);
        const isCorrect = Boolean(
          showFeedback && correctAnswers && correctAnswers.includes(opt.id)
        );
        const isWrongSelected = Boolean(
          showFeedback &&
            correctAnswers &&
            isSelected &&
            !correctAnswers.includes(opt.id)
        );

        return (
          <label
            key={opt.id}
            htmlFor={`${questionId}-msq-${opt.id}`}
            className={cn(
              "flex items-start gap-3 rounded-lg border p-3.5 text-sm transition-colors",
              !disabled && "cursor-pointer hover:bg-accent/50",
              isSelected &&
                !showFeedback &&
                "border-primary bg-primary/5 ring-1 ring-primary/30",
              isCorrect &&
                "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30",
              isWrongSelected &&
                "border-red-500 bg-red-50/70 dark:bg-red-950/30"
            )}
          >
            <Checkbox
              id={`${questionId}-msq-${opt.id}`}
              checked={isSelected}
              disabled={disabled}
              onCheckedChange={(val) => toggleOption(opt.id, Boolean(val))}
              className="mt-0.5 shrink-0"
            />
            <div className="flex min-w-0 flex-1 items-start gap-2.5">
              <span className="font-mono text-xs font-semibold text-muted-foreground pt-0.5 shrink-0">
                ({opt.id})
              </span>
              <div className="min-w-0 flex-1">
                <MathRenderer text={opt.text} className="text-sm" />
                {opt.image && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={opt.image}
                    alt={`Option ${opt.id}`}
                    className="mt-2 max-h-40 rounded border border-border bg-white object-contain p-1"
                  />
                )}
              </div>
            </div>
          </label>
        );
      })}
    </div>
  );
}
