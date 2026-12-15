"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuestionProgress } from "@/lib/progress-store";
import { StreakWidget } from "@/components/streak/streak-widget";
import { getSubjectStyle } from "@/lib/subject-theme";
import { cn } from "@/lib/utils";

export interface QuestionIndexItem {
  id: string;
  subject: string;
}

interface HomeProgressOverviewProps {
  questionIndex: QuestionIndexItem[];
  mode?: "card-summary" | "full-section";
}

const SUBJECT_ORDER = [
  "Physical Metallurgy",
  "Thermodynamics & Rate Processes",
  "Extractive Metallurgy",
  "Mechanical Metallurgy",
  "Manufacturing Processes",
  "Engineering Mathematics",
  "General Aptitude",
  "Metallurgical Engineering",
];

export function HomeProgressOverview({
  questionIndex,
  mode = "full-section",
}: HomeProgressOverviewProps) {
  const progress = useQuestionProgress();

  const summary = useMemo(() => {
    const bySub = new Map<
      string,
      { total: number; attempted: number; correct: number }
    >();

    let attempted = 0;
    let correct = 0;
    let incorrect = 0;

    for (const q of questionIndex) {
      const entry = bySub.get(q.subject) ?? {
        total: 0,
        attempted: 0,
        correct: 0,
      };
      entry.total += 1;

      const rec = progress[q.id];
      if (rec) {
        attempted += 1;
        entry.attempted += 1;
        if (rec.outcome === "correct") {
          correct += 1;
          entry.correct += 1;
        } else if (rec.outcome === "incorrect") {
          incorrect += 1;
        }
      }
      bySub.set(q.subject, entry);
    }

    const total = questionIndex.length;
    const pct = total > 0 ? Math.round((attempted / total) * 100) : 0;
    const graded = correct + incorrect;
    const accuracy = graded > 0 ? Math.round((correct / graded) * 100) : null;

    const subjects = Array.from(bySub.entries())
      .sort(([a], [b]) => {
        const idxA = SUBJECT_ORDER.indexOf(a);
        const idxB = SUBJECT_ORDER.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
      })
      .map(([name, info]) => ({
        name,
        ...info,
        pct: info.total > 0 ? Math.round((info.attempted / info.total) * 100) : 0,
      }));

    return { total, attempted, correct, incorrect, pct, accuracy, subjects };
  }, [questionIndex, progress]);

  if (mode === "card-summary") {
    return (
      <div className="rounded-md border border-border bg-muted/40 p-3 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-muted-foreground">
            Your PYQ Progress
          </span>
          <span className="font-mono font-semibold text-foreground">
            {summary.attempted} / {summary.total} ({summary.pct}%)
          </span>
        </div>
        <Progress value={summary.pct} className="h-1.5" />
      </div>
    );
  }

  return (
    <section aria-label="Subject-wise question progress" className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            Subject-Wise Question Progress
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Track which PYQs you have completed across each subject. Click any subject to continue practicing.
          </p>
        </div>

        <Button asChild variant="ghost" size="sm" className="self-start sm:self-auto">
          <Link href="/questions?subject=all">
            View All Questions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <StreakWidget mode="compact" />

      <Card className="shadow-xs">
        <CardContent className="pt-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-center gap-4">
              <ProgressRing value={summary.pct} size={58} strokeWidth={5} />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                    <Layers className="h-4 w-4 text-primary" />
                    Overall Completion
                  </span>
                  <Badge variant="secondary" className="font-mono">
                    {summary.attempted} / {summary.total} PYQs
                  </Badge>
                  {summary.accuracy !== null && (
                    <Badge variant="success" className="font-mono gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      {summary.accuracy}% Accuracy
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {summary.correct} solved · {summary.incorrect} incorrect ·{" "}
                  {summary.total - summary.attempted} remaining
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {summary.subjects.map((sub) => {
              const style = getSubjectStyle(sub.name);
              return (
                <Link
                  key={sub.name}
                  href={`/questions?subject=${encodeURIComponent(sub.name)}`}
                  className="group rounded-lg border border-border bg-background p-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {sub.name}
                    </p>
                    <span className="font-mono text-xs font-semibold text-muted-foreground shrink-0">
                      {sub.pct}%
                    </span>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className={cn("h-full transition-all duration-300", style.barClass)}
                      style={{ width: `${sub.pct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="font-mono">
                      {sub.attempted}/{sub.total} done
                    </span>
                    {sub.correct > 0 ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                        {sub.correct} solved
                      </span>
                    ) : (
                      <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        Practice →
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
