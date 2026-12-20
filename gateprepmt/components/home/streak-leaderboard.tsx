"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Crown, Flame, Medal, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/components/auth/auth-provider";
import type { LeaderboardEntry } from "@/app/api/leaderboard/route";

export function StreakLeaderboard() {
  const { user, profile } = useAuth();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/leaderboard")
      .then((res) => res.json())
      .then((payload: { entries?: LeaderboardEntry[] }) => {
        if (!active) return;
        if (Array.isArray(payload.entries)) {
          setEntries(payload.entries);
        }
      })
      .catch(() => {
        // Non-blocking fallback
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleEntries = showAll ? entries : entries.slice(0, 5);
  const selfName = profile?.full_name?.trim().toLowerCase() ?? "";

  return (
    <Card className="border-border/85 bg-card/90 shadow-xs">
      <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="gap-1 border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-400"
            >
              <Flame className="h-3 w-3" />
              Homepage Exclusive
            </Badge>
            <Badge variant="secondary" className="font-mono text-[11px]">
              Live Cohort Streaks
            </Badge>
          </div>
          <CardTitle className="text-lg sm:text-xl">
            Streak Leaderboard
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Top daily preparation streaks across GATE MT aspirants (5 PYQs or 1 test/day).
          </CardDescription>
        </div>

        <Button asChild size="sm" variant="outline" className="shrink-0 gap-1.5">
          <Link href="/cohort">
            <Users className="h-3.5 w-3.5" />
            View Cohort Table
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="pt-0">
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="h-12 w-full animate-pulse rounded-xl bg-muted/45"
              />
            ))}
          </div>
        ) : visibleEntries.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-xs text-muted-foreground sm:text-sm">
            No synced streaks on the board yet. Sign in, solve 5 PYQs or complete a test, and claim the #1 spot!
          </div>
        ) : (
          <div className="space-y-2">
            {visibleEntries.map((row) => {
              const isLikelySelf =
                Boolean(user) &&
                selfName.length > 0 &&
                row.display_name.trim().toLowerCase() === selfName &&
                row.target_year === profile?.target_year;

              return (
                <div
                  key={`${row.rank_pos}-${row.display_name}-${row.target_year}`}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                    isLikelySelf
                      ? "border-primary/45 bg-primary/8"
                      : "border-border/80 bg-muted/20"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card font-mono text-xs font-bold">
                      {row.rank_pos === 1 ? (
                        <Crown className="h-4 w-4 text-amber-500" />
                      ) : row.rank_pos === 2 ? (
                        <Medal className="h-4 w-4 text-slate-400" />
                      ) : row.rank_pos === 3 ? (
                        <Medal className="h-4 w-4 text-amber-700 dark:text-amber-500" />
                      ) : (
                        `#${row.rank_pos}`
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-foreground">
                          {row.display_name}
                        </span>
                        {isLikelySelf && (
                          <Badge
                            variant="info"
                            className="h-4 px-1.5 text-[10px]"
                          >
                            You
                          </Badge>
                        )}
                        <span className="hidden rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
                          GATE {row.target_year}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {row.pyqs_attempted} PYQs · {row.papers_attempted} tests · Best {row.best_streak}d
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    {row.completed_today && (
                      <span
                        title="Completed today's goal"
                        className="hidden items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 sm:inline-flex"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        Today
                      </span>
                    )}
                    <div className="flex items-center gap-1 rounded-lg border border-amber-500/35 bg-amber-500/12 px-2.5 py-1 font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                      <span aria-hidden="true">🔥</span>
                      <span>{row.current_streak}d</span>
                    </div>
                  </div>
                </div>
              );
            })}

            {entries.length > 5 && (
              <div className="pt-1 text-center">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  {showAll ? "Show Top 5" : `Show Top ${entries.length}`}
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
