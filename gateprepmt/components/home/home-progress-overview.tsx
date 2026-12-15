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
  mode?: "card-summary" | "mastery-only" | "full-section";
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
      {mode === "full-section" && <StreakWidget mode="compact" />}

      <Card className="shadow-xs">
        <CardContent className="space-y-4 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5">
            <div className="flex items-center gap-3.5">
              <ProgressRing value={summary.pct} size={50} strokeWidth={5} />
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                    <Layers className="h-4 w-4 text-primary" />
                    PYQ Mastery
                  </span>
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {summary.attempted} / {summary.total}
                  </Badge>
                  {summary.accuracy !== null && (
                    <Badge variant="success" className="gap-1 font-mono text-[11px]">
                      <CheckCircle2 className="h-3 w-3" />
                      {summary.accuracy}% acc
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {summary.correct} solved · {summary.incorrect} incorrect ·{" "}
                  {summary.total - summary.attempted} remaining
                </p>
              </div>
            </div>

            <Button asChild variant="ghost" size="sm">
              <Link href="/questions?subject=all">
                All Questions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {summary.subjects.map((sub) => {
              const style = getSubjectStyle(sub.name);
              return (
                <Link
                  key={sub.name}
                  href={`/questions?subject=${encodeURIComponent(sub.name)}`}
                  className="group rounded-lg border border-border bg-background/70 p-3 transition-colors hover:border-primary/60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="line-clamp-1 text-xs font-medium text-foreground transition-colors group-hover:text-primary">
                      {sub.name}
                    </p>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-muted-foreground">
                      {sub.pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className={cn("h-full transition-all duration-300", style.barClass)}
                      style={{ width: `${sub.pct}%` }}
                    />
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
