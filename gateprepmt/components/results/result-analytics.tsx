"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { resolveSubjectTextbookRef } from "@/lib/study/topic-mapper";
import { formatMarks } from "@/lib/utils";
import type { ExamResultSummary, QuestionEvaluation } from "@/types/exam";

interface ResultAnalyticsProps {
  result: ExamResultSummary;
}

interface SubjectBreakdown {
  subject: string;
  total: number;
  attempted: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  marksObtained: number;
  maxMarks: number;
  negativeLost: number;
  accuracy: number;
  timeSpentSeconds: number;
  hasTime: boolean;
}

export function formatDurationCompact(totalSeconds: number): string {
  const secs = Math.max(0, Math.round(totalSeconds));
  const hrs = Math.floor(secs / 3600);
  const mins = Math.floor((secs % 3600) / 60);
  const rem = secs % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${rem}s`;
  if (mins > 0) return `${mins}m ${rem}s`;
  return `${rem}s`;
}

export function ResultAnalytics({ result }: ResultAnalyticsProps) {
  const { subjects, slowestQuestions, avgSecondsPerAttempted, hasQuestionTime } =
    useMemo(() => {
      const bySubMap = new Map<string, SubjectBreakdown>();
      const timedEvaluations: QuestionEvaluation[] = [];

      for (const ev of result.evaluations) {
        const subject = ev.question.subject || "General";
        const current = bySubMap.get(subject) ?? {
          subject,
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          unanswered: 0,
          marksObtained: 0,
          maxMarks: 0,
          negativeLost: 0,
          accuracy: 0,
          timeSpentSeconds: 0,
          hasTime: false,
        };

        current.total += 1;
        current.maxMarks += ev.maxMarks;
        current.marksObtained += ev.marksAwarded;
        if (ev.marksAwarded < 0) {
          current.negativeLost += Math.abs(ev.marksAwarded);
        }

        if (ev.status === "unanswered") {
          current.unanswered += 1;
        } else {
          current.attempted += 1;
          if (ev.status === "correct" || ev.status === "partial") {
            current.correct += 1;
          } else if (ev.status === "incorrect") {
            current.incorrect += 1;
          }
        }

        if (typeof ev.timeSpentSeconds === "number") {
          current.timeSpentSeconds += ev.timeSpentSeconds;
          current.hasTime = true;
          timedEvaluations.push(ev);
        }

        bySubMap.set(subject, current);
      }

      const subjectList = Array.from(bySubMap.values())
        .map((row) => {
          const graded = row.correct + row.incorrect;
          return {
            ...row,
            marksObtained: Number(row.marksObtained.toFixed(2)),
            negativeLost: Number(row.negativeLost.toFixed(2)),
            accuracy: graded > 0 ? Math.round((row.correct / graded) * 100) : 0,
          };
        })
        .sort((a, b) => b.maxMarks - a.maxMarks);

      const slowest = [...timedEvaluations]
        .filter((ev) => (ev.timeSpentSeconds ?? 0) > 0)
        .sort((a, b) => (b.timeSpentSeconds ?? 0) - (a.timeSpentSeconds ?? 0))
        .slice(0, 4);

      const totalActive =
        result.totalTimeSpentSeconds ??
        timedEvaluations.reduce((s, e) => s + (e.timeSpentSeconds ?? 0), 0);

      const avgSec =
        result.attemptedQuestions > 0 && totalActive > 0
          ? Math.round(totalActive / result.attemptedQuestions)
          : null;

      return {
        subjects: subjectList,
        slowestQuestions: slowest,
        avgSecondsPerAttempted: avgSec,
        hasQuestionTime: timedEvaluations.length > 0,
      };
    }, [result.evaluations, result.attemptedQuestions, result.totalTimeSpentSeconds]);

  const strongestSubject = useMemo(() => {
    const candidates = subjects.filter((s) => s.attempted > 0 && s.marksObtained > 0);
    if (candidates.length === 0) return null;
    return [...candidates].sort((a, b) => {
      const aRatio = a.maxMarks > 0 ? a.marksObtained / a.maxMarks : 0;
      const bRatio = b.maxMarks > 0 ? b.marksObtained / b.maxMarks : 0;
      if (bRatio !== aRatio) return bRatio - aRatio;
      return b.accuracy - a.accuracy;
    })[0];
  }, [subjects]);

  const weakestSubject = useMemo(() => {
    const candidates = subjects.filter(
      (s) => s.incorrect > 0 || (s.attempted > 0 && s.accuracy < 65)
    );
    if (candidates.length === 0) return null;
    return [...candidates].sort((a, b) => {
      if (b.incorrect !== a.incorrect) return b.incorrect - a.incorrect;
      return a.accuracy - b.accuracy;
    })[0];
  }, [subjects]);

  const weakestTextbookRef = weakestSubject
    ? resolveSubjectTextbookRef(weakestSubject.subject)
    : null;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="border-b border-border pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <BarChart3 className="h-4 w-4 text-primary" />
                Subject-Wise Performance Breakdown
              </CardTitle>
              {strongestSubject && (
                <Badge variant="success" className="text-[11px]">
                  Strongest: {strongestSubject.subject}
                </Badge>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {result.incorrectCount > 0 && (
                <Button asChild size="sm" variant="outline" className="h-8 text-xs">
                  <Link href="/questions?subject=all&progress=incorrect">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                    Mistake Notebook ({result.incorrectCount})
                  </Link>
                </Button>
              )}
              {weakestSubject && (
                <>
                  {weakestTextbookRef && (
                    <Button asChild size="sm" variant="outline" className="h-8 text-xs">
                      <Link href={weakestTextbookRef.href}>
                        <BookOpen className="h-3.5 w-3.5 text-primary" />
                        Revise Vol {weakestTextbookRef.volumeNumber}
                      </Link>
                    </Button>
                  )}
                  <Button asChild size="sm" variant="default" className="h-8 text-xs">
                    <Link
                      href={`/questions?subject=${encodeURIComponent(weakestSubject.subject)}`}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Drill {weakestSubject.subject}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-4">
          <div className="grid gap-3 md:grid-cols-2">
            {subjects.map((sub) => {
              const scorePct =
                sub.maxMarks > 0
                  ? Math.max(0, Math.min(100, (sub.marksObtained / sub.maxMarks) * 100))
                  : 0;
              const graded = sub.correct + sub.incorrect;
              const subStudyRef = resolveSubjectTextbookRef(sub.subject);

              return (
                <div
                  key={sub.subject}
                  className="rounded-lg border border-border bg-muted/20 p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-medium text-sm text-foreground truncate">
                        {sub.subject}
                      </span>
                      {graded > 0 && (
                        <Badge
                          variant={
                            sub.accuracy >= 75
                              ? "success"
                              : sub.accuracy >= 50
                                ? "secondary"
                                : "warning"
                          }
                          className="text-[11px] font-mono"
                        >
                          {sub.accuracy}% acc
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      {subStudyRef && (
                        <Link
                          href={subStudyRef.href}
                          className="text-xs font-medium text-muted-foreground hover:text-primary hover:underline"
                        >
                          Study
                        </Link>
                      )}
                      <Link
                        href={`/questions?subject=${encodeURIComponent(sub.subject)}`}
                        className="text-xs font-medium text-primary hover:underline"
                      >
                        Practice
                      </Link>
                    </div>
                  </div>

                  <Progress value={scorePct} className="h-1.5" />

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
                    <span>
                      Score:{" "}
                      <strong className="text-foreground">
                        {formatMarks(sub.marksObtained)}/{formatMarks(sub.maxMarks)}
                      </strong>
                      {sub.negativeLost > 0 && (
                        <span className="text-red-600 dark:text-red-400">
                          {" "}
                          (-{formatMarks(sub.negativeLost)})
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {sub.correct}✓
                      </span>
                      <span className="text-red-600 dark:text-red-400">
                        {sub.incorrect}✗
                      </span>
                      <span>{sub.unanswered}–</span>
                      {sub.hasTime && sub.timeSpentSeconds > 0 && (
                        <span className="text-foreground">
                          · {formatDurationCompact(sub.timeSpentSeconds)}
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {(typeof result.totalTimeSpentSeconds === "number" || hasQuestionTime) && (
        <Card>
          <CardHeader className="border-b border-border pb-3">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Clock className="h-4 w-4 text-primary" />
              Time Management Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-muted/25 p-3">
                <p className="text-xs text-muted-foreground">Total Active Time</p>
                <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                  {formatDurationCompact(result.totalTimeSpentSeconds ?? 0)}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/25 p-3">
                <p className="text-xs text-muted-foreground">Avg Time / Attempted Q</p>
                <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                  {avgSecondsPerAttempted !== null
                    ? formatDurationCompact(avgSecondsPerAttempted)
                    : "—"}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/25 p-3">
                <p className="text-xs text-muted-foreground">Slowest Question</p>
                <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                  {slowestQuestions[0]
                    ? `Q${slowestQuestions[0].question.number} (${formatDurationCompact(
                        slowestQuestions[0].timeSpentSeconds ?? 0
                      )})`
                    : "—"}
                </p>
              </div>
            </div>

            {slowestQuestions.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Highest Time-Sink Questions
                </p>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {slowestQuestions.map((ev) => (
                    <div
                      key={ev.question.id}
                      className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-2 text-xs"
                    >
                      <div className="min-w-0 pr-2">
                        <p className="font-mono font-semibold text-foreground">
                          Q{ev.question.number}{" "}
                          <span className="font-normal text-muted-foreground">
                            ({ev.question.marks}M)
                          </span>
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {ev.question.subject}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono font-semibold text-foreground">
                          {formatDurationCompact(ev.timeSpentSeconds ?? 0)}
                        </p>
                        <p
                          className={
                            ev.status === "correct"
                              ? "text-[11px] text-emerald-600 dark:text-emerald-400"
                              : ev.status === "incorrect"
                                ? "text-[11px] text-red-600 dark:text-red-400"
                                : "text-[11px] text-muted-foreground"
                          }
                        >
                          {ev.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
