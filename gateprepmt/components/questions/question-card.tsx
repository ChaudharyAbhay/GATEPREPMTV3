"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  HelpCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MathRenderer } from "@/components/questions/math-renderer";
import { QuestionImage } from "@/components/questions/question-image";
import { McqRenderer } from "@/components/questions/mcq-renderer";
import { MsqRenderer } from "@/components/questions/msq-renderer";
import { NatRenderer } from "@/components/questions/nat-renderer";
import { evaluateQuestionResponse, isResponseProvided } from "@/lib/marking";
import {
  clearQuestionProgress,
  recordQuestionProgress,
} from "@/lib/progress-store";
import { toggleBookmark } from "@/lib/bookmarks-store";
import { getSubjectStyle } from "@/lib/subject-theme";
import { resolveQuestionTextbookRef } from "@/lib/study/topic-mapper";
import { cn } from "@/lib/utils";
import type {
  NatAnswerRange,
  PaperMarkingScheme,
  Question,
  UserResponseValue,
} from "@/types/exam";
import type { QuestionProgressRecord } from "@/types/progress";

interface QuestionCardProps {
  question: Question;
  progressRecord?: QuestionProgressRecord;
  bookmarked?: boolean;
  onOpenCalculator?: () => void;
  fontSize?: "sm" | "base" | "lg";
  questionOrderLabel?: string;
  isActiveCard?: boolean;
  onActivate?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  canGoPrevious?: boolean;
  canGoNext?: boolean;
}

const DEFAULT_SCHEME: PaperMarkingScheme = {
  mcq1MarkNegative: 1 / 3,
  mcq2MarkNegative: 2 / 3,
  msqNegative: 0,
  msqPartialCredit: false,
  natNegative: 0,
};

function formatAnswerLabel(question: Question): string {
  if (question.answer === null || question.answer === undefined) {
    return "Official answer key not yet verified";
  }
  if (Array.isArray(question.answer)) {
    return question.answer.join(", ");
  }
  const r = question.answer as NatAnswerRange;
  return r.min === r.max ? String(r.min) : `${r.min} to ${r.max}`;
}

function formatNegativeLabel(question: Question): string {
  if (question.type === "MCQ") {
    return question.marks >= 2 ? "-0.67 neg" : "-0.33 neg";
  }
  return "0 neg";
}

export function QuestionCard({
  question,
  progressRecord,
  bookmarked = false,
  onOpenCalculator,
  fontSize = "base",
  questionOrderLabel,
  isActiveCard = false,
  onActivate,
  onPrevious,
  onNext,
  canGoPrevious = false,
  canGoNext = false,
}: QuestionCardProps) {
  const [response, setResponse] = useState<UserResponseValue | undefined>(
    undefined
  );
  const [revealed, setRevealed] = useState(false);
  const subjectStyle = getSubjectStyle(question.subject);

  const hasAnswerInput = isResponseProvided(question.type, response);
  const evaluation =
    revealed && hasAnswerInput
      ? evaluateQuestionResponse(question, response, DEFAULT_SCHEME)
      : null;
  const textbookRef = revealed
    ? resolveQuestionTextbookRef({
        subject: question.subject,
        topic: question.topic,
        text: question.content.text,
      })
    : null;

  const handleToggleReveal = () => {
    const nextRevealed = !revealed;
    setRevealed(nextRevealed);
    if (nextRevealed && hasAnswerInput) {
      const ev = evaluateQuestionResponse(question, response, DEFAULT_SCHEME);
      const outcome =
        ev.status === "correct"
          ? "correct"
          : ev.status === "incorrect"
            ? "incorrect"
            : "attempted";
      recordQuestionProgress(question, outcome, response);
    }
  };

  const handleToggleDone = () => {
    if (progressRecord) {
      clearQuestionProgress(question.id);
      toast("Removed question from completed progress");
    } else {
      recordQuestionProgress(question, "completed", response);
      toast.success(`${question.id} marked as done`);
    }
  };

  const handleToggleBookmark = () => {
    const saved = toggleBookmark(question.id);
    if (saved) {
      toast.success(`${question.id} bookmarked for revision`);
    } else {
      toast(`${question.id} removed from bookmarks`);
    }
  };

  const handleResetInputs = () => {
    setResponse(undefined);
    setRevealed(false);
  };

  return (
    <Card
      data-pyq-card={question.id}
      onMouseDown={onActivate}
      onFocusCapture={onActivate}
      className={cn(
        "transition-all",
        progressRecord && "border-l-4 border-l-primary/70",
        isActiveCard && "ring-1 ring-primary/45 border-primary/50"
      )}
    >
      <CardHeader className="border-b border-border bg-muted/30 px-5 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {questionOrderLabel && (
              <Badge variant="outline" className="font-mono text-[11px]">
                {questionOrderLabel}
              </Badge>
            )}
            <span className="font-mono text-xs font-semibold text-foreground">
              {question.id}
            </span>
            <Badge variant="outline">GATE {question.year}</Badge>
            <Badge variant="info">{question.type}</Badge>
            <Badge variant="success">
              +{question.marks} Mark{question.marks > 1 ? "s" : ""}
            </Badge>
            <Badge variant="outline" className="font-mono text-[11px] text-muted-foreground">
              {formatNegativeLabel(question)}
            </Badge>
            {progressRecord && (
              <Badge
                variant={
                  progressRecord.outcome === "incorrect"
                    ? "destructive"
                    : progressRecord.outcome === "attempted"
                      ? "info"
                      : "success"
                }
                className="gap-1"
              >
                <Check className="h-3 w-3" />
                {progressRecord.outcome === "correct"
                  ? "Solved"
                  : progressRecord.outcome === "incorrect"
                    ? "Attempted (Wrong)"
                    : progressRecord.outcome === "completed"
                      ? "Done"
                      : "Attempted"}
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <Badge className={cn("border", subjectStyle.badgeClass)}>
              {question.subject}
            </Badge>
            <Badge variant="outline" className="text-muted-foreground">
              {question.topic}
            </Badge>
            {onOpenCalculator && (
              <button
                type="button"
                onClick={onOpenCalculator}
                aria-label="Open GATE scientific calculator"
                title="Open GATE Scientific Calculator"
                className="inline-flex h-7 items-center gap-1 rounded-md border border-border/70 bg-background/70 px-2 text-[11px] font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent cursor-pointer"
              >
                <Calculator className="h-3.5 w-3.5 text-primary" />
                <span className="hidden sm:inline">Calc</span>
              </button>
            )}
            <button
              type="button"
              data-pyq-bookmark={question.id}
              onClick={handleToggleBookmark}
              aria-label={bookmarked ? "Remove bookmark" : "Bookmark question"}
              title={bookmarked ? "Bookmarked for revision" : "Bookmark for revision"}
              className={cn(
                "ml-1 inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors cursor-pointer",
                bookmarked
                  ? "border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-400"
                  : "border-transparent text-muted-foreground hover:border-border hover:bg-muted hover:text-foreground"
              )}
            >
              <Bookmark
                className={cn("h-3.5 w-3.5", bookmarked && "fill-current")}
              />
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        <div className="space-y-3">
          {(question.content.text || !question.content.images?.length) && (
            <MathRenderer
              text={
                question.content.text ||
                `Question text pending verification (PDF Page ${question.source?.page ?? "?"}).`
              }
              className={
                fontSize === "sm"
                  ? "text-sm leading-relaxed"
                  : fontSize === "lg"
                    ? "text-base sm:text-lg leading-relaxed"
                    : "text-sm sm:text-base leading-relaxed"
              }
            />
          )}

          {question.content.images && question.content.images.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {question.content.images.map((img, idx) => (
                <QuestionImage
                  key={`${question.id}-bank-img-${idx}`}
                  image={img}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          {question.type === "MCQ" && (
            <McqRenderer
              questionId={`bank-${question.id}`}
              options={question.options ?? []}
              selected={Array.isArray(response) ? response : []}
              onChange={(next) => setResponse(next)}
              correctAnswers={
                Array.isArray(question.answer) ? question.answer : null
              }
              showFeedback={revealed && question.answer !== null}
            />
          )}

          {question.type === "MSQ" && (
            <MsqRenderer
              questionId={`bank-${question.id}`}
              options={question.options ?? []}
              selected={Array.isArray(response) ? response : []}
              onChange={(next) => setResponse(next)}
              correctAnswers={
                Array.isArray(question.answer) ? question.answer : null
              }
              showFeedback={revealed && question.answer !== null}
            />
          )}

          {question.type === "NAT" && (
            <NatRenderer
              questionId={`bank-${question.id}`}
              value={typeof response === "string" ? response : ""}
              onChange={(next) => setResponse(next)}
            />
          )}
        </div>

        <Separator />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              data-pyq-reveal={question.id}
              variant={revealed ? "secondary" : "default"}
              onClick={handleToggleReveal}
            >
              {revealed ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Hide Answer
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  {hasAnswerInput ? "Check Answer" : "Reveal Answer"}
                </>
              )}
            </Button>

            <Button
              type="button"
              size="sm"
              data-pyq-done={question.id}
              variant={progressRecord ? "secondary" : "outline"}
              onClick={handleToggleDone}
            >
              <Check className="h-3.5 w-3.5" />
              {progressRecord ? "Marked Done" : "Mark Done"}
            </Button>

            {(hasAnswerInput || revealed) && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={handleResetInputs}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {evaluation && (
              <div className="flex items-center gap-1.5 text-xs font-medium">
                {evaluation.status === "correct" ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Correct
                  </span>
                ) : evaluation.status === "incorrect" ? (
                  <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400">
                    <XCircle className="h-4 w-4" />
                    Incorrect
                  </span>
                ) : evaluation.status === "unverified" ? (
                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                    <HelpCircle className="h-4 w-4" />
                    Key Unavailable
                  </span>
                ) : null}
              </div>
            )}

            {(onPrevious || onNext) && (
              <div className="flex items-center gap-1.5">
                {onPrevious && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={!canGoPrevious}
                    onClick={onPrevious}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </Button>
                )}
                {onNext && (
                  <Button
                    type="button"
                    size="sm"
                    variant="success"
                    disabled={!canGoNext}
                    onClick={onNext}
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {revealed && (
          <div className="rounded-lg border border-border bg-muted/40 p-3.5 space-y-2 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Official Answer:
              </span>
              <span className="font-mono text-sm font-semibold text-foreground">
                {formatAnswerLabel(question)}
              </span>
            </div>

            {question.explanation ? (
              <Accordion type="single" collapsible defaultValue="explanation">
                <AccordionItem value="explanation" className="border-b-0">
                  <AccordionTrigger className="py-1.5 text-xs text-muted-foreground">
                    View Explanation
                  </AccordionTrigger>
                  <AccordionContent className="pb-1 pt-2">
                    <MathRenderer text={question.explanation} className="text-sm" />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ) : (
              <p className="text-xs text-muted-foreground">
                Explanation unavailable — only verified explanations are displayed.
              </p>
            )}

            {textbookRef && (
              <div className="pt-1">
                <Link
                  href={textbookRef.href}
                  className={cn(
                    "inline-flex flex-wrap items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors",
                    evaluation?.status === "incorrect"
                      ? "border-amber-500/45 bg-amber-500/10 text-amber-700 hover:bg-amber-500/15 dark:text-amber-300"
                      : "border-border bg-background/70 text-foreground hover:border-primary/45 hover:text-primary"
                  )}
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Revise in Textbook: Vol {textbookRef.volumeNumber} · Ch{" "}
                    {textbookRef.chapterNumber} ({textbookRef.chapterTitle})
                  </span>
                  <ArrowRight className="h-3 w-3 shrink-0" />
                </Link>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
