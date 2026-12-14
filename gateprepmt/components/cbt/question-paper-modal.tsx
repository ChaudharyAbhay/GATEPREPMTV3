"use client";

import React from "react";
import { FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MathRenderer } from "@/components/questions/math-renderer";
import type { ExamQuestionPayload, QuestionStatus } from "@/types/exam";

interface QuestionPaperModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  year: number;
  questions: ExamQuestionPayload[];
  statuses: Record<string, QuestionStatus>;
  onSelectQuestion: (index: number) => void;
}

export function QuestionPaperModal({
  open,
  onOpenChange,
  year,
  questions,
  statuses,
  onSelectQuestion,
}: QuestionPaperModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[85vh] max-w-4xl flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-4 w-4 text-primary" />
            GATE MT {year} — Complete Question Paper Overview
          </DialogTitle>
          <DialogDescription>
            Click any question below to jump directly to it in the CBT interface.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 space-y-3 overflow-y-auto pr-1">
          {questions.map((q, idx) => {
            const st = statuses[q.id] ?? "not_visited";
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  onSelectQuestion(idx);
                  onOpenChange(false);
                }}
                className="w-full rounded-lg border border-border bg-background p-4 text-left transition-colors hover:border-primary/60 hover:bg-accent/20 cursor-pointer"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-foreground">
                      Q.{q.number}
                    </span>
                    <Badge variant="info">{q.type}</Badge>
                    <Badge variant="outline">
                      +{q.marks} Mark{q.marks > 1 ? "s" : ""}
                    </Badge>
                  </div>
                  <Badge
                    variant={
                      st === "answered" || st === "answered_and_marked"
                        ? "success"
                        : st === "marked_for_review"
                          ? "purple"
                          : st === "not_answered"
                            ? "destructive"
                            : "secondary"
                    }
                    className="capitalize"
                  >
                    {st.replace(/_/g, " ")}
                  </Badge>
                </div>

                {q.content.text ? (
                  <MathRenderer
                    text={q.content.text}
                    className="text-xs sm:text-sm text-muted-foreground line-clamp-4"
                  />
                ) : (
                  <p className="text-xs italic text-muted-foreground">
                    [Visual question / diagram attached on Question {q.number}]
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
