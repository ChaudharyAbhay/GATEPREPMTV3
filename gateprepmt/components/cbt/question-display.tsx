"use client";

import React from "react";
import { AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MathRenderer } from "@/components/questions/math-renderer";
import { QuestionImage } from "@/components/questions/question-image";
import { McqRenderer } from "@/components/questions/mcq-renderer";
import { MsqRenderer } from "@/components/questions/msq-renderer";
import { NatRenderer } from "@/components/questions/nat-renderer";
import type {
  ExamQuestionPayload,
  PaperMarkingScheme,
  UserResponseValue,
} from "@/types/exam";
import type { ExamFontSize } from "@/components/cbt/exam-header";

interface QuestionDisplayProps {
  question: ExamQuestionPayload;
  markingScheme: PaperMarkingScheme;
  response: UserResponseValue | undefined;
  fontSize?: ExamFontSize;
  disabled?: boolean;
  eliminatedIds?: string[];
  onToggleEliminate?: (optionId: string) => void;
  onChangeResponse: (value: UserResponseValue) => void;
}

export function QuestionDisplay({
  question,
  markingScheme,
  response,
  fontSize = "base",
  disabled = false,
  eliminatedIds,
  onToggleEliminate,
  onChangeResponse,
}: QuestionDisplayProps) {
  const negMarks =
    typeof question.negativeMarks === "number"
      ? question.negativeMarks
      : question.type === "MCQ"
        ? question.marks >= 2
          ? markingScheme.mcq2MarkNegative
          : markingScheme.mcq1MarkNegative
        : question.type === "MSQ"
          ? markingScheme.msqNegative
          : markingScheme.natNegative;

  return (
    <div className="flex flex-col space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-muted/40 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm font-semibold text-foreground">
            Question No. {question.number}
          </span>
          <Badge variant="info">{question.type}</Badge>
          {question.section && (
            <Badge variant="outline">
              {question.section === "GA" ? "General Aptitude" : "Metallurgical Engg."}
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="success">+{question.marks} Mark{question.marks > 1 ? "s" : ""}</Badge>
          <Badge variant="outline">
            Negative: {negMarks > 0 ? `-${Number(negMarks.toFixed(2))}` : "0"}
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        {question.content.text ? (
          <MathRenderer
            text={question.content.text}
            className={
              fontSize === "sm"
                ? "text-sm leading-relaxed"
                : fontSize === "lg"
                  ? "text-lg leading-relaxed"
                  : "text-base leading-relaxed"
            }
          />
        ) : !question.content.images || question.content.images.length === 0 ? (
          <div className="flex items-start gap-2 rounded-md border border-dashed border-amber-300 bg-amber-50/70 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Question text was not extracted cleanly from the source PDF. Please inspect the attached figure or original PDF (Page{" "}
              {question.source?.page ?? "?"}).
            </span>
          </div>
        ) : null}

        {question.content.images && question.content.images.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-1">
            {question.content.images.map((img, idx) => (
              <QuestionImage key={`${question.id}-img-${idx}`} image={img} />
            ))}
          </div>
        )}
      </div>

      <Separator />

      <div>
        {question.type === "MCQ" && (
          <McqRenderer
            questionId={question.id}
            options={question.options ?? []}
            selected={Array.isArray(response) ? response : []}
            onChange={onChangeResponse}
            disabled={disabled}
            eliminatedIds={eliminatedIds}
            onToggleEliminate={onToggleEliminate}
          />
        )}

        {question.type === "MSQ" && (
          <MsqRenderer
            questionId={question.id}
            options={question.options ?? []}
            selected={Array.isArray(response) ? response : []}
            onChange={onChangeResponse}
            disabled={disabled}
            eliminatedIds={eliminatedIds}
            onToggleEliminate={onToggleEliminate}
          />
        )}

        {question.type === "NAT" && (
          <NatRenderer
            questionId={question.id}
            value={typeof response === "string" ? response : ""}
            onChange={onChangeResponse}
            disabled={disabled}
          />
        )}
      </div>
    </div>
  );
}
