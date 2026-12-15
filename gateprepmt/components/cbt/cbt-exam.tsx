"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ExamHeader, type ExamFontSize } from "@/components/cbt/exam-header";
import { QuestionDisplay } from "@/components/cbt/question-display";
import { QuestionPalette } from "@/components/cbt/question-palette";
import { ExamControls } from "@/components/cbt/exam-controls";
import { SubmitDialog } from "@/components/cbt/submit-dialog";
import { ScientificCalculator } from "@/components/cbt/scientific-calculator";
import { QuestionPaperModal } from "@/components/cbt/question-paper-modal";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  createFreshAttempt,
  loadActiveAttemptByPaperId,
  saveActiveAttempt,
  saveEvaluatedResult,
} from "@/lib/exam-storage";
import { isResponseProvided } from "@/lib/marking";
import { evaluatePaperClientSide } from "@/lib/client-evaluate";
import { useIsClient } from "@/lib/use-is-client";
import type {
  ExamAttemptState,
  ExamPaperPayload,
  ExamResultSummary,
  QuestionStatus,
  UserResponseValue,
} from "@/types/exam";

interface CBTExamProps {
  paper: ExamPaperPayload;
}

function resolveQuestionStatus(
  qType: ExamPaperPayload["questions"][number]["type"],
  response: UserResponseValue | undefined,
  marked: boolean,
  visited: boolean
): QuestionStatus {
  const hasAnswer = isResponseProvided(qType, response);
  if (marked && hasAnswer) return "answered_and_marked";
  if (marked) return "marked_for_review";
  if (hasAnswer) return "answered";
  return visited ? "not_answered" : "not_visited";
}

function initClientAttempt(paper: ExamPaperPayload): ExamAttemptState {
  const existing = loadActiveAttemptByPaperId(paper.id, paper.year);
  if (existing && existing.paperId === paper.id) {
    const patchedStatuses = { ...existing.statuses };
    const patchedVisited = { ...existing.visited };
    for (const q of paper.questions) {
      if (!patchedStatuses[q.id]) {
        patchedStatuses[q.id] = "not_visited";
      }
    }
    const restored: ExamAttemptState = {
      ...existing,
      statuses: patchedStatuses,
      visited: patchedVisited,
    };
    return restored;
  }

  return createFreshAttempt(
    paper.id,
    paper.year,
    paper.durationMinutes,
    paper.questions
  );
}

export function CBTExam({ paper }: CBTExamProps) {
  const isClient = useIsClient();

  if (!isClient) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-sm text-muted-foreground">
        Initializing CBT Examination Environment...
      </div>
    );
  }

  return <CBTExamSession paper={paper} />;
}

function addQuestionSeconds(
  prevMap: Record<string, number> | undefined,
  questionId: string | undefined,
  deltaSec: number
): Record<string, number> {
  const base = prevMap ?? {};
  if (!questionId || deltaSec <= 0) return base;
  return {
    ...base,
    [questionId]: (base[questionId] ?? 0) + deltaSec,
  };
}

function CBTExamSession({ paper }: CBTExamProps) {
  const router = useRouter();
  const [attempt, setAttempt] = useState<ExamAttemptState>(() =>
    initClientAttempt(paper)
  );
  const [submitOpen, setSubmitOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [paperModalOpen, setPaperModalOpen] = useState(false);
  const [fontSize, setFontSize] = useState<ExamFontSize>("base");
  const submittingRef = useRef(false);
  const lastTickAtRef = useRef<number>(0);
  const remainderMsRef = useRef<number>(0);
  const isHiddenRef = useRef<boolean>(false);

  const consumeElapsedSeconds = useCallback((pausedNext?: boolean) => {
    const now = Date.now();
    let wholeSec = 0;
    if (!isHiddenRef.current && lastTickAtRef.current > 0) {
      const deltaMs =
        Math.max(0, now - lastTickAtRef.current) + remainderMsRef.current;
      wholeSec = Math.floor(deltaMs / 1000);
      remainderMsRef.current = deltaMs % 1000;
    }
    lastTickAtRef.current = now;
    if (pausedNext !== undefined) {
      isHiddenRef.current = pausedNext;
    }
    return wholeSec;
  }, []);

  const finalizeAndRedirect = useCallback(
    async (current: ExamAttemptState, reason: "manual" | "auto_timeout") => {
      if (submittingRef.current) return;
      submittingRef.current = true;
      setSubmitting(true);

      const deltaSec = consumeElapsedSeconds(true);
      const activeQuestion = paper.questions[current.currentQuestionIndex];
      const locked: ExamAttemptState = {
        ...current,
        timeSpentSeconds: addQuestionSeconds(
          current.timeSpentSeconds,
          activeQuestion?.id,
          deltaSec
        ),
        submitted: true,
        submittedAt: Date.now(),
        submissionReason: reason,
      };
      setAttempt(locked);
      saveActiveAttempt(locked);

      try {
        const localSummary = await evaluatePaperClientSide(paper, locked);
        if (localSummary) {
          saveEvaluatedResult(localSummary);
        } else {
          const res = await fetch("/api/evaluate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ attempt: locked }),
          });
          if (res.ok) {
            const summary = (await res.json()) as ExamResultSummary;
            saveEvaluatedResult(summary);
          }
        }
      } catch {
        // Results page will re-evaluate from localStorage if needed
      }

      router.replace(`/results/${locked.attemptId}`);
    },
    [consumeElapsedSeconds, paper, router]
  );

  useEffect(() => {
    saveActiveAttempt(attempt);
  }, [attempt]);

  useEffect(() => {
    if (!attempt.submitted && attempt.endAt <= Date.now()) {
      const timer = window.setTimeout(() => {
        void finalizeAndRedirect(attempt, "auto_timeout");
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, [attempt, finalizeAndRedirect]);

  useEffect(() => {
    if (attempt.submitted) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!submittingRef.current) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [attempt.submitted]);

  const updateAttempt = useCallback(
    (updater: (prev: ExamAttemptState) => ExamAttemptState) => {
      setAttempt((prev) => {
        if (prev.submitted) return prev;
        return updater(prev);
      });
    },
    []
  );

  useEffect(() => {
    if (attempt.submitted || submitting) return;

    if (lastTickAtRef.current === 0) {
      lastTickAtRef.current = Date.now();
    }

    const flushActiveQuestion = (pausedNext?: boolean) => {
      const deltaSec = consumeElapsedSeconds(pausedNext);
      if (deltaSec <= 0) return;
      updateAttempt((prev) => {
        const activeQ = paper.questions[prev.currentQuestionIndex];
        return {
          ...prev,
          timeSpentSeconds: addQuestionSeconds(
            prev.timeSpentSeconds,
            activeQ?.id,
            deltaSec
          ),
        };
      });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        flushActiveQuestion(true);
      } else {
        isHiddenRef.current = false;
        lastTickAtRef.current = Date.now();
      }
    };

    const checkpointId = window.setInterval(() => {
      if (!document.hidden) {
        flushActiveQuestion();
      }
    }, 10000);

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.clearInterval(checkpointId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [attempt.submitted, submitting, consumeElapsedSeconds, paper.questions, updateAttempt]);

  const navigateToIndex = useCallback(
    (targetIndex: number) => {
      const deltaSec = consumeElapsedSeconds();
      updateAttempt((prev) => {
        if (targetIndex < 0 || targetIndex >= paper.questions.length) {
          return prev;
        }
        const leavingQ = paper.questions[prev.currentQuestionIndex];
        const targetQ = paper.questions[targetIndex];
        const nextVisited = { ...prev.visited, [targetQ.id]: true };
        const nextStatus = resolveQuestionStatus(
          targetQ.type,
          prev.answers[targetQ.id],
          Boolean(prev.markedForReview[targetQ.id]),
          true
        );

        return {
          ...prev,
          currentQuestionIndex: targetIndex,
          visited: nextVisited,
          statuses: { ...prev.statuses, [targetQ.id]: nextStatus },
          timeSpentSeconds: addQuestionSeconds(
            prev.timeSpentSeconds,
            leavingQ?.id,
            deltaSec
          ),
        };
      });
      setMobilePaletteOpen(false);
    },
    [consumeElapsedSeconds, paper.questions, updateAttempt]
  );

  const currentQuestion =
    paper.questions[attempt.currentQuestionIndex] ?? paper.questions[0];

  const handleResponseChange = useCallback(
    (value: UserResponseValue) => {
      if (!currentQuestion) return;
      updateAttempt((prev) => {
        const nextAnswers = { ...prev.answers, [currentQuestion.id]: value };
        const nextStatus = resolveQuestionStatus(
          currentQuestion.type,
          value,
          Boolean(prev.markedForReview[currentQuestion.id]),
          true
        );
        return {
          ...prev,
          answers: nextAnswers,
          visited: { ...prev.visited, [currentQuestion.id]: true },
          statuses: { ...prev.statuses, [currentQuestion.id]: nextStatus },
        };
      });
    },
    [currentQuestion, updateAttempt]
  );

  const handleSaveAndNext = useCallback(() => {
    if (!currentQuestion) return;
    const deltaSec = consumeElapsedSeconds();
    const nextIdx =
      attempt.currentQuestionIndex < paper.questions.length - 1
        ? attempt.currentQuestionIndex + 1
        : attempt.currentQuestionIndex;

    updateAttempt((prev) => {
      const currStatus = resolveQuestionStatus(
        currentQuestion.type,
        prev.answers[currentQuestion.id],
        false,
        true
      );
      const nextQ = paper.questions[nextIdx];
      const nextVisited = {
        ...prev.visited,
        [currentQuestion.id]: true,
        [nextQ.id]: true,
      };
      const nextStatuses = {
        ...prev.statuses,
        [currentQuestion.id]: currStatus,
      };
      if (nextIdx !== prev.currentQuestionIndex) {
        nextStatuses[nextQ.id] = resolveQuestionStatus(
          nextQ.type,
          prev.answers[nextQ.id],
          Boolean(prev.markedForReview[nextQ.id]),
          true
        );
      }
      return {
        ...prev,
        currentQuestionIndex: nextIdx,
        markedForReview: {
          ...prev.markedForReview,
          [currentQuestion.id]: false,
        },
        visited: nextVisited,
        statuses: nextStatuses,
        timeSpentSeconds: addQuestionSeconds(
          prev.timeSpentSeconds,
          currentQuestion.id,
          deltaSec
        ),
      };
    });
  }, [
    attempt.currentQuestionIndex,
    consumeElapsedSeconds,
    currentQuestion,
    paper.questions,
    updateAttempt,
  ]);

  const handleMarkForReviewAndNext = useCallback(() => {
    if (!currentQuestion) return;
    const deltaSec = consumeElapsedSeconds();
    const nextIdx =
      attempt.currentQuestionIndex < paper.questions.length - 1
        ? attempt.currentQuestionIndex + 1
        : attempt.currentQuestionIndex;

    updateAttempt((prev) => {
      const currStatus = resolveQuestionStatus(
        currentQuestion.type,
        prev.answers[currentQuestion.id],
        true,
        true
      );
      const nextQ = paper.questions[nextIdx];
      const nextStatuses = {
        ...prev.statuses,
        [currentQuestion.id]: currStatus,
      };
      if (nextIdx !== prev.currentQuestionIndex) {
        nextStatuses[nextQ.id] = resolveQuestionStatus(
          nextQ.type,
          prev.answers[nextQ.id],
          Boolean(prev.markedForReview[nextQ.id]),
          true
        );
      }
      return {
        ...prev,
        currentQuestionIndex: nextIdx,
        markedForReview: {
          ...prev.markedForReview,
          [currentQuestion.id]: true,
        },
        visited: {
          ...prev.visited,
          [currentQuestion.id]: true,
          [nextQ.id]: true,
        },
        statuses: nextStatuses,
        timeSpentSeconds: addQuestionSeconds(
          prev.timeSpentSeconds,
          currentQuestion.id,
          deltaSec
        ),
      };
    });
  }, [
    attempt.currentQuestionIndex,
    consumeElapsedSeconds,
    currentQuestion,
    paper.questions,
    updateAttempt,
  ]);

  const handleClearResponse = useCallback(() => {
    if (!currentQuestion) return;
    updateAttempt((prev) => {
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[currentQuestion.id];
      const nextStatus = resolveQuestionStatus(
        currentQuestion.type,
        undefined,
        Boolean(prev.markedForReview[currentQuestion.id]),
        true
      );
      return {
        ...prev,
        answers: nextAnswers,
        statuses: { ...prev.statuses, [currentQuestion.id]: nextStatus },
      };
    });
  }, [currentQuestion, updateAttempt]);

  const handleTimeout = useCallback(() => {
    if (!attempt.submitted) {
      void finalizeAndRedirect(attempt, "auto_timeout");
    }
  }, [attempt, finalizeAndRedirect]);

  useEffect(() => {
    if (attempt.submitted || submitting || submitOpen || calcOpen || paperModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight" || e.key === "n" || e.key === "N") {
        e.preventDefault();
        handleSaveAndNext();
      } else if (e.key === "ArrowLeft" || e.key === "p" || e.key === "P") {
        e.preventDefault();
        if (attempt.currentQuestionIndex > 0) {
          navigateToIndex(attempt.currentQuestionIndex - 1);
        }
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        handleMarkForReviewAndNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    attempt.submitted,
    attempt.currentQuestionIndex,
    submitting,
    submitOpen,
    calcOpen,
    paperModalOpen,
    handleSaveAndNext,
    handleMarkForReviewAndNext,
    navigateToIndex,
  ]);

  const summaryCounts = useMemo(() => {
    let answered = 0;
    let unanswered = 0;
    let markedForReview = 0;
    let notVisited = 0;

    for (const q of paper.questions) {
      const st = attempt.statuses[q.id] ?? "not_visited";
      if (st === "answered") answered += 1;
      else if (st === "answered_and_marked") {
        answered += 1;
        markedForReview += 1;
      } else if (st === "marked_for_review") markedForReview += 1;
      else if (st === "not_answered") unanswered += 1;
      else notVisited += 1;
    }

    return {
      total: paper.questions.length,
      answered,
      unanswered,
      markedForReview,
      notVisited,
    };
  }, [attempt.statuses, paper.questions]);

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ExamHeader
        year={paper.year}
        paperId={paper.id}
        paperTitle={paper.title}
        currentQuestionNumber={currentQuestion.number}
        totalQuestions={paper.questions.length}
        endAt={attempt.endAt}
        submitted={attempt.submitted || submitting}
        isSampleFixture={paper.isSampleFixture}
        fontSize={fontSize}
        onChangeFontSize={setFontSize}
        onOpenCalculator={() => setCalcOpen(true)}
        onOpenQuestionPaper={() => setPaperModalOpen(true)}
        onTimeout={handleTimeout}
        onToggleMobilePalette={() => setMobilePaletteOpen(true)}
      />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col lg:flex-row">
        <section
          aria-label="Question area"
          className="flex flex-1 flex-col justify-between min-w-0"
        >
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="mx-auto max-w-4xl">
              <QuestionDisplay
                question={currentQuestion}
                markingScheme={paper.markingScheme}
                response={attempt.answers[currentQuestion.id]}
                fontSize={fontSize}
                disabled={attempt.submitted || submitting}
                onChangeResponse={handleResponseChange}
              />
            </div>
          </div>

          <ExamControls
            canGoPrevious={attempt.currentQuestionIndex > 0}
            isLastQuestion={
              attempt.currentQuestionIndex === paper.questions.length - 1
            }
            disabled={attempt.submitted || submitting}
            onPrevious={() => navigateToIndex(attempt.currentQuestionIndex - 1)}
            onSaveAndNext={handleSaveAndNext}
            onMarkForReviewAndNext={handleMarkForReviewAndNext}
            onClearResponse={handleClearResponse}
            onOpenSubmit={() => setSubmitOpen(true)}
          />
        </section>

        <aside
          aria-label="Question navigation palette"
          className="hidden w-80 shrink-0 border-l border-border bg-card p-4 lg:block"
        >
          <QuestionPalette
            questions={paper.questions}
            currentIndex={attempt.currentQuestionIndex}
            statuses={attempt.statuses}
            onSelectQuestion={navigateToIndex}
          />
        </aside>
      </div>

      <Sheet open={mobilePaletteOpen} onOpenChange={setMobilePaletteOpen}>
        <SheetContent side="right" className="w-80 p-4">
          <SheetHeader className="sr-only">
            <SheetTitle>Question Palette</SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-hidden pt-4">
            <QuestionPalette
              questions={paper.questions}
              currentIndex={attempt.currentQuestionIndex}
              statuses={attempt.statuses}
              onSelectQuestion={navigateToIndex}
            />
          </div>
        </SheetContent>
      </Sheet>

      <ScientificCalculator open={calcOpen} onOpenChange={setCalcOpen} />

      <QuestionPaperModal
        open={paperModalOpen}
        onOpenChange={setPaperModalOpen}
        year={paper.year}
        questions={paper.questions}
        statuses={attempt.statuses}
        onSelectQuestion={navigateToIndex}
      />

      <SubmitDialog
        open={submitOpen}
        onOpenChange={setSubmitOpen}
        counts={summaryCounts}
        submitting={submitting}
        onConfirmSubmit={() => {
          void finalizeAndRedirect(attempt, "manual");
        }}
      />
    </div>
  );
}
