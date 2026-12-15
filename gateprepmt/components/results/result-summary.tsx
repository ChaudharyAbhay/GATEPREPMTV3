"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Gauge,
  HelpCircle,
  MinusCircle,
  RotateCcw,
  Sparkles,
  Target,
  TrendingDown,
  Trophy,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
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
import { ProgressRing } from "@/components/ui/progress-ring";
import { useAuth } from "@/components/auth/auth-provider";
import {
  CATEGORY_LABELS,
  predictGatePerformance,
  type GateCategory,
} from "@/lib/gate-predictor";
import { downloadScorecardPdf } from "@/lib/pdf-scorecard";
import { cn, formatMarks } from "@/lib/utils";
import type { ExamResultSummary, QuestionType } from "@/types/exam";

interface ResultSummaryProps {
  result: ExamResultSummary;
}

function formatTotalDuration(totalSeconds?: number): string | null {
  if (typeof totalSeconds !== "number" || totalSeconds <= 0) return null;
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.round(totalSeconds % 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

export function ResultSummary({ result }: ResultSummaryProps) {
  const { profile } = useAuth();
  const [category, setCategory] = useState<GateCategory>("UR");
  const [exportingPdf, setExportingPdf] = useState(false);

  const effectiveMax =
    result.gradableMaxMarks > 0 ? result.gradableMaxMarks : result.maxMarks;
  const scorePct =
    effectiveMax > 0
      ? Math.max(0, Math.min(100, (result.marksObtained / effectiveMax) * 100))
      : 0;

  const prediction = useMemo(
    () => predictGatePerformance(result, category),
    [result, category]
  );

  const breakdown = useMemo(() => {
    const byType: Record<
      QuestionType,
      {
        total: number;
        correct: number;
        incorrect: number;
        unanswered: number;
        marks: number;
        maxMarks: number;
      }
    > = {
      MCQ: { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 },
      MSQ: { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 },
      NAT: { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 },
    };

    const bySection = {
      GA: { label: "General Aptitude (GA)", total: 0, correct: 0, incorrect: 0, marks: 0, maxMarks: 0 },
      MT: { label: "Metallurgical Engg. (MT)", total: 0, correct: 0, incorrect: 0, marks: 0, maxMarks: 0 },
    };

    const byWeight = {
      oneMark: { total: 0, correct: 0, marks: 0, maxMarks: 0 },
      twoMark: { total: 0, correct: 0, marks: 0, maxMarks: 0 },
    };

    let positiveEarned = 0;
    let negativeLost = 0;

    for (const ev of result.evaluations) {
      const t = byType[ev.question.type];
      t.total += 1;
      t.maxMarks += ev.maxMarks;
      t.marks += ev.marksAwarded;
      if (ev.status === "correct" || ev.status === "partial") t.correct += 1;
      else if (ev.status === "incorrect") t.incorrect += 1;
      else if (ev.status === "unanswered") t.unanswered += 1;

      if (ev.marksAwarded > 0) positiveEarned += ev.marksAwarded;
      if (ev.marksAwarded < 0) negativeLost += Math.abs(ev.marksAwarded);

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
      if (ev.status === "correct" || ev.status === "partial") sec.correct += 1;
      if (ev.status === "incorrect") sec.incorrect += 1;

      const weightBucket = ev.maxMarks >= 2 ? byWeight.twoMark : byWeight.oneMark;
      weightBucket.total += 1;
      weightBucket.maxMarks += ev.maxMarks;
      weightBucket.marks += ev.marksAwarded;
      if (ev.status === "correct" || ev.status === "partial") {
        weightBucket.correct += 1;
      }
    }

    return {
      byType,
      bySection,
      byWeight,
      positiveEarned,
      negativeLost,
    };
  }, [result.evaluations]);

  const activeTimeLabel = formatTotalDuration(result.totalTimeSpentSeconds);
  const submittedTimeStr = new Date(result.submittedAt).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const handleDownloadPdf = () => {
    if (exportingPdf) return;
    setExportingPdf(true);
    try {
      downloadScorecardPdf(result, {
        candidateName: profile?.full_name ?? null,
        category,
      });
      toast.success("Scorecard PDF downloaded");
    } catch {
      toast.error("Could not generate PDF scorecard");
    } finally {
      setExportingPdf(false);
    }
  };

  const isMock = result.paper.id.startsWith("MOCK-");

  return (
    <Card className="overflow-hidden border-border shadow-sm">
      <CardHeader className="border-b border-border bg-muted/20 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={isMock ? "info" : "secondary"} className="font-mono text-[11px]">
                {isMock ? "Mock Test" : `GATE MT ${result.paper.year}`}
              </Badge>
              <Badge
                variant={
                  result.submissionReason === "auto_timeout" ? "warning" : "success"
                }
              >
                {result.submissionReason === "auto_timeout"
                  ? "Auto-Submitted (Time Up)"
                  : "Submitted"}
              </Badge>
              {activeTimeLabel && (
                <Badge variant="outline" className="gap-1 font-mono text-[11px]">
                  <Clock className="h-3 w-3 text-primary" />
                  {activeTimeLabel}
                </Badge>
              )}
            </div>
            <CardTitle className="text-xl sm:text-2xl">
              {result.paper.title}
            </CardTitle>
            <CardDescription className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span>Submitted {submittedTimeStr}</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span className="font-mono">Attempt: {result.attemptId}</span>
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={handleDownloadPdf}
              disabled={exportingPdf}
              className="gap-1.5"
            >
              <Download className="h-3.5 w-3.5" />
              {exportingPdf ? "Generating..." : "Download PDF Scorecard"}
            </Button>

            {isMock ? (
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
                    All Mocks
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
        {/* Executive 3-Column Hero: Net Score | GATE Score & Rank Predictor | Question Outcomes */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Panel 1: Net Score Ring & Positive/Negative Split */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-muted/25 p-4 lg:col-span-4">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Award className="h-3.5 w-3.5 text-primary" />
                  Net Score
                </p>
                <p className="font-mono text-3xl font-bold tracking-tight text-foreground">
                  {formatMarks(result.marksObtained)}
                  <span className="text-base font-normal text-muted-foreground">
                    {" "}
                    / {result.maxMarks}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    <Target className="h-3.5 w-3.5 text-primary" />
                    {result.accuracyPercentage}% accuracy
                  </span>
                </div>
              </div>

              <ProgressRing
                value={scorePct}
                size={76}
                strokeWidth={7}
                label={`${scorePct.toFixed(0)}%`}
              />
            </div>

            <div className="mt-4 space-y-2 border-t border-border/70 pt-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-md bg-emerald-500/10 px-2.5 py-1.5">
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-400">
                    Gross Earned
                  </span>
                  <p className="font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                    +{formatMarks(breakdown.positiveEarned)}
                  </p>
                </div>
                <div className="rounded-md bg-red-500/10 px-2.5 py-1.5">
                  <span className="text-[11px] text-red-700 dark:text-red-400">
                    Negative Lost
                  </span>
                  <p className="font-mono font-semibold text-red-700 dark:text-red-300">
                    {breakdown.negativeLost > 0
                      ? `-${formatMarks(breakdown.negativeLost)}`
                      : "0"}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>
                  1M Qs:{" "}
                  <strong className="font-mono text-foreground">
                    {formatMarks(breakdown.byWeight.oneMark.marks)}/
                    {breakdown.byWeight.oneMark.maxMarks}
                  </strong>
                </span>
                <span>
                  2M Qs:{" "}
                  <strong className="font-mono text-foreground">
                    {formatMarks(breakdown.byWeight.twoMark.marks)}/
                    {breakdown.byWeight.twoMark.maxMarks}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          {/* Panel 2: GATE MT Score & Estimated AIR Predictor */}
          <div className="flex flex-col justify-between rounded-xl border border-primary/30 bg-gradient-to-br from-primary/5 via-card to-card p-4 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Trophy className="h-3.5 w-3.5" />
                  GATE MT Rank &amp; Score Predictor
                </p>

                <div
                  role="group"
                  aria-label="Category cutoff selector"
                  className="inline-flex rounded-md border border-border bg-background p-0.5 text-[11px]"
                >
                  {(["UR", "OBC_EWS", "SC_ST_PWD"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={cn(
                        "rounded px-2 py-0.5 font-medium transition-colors cursor-pointer",
                        category === cat
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {cat === "UR" ? "UR" : cat === "OBC_EWS" ? "OBC/EWS" : "SC/ST"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border bg-background/80 p-3">
                  <p className="text-[11px] text-muted-foreground">
                    Est. GATE Score
                  </p>
                  <p className="mt-0.5 font-mono text-2xl font-bold text-foreground">
                    {prediction.gateScore}
                    <span className="text-xs font-normal text-muted-foreground">
                      {" "}
                      / 1000
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Percentile:{" "}
                    <span className="font-mono font-medium text-foreground">
                      ~{prediction.estimatedPercentile}%ile
                    </span>
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background/80 p-3">
                  <p className="text-[11px] text-muted-foreground">
                    Estimated AIR Band
                  </p>
                  <p className="mt-0.5 font-mono text-xl font-bold text-foreground sm:text-2xl">
                    {prediction.estimatedAirLabel}
                  </p>
                  <p className="mt-1 truncate text-[11px] font-medium text-primary">
                    {prediction.tierLabel}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3 space-y-1.5 border-t border-border/70 pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <Badge
                  variant={prediction.qualified ? "success" : "warning"}
                  className="font-mono text-[11px]"
                >
                  {prediction.qualified
                    ? `${CATEGORY_LABELS[category]} Qualified (+${formatMarks(
                        prediction.marginFromCutoff
                      )} above ${prediction.qualifyingCutoff})`
                    : `${formatMarks(
                        Math.abs(prediction.marginFromCutoff)
                      )} marks below ${CATEGORY_LABELS[category]} cutoff (${prediction.qualifyingCutoff})`}
                </Badge>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {prediction.isScaledFromPartialPaper
                    ? `Scaled to 100 from ${prediction.sourceGradableMarks}M`
                    : prediction.benchmarkYearLabel}
                </span>
              </div>
              <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{prediction.admissionOutlook}</span>
              </p>
            </div>
          </div>

          {/* Panel 3: Question Outcomes Matrix */}
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-3">
            <div className="flex flex-col justify-between rounded-xl border border-border bg-muted/25 p-3">
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Gauge className="h-3.5 w-3.5 text-primary" />
                Attempted
              </p>
              <p className="font-mono text-xl font-bold text-foreground">
                {result.attemptedQuestions}
                <span className="text-xs font-normal text-muted-foreground">
                  /{result.totalQuestions}
                </span>
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-border bg-emerald-50/50 p-3 dark:bg-emerald-950/20">
              <p className="flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Correct
              </p>
              <p className="font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300">
                {result.correctCount}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-border bg-red-50/50 p-3 dark:bg-red-950/20">
              <p className="flex items-center gap-1 text-xs text-red-700 dark:text-red-400">
                <XCircle className="h-3.5 w-3.5" />
                Incorrect
              </p>
              <p className="font-mono text-xl font-bold text-red-700 dark:text-red-300">
                {result.incorrectCount}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-border bg-muted/25 p-3">
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                {breakdown.negativeLost > 0 ? (
                  <>
                    <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                    Unanswered
                  </>
                ) : (
                  <>
                    <MinusCircle className="h-3.5 w-3.5" />
                    Unanswered
                  </>
                )}
              </p>
              <p className="font-mono text-xl font-bold text-foreground">
                {result.unansweredCount}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Question Type & Section Breakdown */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-border bg-muted/20 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Performance by Question Format
            </h3>
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              {(["MCQ", "MSQ", "NAT"] as const).map((qt) => {
                const row = breakdown.byType[qt];
                if (row.total === 0) return null;
                const pct =
                  row.maxMarks > 0
                    ? Math.max(0, Math.min(100, (row.marks / row.maxMarks) * 100))
                    : 0;
                const graded = row.correct + row.incorrect;
                const acc = graded > 0 ? Math.round((row.correct / graded) * 100) : 0;

                return (
                  <div
                    key={qt}
                    className="space-y-2 rounded-lg border border-border bg-card p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">{qt}</span>
                      {graded > 0 && (
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {acc}% acc
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-base font-semibold text-foreground">
                      {formatMarks(row.marks)}
                      <span className="text-[11px] font-normal text-muted-foreground">
                        /{row.maxMarks}
                      </span>
                    </p>
                    <Progress value={pct} className="h-1" />
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {row.correct}✓ · {row.incorrect}✗ · {row.unanswered}–
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-muted/20 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Performance by Section
            </h3>
            <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
              {(["GA", "MT"] as const).map((sk) => {
                const sec = breakdown.bySection[sk];
                if (sec.total === 0) return null;
                const pct =
                  sec.maxMarks > 0
                    ? Math.max(0, Math.min(100, (sec.marks / sec.maxMarks) * 100))
                    : 0;
                const graded = sec.correct + sec.incorrect;
                const acc = graded > 0 ? Math.round((sec.correct / graded) * 100) : 0;

                return (
                  <div
                    key={sk}
                    className="space-y-2 rounded-lg border border-border bg-card p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-semibold text-foreground">
                        {sec.label}
                      </span>
                      {graded > 0 && (
                        <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                          {acc}% acc
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-base font-semibold text-foreground">
                      {formatMarks(sec.marks)}
                      <span className="text-[11px] font-normal text-muted-foreground">
                        /{sec.maxMarks}
                      </span>
                    </p>
                    <Progress value={pct} className="h-1" />
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {sec.correct}/{sec.total} correct · {sec.incorrect} wrong
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {result.unverifiedCount > 0 && (
          <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
            <HelpCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              {result.unverifiedCount} question(s) in this paper do not yet have a verified official answer key imported, so they were excluded from automated scoring.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
