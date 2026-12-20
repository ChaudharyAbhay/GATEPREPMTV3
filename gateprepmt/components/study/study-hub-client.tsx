"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Atom,
  BarChart3,
  CheckCircle2,
  Compass,
  Flame,
  Hammer,
  Layers,
  Shield,
  Sigma,
  Sparkles,
  Table2,
  Trophy,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSubjectStyle } from "@/lib/subject-theme";
import {
  computeMetallurgistRank,
  useStudyTrailProgress,
} from "@/lib/study-progress-store";
import { STUDY_TRAILS, getTotalTrailXp } from "@/lib/study-trails";
import type { SubjectTrail } from "@/lib/study-trails-types";

interface StudyHubClientProps {
  formulaCount: number;
  flashcardCount: number;
  natTrapCount: number;
  totalPyqsAnalyzed: number;
}

const TRAIL_ICONS: Record<
  SubjectTrail["slug"],
  React.ComponentType<{ className?: string }>
> = {
  "physical-metallurgy": Atom,
  thermodynamics: Flame,
  "extractive-metallurgy": Zap,
  "mechanical-metallurgy": Shield,
  "manufacturing-processes": Hammer,
  "math-aptitude": Sigma,
};

export function StudyHubClient({
  formulaCount,
  flashcardCount,
  natTrapCount,
  totalPyqsAnalyzed,
}: StudyHubClientProps) {
  const progress = useStudyTrailProgress();
  const completedSet = useMemo(
    () => new Set(progress.completedNodeIds),
    [progress.completedNodeIds]
  );

  const summary = useMemo(() => {
    let totalNodes = 0;
    let clearedNodes = 0;
    let earnedXp = 0;
    let summitedTrails = 0;

    for (const trail of STUDY_TRAILS) {
      let trailDone = 0;
      for (const node of trail.nodes) {
        totalNodes += 1;
        if (completedSet.has(node.id)) {
          clearedNodes += 1;
          trailDone += 1;
          earnedXp += node.xp;
        }
      }
      if (trailDone === trail.nodes.length) {
        summitedTrails += 1;
      }
    }

    const totalXp = getTotalTrailXp();
    const rank = computeMetallurgistRank(earnedXp);
    const overallPct =
      totalNodes > 0 ? Math.round((clearedNodes / totalNodes) * 100) : 0;

    // Pick smart resume trail
    const visitedTrail = progress.lastVisitedSlug
      ? STUDY_TRAILS.find((t) => t.slug === progress.lastVisitedSlug)
      : undefined;
    const firstIncomplete = STUDY_TRAILS.find((t) =>
      t.nodes.some((n) => !completedSet.has(n.id))
    );
    const resumeTrail = visitedTrail ?? firstIncomplete ?? STUDY_TRAILS[0];
    const resumeNode =
      resumeTrail.nodes.find((n) => !completedSet.has(n.id)) ??
      resumeTrail.nodes[0];

    return {
      totalNodes,
      clearedNodes,
      earnedXp,
      totalXp,
      summitedTrails,
      rank,
      overallPct,
      resumeTrail,
      resumeNode,
    };
  }, [completedSet, progress.lastVisitedSlug]);

  const toolkitItems = [
    {
      href: "/study/formulas",
      title: "Formula Vault",
      meta: `${formulaCount} Equations`,
      icon: Sigma,
    },
    {
      href: "/study/concepts",
      title: "Diagram Lab",
      meta: "5 Interactive Tools",
      icon: Compass,
    },
    {
      href: "/study/flashcards",
      title: "Flashcards",
      meta: `${flashcardCount} Active Cards`,
      icon: Layers,
    },
    {
      href: "/study/trends",
      title: "PYQ Weightage",
      meta: `${totalPyqsAnalyzed} PYQs`,
      icon: BarChart3,
    },
    {
      href: "/study/reference",
      title: "Cheat Tables & Traps",
      meta: `${natTrapCount} NAT Traps`,
      icon: Table2,
    },
    {
      href: "/questions?subject=all&progress=incorrect",
      title: "Mistake Notebook",
      meta: "Targeted Revision",
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Expedition Command Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card/85 p-6 shadow-xs backdrop-blur-md sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="info" className="gap-1.5 font-medium">
                <Sparkles className="h-3 w-3" />
                Guided Subject Climbs · All Trails Open
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px]">
                Lvl {summary.rank.level} · {summary.rank.title}
              </Badge>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              GATE MT Study Expeditions
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Climb step-by-step syllabus trails across all 6 GATE Metallurgical Engineering domains—packed with interactive phase &amp; Ellingham labs, KaTeX derivations, NAT traps, and instant checkpoint drills.
            </p>

            {/* Rank XP Progress */}
            <div className="max-w-md space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">
                  {summary.earnedXp} XP earned
                </span>
                <span className="text-muted-foreground">
                  {summary.rank.nextTitle
                    ? `${summary.rank.nextMinXp! - summary.earnedXp} XP to ${summary.rank.nextTitle}`
                    : "Top Rank Achieved"}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${summary.rank.progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right HUD Stats + Resume Action */}
          <div className="flex flex-col gap-3 sm:min-w-[290px]">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-border bg-muted/40 px-3 py-2.5 text-center">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Mastery
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-foreground">
                  {summary.overallPct}%
                </p>
              </div>
              <div className="rounded-xl border border-border bg-muted/40 px-3 py-2.5 text-center">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Milestones
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-foreground">
                  {summary.clearedNodes}/{summary.totalNodes}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-muted/40 px-3 py-2.5 text-center">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Summits
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-amber-500">
                  {summary.summitedTrails}/{STUDY_TRAILS.length}
                </p>
              </div>
            </div>

            <Button asChild size="lg" className="w-full justify-between gap-2">
              <Link
                href={`/study/trail/${summary.resumeTrail.slug}?node=${summary.resumeNode.id}`}
              >
                <span className="truncate text-left">
                  Continue: {summary.resumeTrail.shortTitle} · {summary.resumeNode.title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 6 Subject Trail Worlds Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              Choose a Subject Trail
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Every trail is freely open from Foundation to Summit Boss—jump into whichever topic needs marks next.
            </p>
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            {summary.totalNodes} Interactive Milestones · 100% Browser Stored
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STUDY_TRAILS.map((trail) => {
            const Icon = TRAIL_ICONS[trail.slug];
            const style = getSubjectStyle(trail.subjectKey);
            const clearedCount = trail.nodes.filter((n) =>
              completedSet.has(n.id)
            ).length;
            const totalCount = trail.nodes.length;
            const pct = Math.round((clearedCount / totalCount) * 100);
            const summited = clearedCount === totalCount;
            const earnedTrailXp = trail.nodes.reduce(
              (acc, n) => acc + (completedSet.has(n.id) ? n.xp : 0),
              0
            );
            const nextNode =
              trail.nodes.find((n) => !completedSet.has(n.id)) ??
              trail.nodes[trail.nodes.length - 1];
            const labCount = trail.nodes.filter((n) => Boolean(n.diagramKey)).length;

            return (
              <Card
                key={trail.slug}
                className="group flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-md"
              >
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${style.iconBoxClass}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {trail.codename}
                        </p>
                        <Badge
                          variant="outline"
                          className={`mt-0.5 text-[11px] ${style.badgeClass}`}
                        >
                          {trail.gateMarks}
                        </Badge>
                      </div>
                    </div>

                    {summited ? (
                      <Badge className="gap-1 bg-amber-500/15 text-amber-500 border-amber-500/30 hover:bg-amber-500/20">
                        <Trophy className="h-3 w-3" />
                        Summited
                      </Badge>
                    ) : (
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {earnedTrailXp} XP
                      </span>
                    )}
                  </div>

                  <div>
                    <CardTitle className="text-lg transition-colors group-hover:text-primary">
                      {trail.title}
                    </CardTitle>
                    <CardDescription className="mt-1 text-xs leading-relaxed sm:text-sm">
                      {trail.tagline}
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 pt-0">
                  {/* Connected 8-Node Mini Trail Spine */}
                  <div className="rounded-xl border border-border/80 bg-muted/30 p-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">
                        {clearedCount} / {totalCount} Milestones
                      </span>
                      <span className="font-mono text-muted-foreground">
                        {pct}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-1">
                      {trail.nodes.map((node, idx) => {
                        const done = completedSet.has(node.id);
                        return (
                          <React.Fragment key={node.id}>
                            <div
                              title={`${node.order}. ${node.title}`}
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                                done
                                  ? `${style.barClass} text-white`
                                  : "border border-border bg-card text-muted-foreground"
                              }`}
                            >
                              {done ? (
                                <CheckCircle2 className="h-3 w-3" />
                              ) : (
                                node.order
                              )}
                            </div>
                            {idx < trail.nodes.length - 1 && (
                              <div
                                className={`h-0.5 flex-1 rounded-full ${
                                  done ? style.barClass : "bg-border"
                                }`}
                              />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-muted-foreground">
                      <span className="truncate">
                        {summited
                          ? `Summit: ${trail.summitName}`
                          : `Next: ${nextNode.title}`}
                      </span>
                      {labCount > 0 && (
                        <span className="shrink-0 font-medium text-primary">
                          {labCount} Live {labCount === 1 ? "Lab" : "Labs"}
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    asChild
                    className="w-full justify-between"
                    variant={summited ? "outline" : "default"}
                  >
                    <Link href={`/study/trail/${trail.slug}`}>
                      <span>
                        {summited
                          ? "Revisit Trail"
                          : clearedCount > 0
                            ? "Continue Climb"
                            : "Start Climb"}
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Subordinate Quick Reference & Utility Toolkit */}
      <section className="rounded-2xl border border-border bg-card/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-foreground">
              Supporting Study Toolkit
            </h2>
            <p className="text-xs text-muted-foreground">
              Standalone equation sheets, live diagram labs, flashcards, PYQ trends, and mistake notebook.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {toolkitItems.map((item) => {
            const ItemIcon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-xl border border-border bg-muted/25 p-3.5 transition-all hover:border-primary/40 hover:bg-muted/50"
              >
                <div className="flex items-center justify-between">
                  <ItemIcon className="h-4 w-4 text-primary" />
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <div className="mt-3">
                  <p className="text-xs font-semibold text-foreground sm:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {item.meta}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
