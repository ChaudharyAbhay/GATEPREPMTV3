"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Flame, Layers } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSubjectStyle } from "@/lib/subject-theme";
import type { StudyTrendsSummary } from "@/lib/study-trends";
import { cn } from "@/lib/utils";

interface TrendsClientProps {
  trends: StudyTrendsSummary;
}

export function TrendsClient({ trends }: TrendsClientProps) {
  const [windowMode, setWindowMode] = useState<"all" | "recent">("recent");

  const maxSubjectMarks = Math.max(
    1,
    ...trends.subjects.map((s) =>
      windowMode === "recent" ? s.recentMarks : s.totalMarks
    )
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="border-b border-border pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="h-4 w-4 text-primary" />
                Subject Weightage ({windowMode === "recent" ? "2021–2026" : trends.yearSpanLabel})
              </CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">
                Computed directly from{" "}
                <strong className="text-foreground">
                  {windowMode === "recent"
                    ? `${trends.recentTotalQuestions} recent`
                    : `${trends.totalQuestions} total`}
                </strong>{" "}
                imported GATE MT PYQs.
              </p>
            </div>

            <div className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setWindowMode("recent")}
                className={cn(
                  "rounded-md px-3 py-1 font-medium transition-colors cursor-pointer",
                  windowMode === "recent"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Recent (2021–2026)
              </button>
              <button
                type="button"
                onClick={() => setWindowMode("all")}
                className={cn(
                  "rounded-md px-3 py-1 font-medium transition-colors cursor-pointer",
                  windowMode === "all"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                All Years (2007–2026)
              </button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 pt-5">
          {trends.subjects.map((sub) => {
            const marks = windowMode === "recent" ? sub.recentMarks : sub.totalMarks;
            const qs = windowMode === "recent" ? sub.recentQuestions : sub.totalQuestions;
            const share = windowMode === "recent" ? sub.recentSharePct : sub.sharePct;
            const barWidth = Math.max(4, Math.round((marks / maxSubjectMarks) * 100));
            const style = getSubjectStyle(sub.subject);

            return (
              <div key={sub.subject} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/questions?subject=${encodeURIComponent(sub.subject)}`}
                      className="font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      {sub.subject}
                    </Link>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {share}% marks
                    </Badge>
                  </div>
                  <span className="font-mono text-muted-foreground">
                    {marks} marks · {qs} Qs
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className={cn("h-full rounded-full transition-all duration-300", style.barClass)}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="border-b border-border pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Flame className="h-4 w-4 text-amber-500" />
              Top High-Yield Topics (By Marks)
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-2">
              {trends.topTopicsOverall.slice(0, 12).map((t, i) => (
                <Link
                  key={`${t.subject}-${t.topic}`}
                  href={`/questions?subject=${encodeURIComponent(t.subject)}&q=${encodeURIComponent(t.topic)}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/15 px-3 py-2 text-xs transition-colors hover:border-primary/50 hover:bg-card"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      <span className="mr-1.5 font-mono text-muted-foreground">
                        #{i + 1}
                      </span>
                      {t.topic}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {t.subject}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge variant="secondary" className="font-mono text-[10px]">
                      {t.marks}M · {t.count}Q
                    </Badge>
                    <ArrowRight className="h-3.5 w-3.5 text-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Layers className="h-4 w-4 text-primary" />
              Recent Paper Format Mix (MCQ / MSQ / NAT)
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {trends.recentMix.map((yr) => (
              <div
                key={yr.year}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-muted/20 px-3.5 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2">
                  <Link
                    href={`/papers/${yr.year}`}
                    className="font-mono text-sm font-semibold text-foreground hover:text-primary"
                  >
                    GATE {yr.year}
                  </Link>
                  <span className="text-muted-foreground">({yr.total} Qs)</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px]">
                  <Badge variant="outline">MCQ {yr.mcq}</Badge>
                  <Badge variant="info">MSQ {yr.msq}</Badge>
                  <Badge variant="secondary">NAT {yr.nat}</Badge>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <Button asChild variant="outline" size="sm" className="w-full">
                <Link href="/mock-tests">
                  Practice 65-Question Full-Length Mocks
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
