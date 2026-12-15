"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flame,
  HelpCircle,
  ShieldAlert,
  Trophy,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DAILY_PYQ_GOAL, useStreak } from "@/lib/streak-store";
import { cn } from "@/lib/utils";

interface StreakWidgetProps {
  mode?: "compact" | "full";
  className?: string;
}

function StreakRulesGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        "grid gap-2.5 text-xs",
        compact ? "grid-cols-1" : "sm:grid-cols-3"
      )}
    >
      <div className="rounded-lg border border-border bg-background/80 p-3 space-y-1">
        <p className="flex items-center gap-1.5 font-semibold text-foreground">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
          1. How to Maintain It
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Solve at least <strong className="text-foreground">{DAILY_PYQ_GOAL} unique PYQs</strong> in a day{" "}
          <strong className="text-foreground">OR</strong> submit <strong className="text-foreground">1 PYP / Mock Test</strong> to earn +1 day.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-background/80 p-3 space-y-1">
        <p className="flex items-center gap-1.5 font-semibold text-foreground">
          <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
          2. Daily Reset Window
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Your daily progress counter (<span className="font-mono">0/{DAILY_PYQ_GOAL}</span> PYQs &amp; tests) resets every night at{" "}
          <strong className="text-foreground">12:00 AM</strong> local time.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-background/80 p-3 space-y-1">
        <p className="flex items-center gap-1.5 font-semibold text-foreground">
          <ShieldAlert className="h-3.5 w-3.5 text-amber-500 shrink-0" />
          3. When It Breaks
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Missing an entire calendar day (no test &amp; fewer than {DAILY_PYQ_GOAL} PYQs before midnight) resets your current streak to{" "}
          <strong className="text-foreground">0</strong>. Your <strong className="text-foreground">Best Streak</strong> stays saved.
        </p>
      </div>
    </div>
  );
}

export function StreakWidget({
  mode = "compact",
  className,
}: StreakWidgetProps) {
  const streak = useStreak();
  const [rulesOpen, setRulesOpen] = useState(false);

  const pyqPct = Math.min(
    100,
    Math.round((streak.todayPyqs / streak.pyqGoal) * 100)
  );
  const effectivePct = streak.completedToday ? 100 : pyqPct;

  if (mode === "compact") {
    return (
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/80 px-4 py-3 shadow-xs",
          className
        )}
      >
        <div className="flex flex-wrap items-center gap-3">
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
              streak.completedToday
                ? "border-amber-300 bg-amber-500/15 text-amber-600 dark:border-amber-700/60 dark:text-amber-400"
                : streak.currentStreak > 0
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-border bg-muted text-muted-foreground"
            )}
          >
            <Flame className="h-4.5 w-4.5" />
          </div>

          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-bold text-foreground">
                {streak.currentStreak}-Day Streak
              </span>
              {streak.completedToday ? (
                <Badge variant="success" className="text-[10px]">
                  Done Today
                </Badge>
              ) : streak.isAtRisk ? (
                <Badge variant="warning" className="text-[10px]">
                  At Risk · {streak.remainingPyqs} PYQ{streak.remainingPyqs === 1 ? "" : "s"} left
                </Badge>
              ) : (
                <Badge variant="secondary" className="font-mono text-[10px]">
                  Today: {Math.min(streak.todayPyqs, streak.pyqGoal)}/{streak.pyqGoal} PYQs
                </Badge>
              )}
            </div>
            <p className="text-[11px] text-muted-foreground">
              {streak.completedToday
                ? `Today's goal complete (${streak.todayPyqs} PYQs${
                    streak.todayTests > 0 ? ` · ${streak.todayTests} test` : ""
                  }) · Best: ${streak.bestStreak}d`
                : `Solve ${streak.remainingPyqs} more PYQ${
                    streak.remainingPyqs === 1 ? "" : "s"
                  } or submit 1 mock/paper today · Best: ${streak.bestStreak}d`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden w-28 sm:block">
            <Progress value={effectivePct} className="h-1.5" />
          </div>

          <Dialog open={rulesOpen} onOpenChange={setRulesOpen}>
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                Streak Rules
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-amber-500" />
                  How Your Daily Study Streak Works
                </DialogTitle>
                <DialogDescription>
                  Build consistency every day with either quick PYQ practice or a full timed test.
                </DialogDescription>
              </DialogHeader>
              <StreakRulesGrid compact />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  }

  return (
    <Card className={cn("overflow-hidden border-border", className)}>
      <CardHeader className="border-b border-border bg-gradient-to-r from-amber-500/10 via-card to-primary/5 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                streak.completedToday
                  ? "border-amber-400/60 bg-amber-500/15 text-amber-600 dark:text-amber-400"
                  : "border-border bg-muted/60 text-muted-foreground"
              )}
            >
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base sm:text-lg">
                  Daily Study Streak
                </CardTitle>
                <Badge
                  variant={
                    streak.completedToday
                      ? "success"
                      : streak.isAtRisk
                        ? "warning"
                        : "secondary"
                  }
                  className="text-[11px]"
                >
                  {streak.completedToday
                    ? "Completed Today"
                    : streak.isAtRisk
                      ? "At Risk Before Midnight"
                      : "Daily Goal Pending"}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Resets daily at midnight local time · Synced cleanly with your profile
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-[11px] text-muted-foreground">Current</p>
              <p className="font-mono text-2xl font-bold text-foreground">
                {streak.currentStreak}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  day{streak.currentStreak === 1 ? "" : "s"}
                </span>
              </p>
            </div>
            <div className="h-8 w-px bg-border" aria-hidden="true" />
            <div className="text-right">
              <p className="flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
                <Trophy className="h-3 w-3 text-amber-500" />
                Best
              </p>
              <p className="font-mono text-2xl font-bold text-foreground">
                {streak.bestStreak}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  day{streak.bestStreak === 1 ? "" : "s"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        {/* Daily Goal Progress Meter */}
        <div className="space-y-2 rounded-xl border border-border bg-muted/20 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-foreground">
              Today&apos;s Target:{" "}
              <span className="font-mono">
                {Math.min(streak.todayPyqs, streak.pyqGoal)}/{streak.pyqGoal} PYQs
              </span>{" "}
              <span className="text-muted-foreground">or</span>{" "}
              <span className="font-mono">
                {Math.min(streak.todayTests, 1)}/1 CBT Test
              </span>
            </span>
            <span className="font-mono text-xs font-semibold text-foreground">
              {streak.completedToday
                ? "100% Qualified"
                : `${effectivePct}%`}
            </span>
          </div>
          <Progress value={effectivePct} className="h-2" />
          {streak.isAtRisk && (
            <p className="flex items-center gap-1.5 text-xs text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              Solve {streak.remainingPyqs} more unique PYQ
              {streak.remainingPyqs === 1 ? "" : "s"} or complete 1 paper/mock before 12:00 AM to protect your{" "}
              {streak.currentStreak}-day streak.
            </p>
          )}
        </div>

        {/* Always-Visible Rules Guide */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Streak Rules &amp; Reset Policy
          </p>
          <StreakRulesGrid />
        </div>
      </CardContent>
    </Card>
  );
}
