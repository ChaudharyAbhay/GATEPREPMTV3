import React, { useMemo } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Target,
  RotateCcw,
  FileText,
  HelpCircle,
  TrendingDown,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatMarks } from "@/lib/utils";
import type { ExamResultSummary, QuestionType } from "@/types/exam";

interface ResultSummaryProps {
  result: ExamResultSummary;
}

export function ResultSummary({ result }: ResultSummaryProps) {
  const effectiveMax =
    result.gradableMaxMarks > 0 ? result.gradableMaxMarks : result.maxMarks;
  const scorePct =
    effectiveMax > 0
      ? Math.max(0, Math.min(100, (result.marksObtained / effectiveMax) * 100))
      : 0;

  const breakdown = useMemo(() => {
    const byType: Record<
      QuestionType,
      { total: number; correct: number; incorrect: number; marks: number; maxMarks: number }
    > = {
      MCQ: { total: 0, correct: 0, incorrect: 0, marks: 0, maxMarks: 0 },
      MSQ: { total: 0, correct: 0, incorrect: 0, marks: 0, maxMarks: 0 },
      NAT: { total: 0, correct: 0, incorrect: 0, marks: 0, maxMarks: 0 },
    };

    const bySection = {
      GA: { label: "General Aptitude (GA)", total: 0, correct: 0, marks: 0, maxMarks: 0 },
      MT: { label: "Metallurgical Engg. (MT)", total: 0, correct: 0, marks: 0, maxMarks: 0 },
    };

    let negativeLost = 0;

    for (const ev of result.evaluations) {
      const t = byType[ev.question.type];
      t.total += 1;
      t.maxMarks += ev.maxMarks;
      t.marks += ev.marksAwarded;
      if (ev.status === "correct") t.correct += 1;
      if (ev.status === "incorrect") t.incorrect += 1;

      if (ev.marksAwarded < 0) {
        negativeLost += Math.abs(ev.marksAwarded);
      }

      const secKey =
        ev.question.section === "GA"
          ? "GA"
          : ev.question.section === "MT"
            ? "MT"
            : ev.question.number <= 10
              ? "GA"
              : "MT";
      const sec = bySection[secKey];
      sec.total += 1;
      sec.maxMarks += ev.maxMarks;
      sec.marks += ev.marksAwarded;
      if (ev.status === "correct") sec.correct += 1;
    }

    return { byType, bySection, negativeLost };
  }, [result.evaluations]);

  return (
    <Card>
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-xl sm:text-2xl">
                {result.paper.title} — Result Summary
              </CardTitle>
              <Badge
                variant={
                  result.submissionReason === "auto_timeout"
                    ? "warning"
                    : "info"
                }
              >
                {result.submissionReason === "auto_timeout"
                  ? "Auto-Submitted (Time Up)"
                  : "Submitted"}
              </Badge>
            </div>
            <CardDescription className="mt-1">
              Attempt ID:{" "}
              <span className="font-mono text-xs">{result.attemptId}</span>
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {result.paper.id.startsWith("MOCK-") ? (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/mock-tests/${result.paper.id}`}>
                    <RotateCcw className="h-3.5 w-3.5" />
                    Retake Mock
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href="/mock-tests">
                    <FileText className="h-3.5 w-3.5" />
                    All Mock Tests
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/papers/${result.paper.year}/instructions`}>
                    <RotateCcw className="h-3.5 w-3.5" />
                    Retake Paper
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href="/papers">
                    <FileText className="h-3.5 w-3.5" />
                    All Papers
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-lg border border-border bg-muted/40 p-3">
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <Award className="h-3.5 w-3.5 text-primary" />
              Marks Obtained
            </p>
            <p className="mt-1 font-mono text-lg font-semibold">
              {formatMarks(result.marksObtained)}{" "}
              <span className="text-xs font-normal text-muted-foreground">
                / {result.maxMarks}
              </span>
            </p>
          </div>

          <div className="rounded-lg border border-border bg-muted/40 p-3">
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <Target className="h-3.5 w-3.5 text-primary" />
              Accuracy
            </p>
            <p className="mt-1 font-mono text-lg font-semibold">
              {result.accuracyPercentage}%
            </p>
          </div>

          <div className="rounded-lg border border-border bg-muted/40 p-3">
            <p className="text-xs text-muted-foreground">Attempted</p>
            <p className="mt-1 font-mono text-lg font-semibold">
              {result.attemptedQuestions}{" "}
              <span className="text-xs font-normal text-muted-foreground">
                / {result.totalQuestions}
              </span>
            </p>
          </div>

          <div className="rounded-lg border border-border bg-emerald-50/50 p-3 dark:bg-emerald-950/20">
            <p className="flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Correct
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-emerald-700 dark:text-emerald-300">
              {result.correctCount}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-red-50/50 p-3 dark:bg-red-950/20">
            <p className="flex items-center gap-1 text-xs text-red-700 dark:text-red-400">
              <XCircle className="h-3.5 w-3.5" />
              Incorrect
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-red-700 dark:text-red-300">
              {result.incorrectCount}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-muted/40 p-3">
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              {breakdown.negativeLost > 0 ? (
                <>
                  <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                  Negative Lost
                </>
              ) : (
                <>
                  <MinusCircle className="h-3.5 w-3.5" />
                  Unanswered
                </>
              )}
            </p>
            <p className="mt-1 font-mono text-lg font-semibold">
              {breakdown.negativeLost > 0
                ? `-${formatMarks(breakdown.negativeLost)}`
                : result.unansweredCount}
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Score Progress{" "}
              {result.unverifiedCount > 0 &&
                `(evaluated on ${result.gradableMaxMarks} verified marks)`}
            </span>
            <span className="font-mono font-medium text-foreground">
              {scorePct.toFixed(1)}%
            </span>
          </div>
          <Progress value={scorePct} />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-muted/25 p-4 space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Breakdown by Question Type
            </h3>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(["MCQ", "MSQ", "NAT"] as const).map((qt) => {
                const row = breakdown.byType[qt];
                if (row.total === 0) return null;
                return (
                  <div
                    key={qt}
                    className="rounded-md border border-border bg-card p-2.5"
                  >
                    <p className="font-semibold text-foreground">{qt}</p>
                    <p className="mt-1 font-mono text-sm font-semibold">
                      {formatMarks(row.marks)}
                      <span className="text-[11px] font-normal text-muted-foreground">
                        /{row.maxMarks}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {row.correct}✓ · {row.incorrect}✗
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-muted/25 p-4 space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Breakdown by Section
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {(["GA", "MT"] as const).map((sk) => {
                const sec = breakdown.bySection[sk];
                if (sec.total === 0) return null;
                return (
                  <div
                    key={sk}
                    className="rounded-md border border-border bg-card p-2.5"
                  >
                    <p className="font-semibold text-foreground truncate">
                      {sec.label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold">
                      {formatMarks(sec.marks)}
                      <span className="text-[11px] font-normal text-muted-foreground">
                        /{sec.maxMarks}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {sec.correct}/{sec.total} correct
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {result.unverifiedCount > 0 && (
          <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
            <HelpCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <p>
              {result.unverifiedCount} question(s) in this paper do not yet have a verified official answer key imported, so they were excluded from automated scoring.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
