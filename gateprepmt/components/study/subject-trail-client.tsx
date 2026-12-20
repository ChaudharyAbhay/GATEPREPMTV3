"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Mountain,
  RotateCcw,
  Sigma,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MathRenderer } from "@/components/questions/math-renderer";
import {
  EllinghamExplorer,
  FeCPhaseExplorer,
  MohrYieldExplorer,
  TttDiagramExplorer,
  XrdLatticeExplorer,
} from "@/components/study/study-diagrams";
import { getSubjectStyle } from "@/lib/subject-theme";
import {
  markTrailNodeVisited,
  recordTrailCheckpoint,
  setTrailNodeCompleted,
  useStudyTrailProgress,
} from "@/lib/study-progress-store";
import { STUDY_TRAILS } from "@/lib/study-trails";
import type {
  SubjectTrail,
  TrailDiagramKey,
  TrailNode,
  TrailNodeTier,
} from "@/lib/study-trails-types";

interface SubjectTrailClientProps {
  trail: SubjectTrail;
}

const LANE_X = [24, 46, 58, 46, 24, 38, 56, 40] as const;
const ROW_HEIGHT = 96;

function renderDiagram(key: TrailDiagramKey) {
  switch (key) {
    case "fec":
      return <FeCPhaseExplorer />;
    case "ellingham":
      return <EllinghamExplorer />;
    case "ttt":
      return <TttDiagramExplorer />;
    case "mohr":
      return <MohrYieldExplorer />;
    case "xrd":
      return <XrdLatticeExplorer />;
  }
}

function getTierBadgeVariant(
  tier: TrailNodeTier
): "default" | "secondary" | "info" | "warning" | "outline" {
  switch (tier) {
    case "Interactive Lab":
      return "info";
    case "Trap Drill":
      return "warning";
    case "Summit Boss":
      return "default";
    default:
      return "secondary";
  }
}

function getNodeIcon(node: TrailNode, isDone: boolean) {
  if (isDone) return CheckCircle2;
  if (node.tier === "Summit Boss") return Trophy;
  if (node.tier === "Interactive Lab") return Compass;
  if (node.tier === "Trap Drill") return AlertTriangle;
  return Mountain;
}

export function SubjectTrailClient({ trail }: SubjectTrailClientProps) {
  const searchParams = useSearchParams();
  const requestedNodeId = searchParams.get("node");
  const progress = useStudyTrailProgress();
  const workspaceRef = useRef<HTMLDivElement | null>(null);

  const completedSet = useMemo(
    () => new Set(progress.completedNodeIds),
    [progress.completedNodeIds]
  );

  const defaultNodeId = useMemo(() => {
    if (
      requestedNodeId &&
      trail.nodes.some((n) => n.id === requestedNodeId)
    ) {
      return requestedNodeId;
    }
    const firstPending = trail.nodes.find((n) => !completedSet.has(n.id));
    return firstPending?.id ?? trail.nodes[0].id;
  }, [completedSet, requestedNodeId, trail.nodes]);

  const [manualNodeId, setManualNodeId] = useState<string | null>(null);
  const [answersByNode, setAnswersByNode] = useState<
    Record<string, Record<string, number>>
  >({});

  const selectedNodeId =
    manualNodeId && trail.nodes.some((n) => n.id === manualNodeId)
      ? manualNodeId
      : defaultNodeId;

  const activeNode = useMemo(
    () =>
      trail.nodes.find((n) => n.id === selectedNodeId) ?? trail.nodes[0],
    [selectedNodeId, trail.nodes]
  );

  const activeIdx = trail.nodes.findIndex((n) => n.id === activeNode.id);
  const style = getSubjectStyle(trail.subjectKey);

  const clearedCount = trail.nodes.filter((n) =>
    completedSet.has(n.id)
  ).length;
  const totalCount = trail.nodes.length;
  const masteryPct = Math.round((clearedCount / totalCount) * 100);
  const earnedXp = trail.nodes.reduce(
    (sum, n) => sum + (completedSet.has(n.id) ? n.xp : 0),
    0
  );
  const totalXp = trail.nodes.reduce((sum, n) => sum + n.xp, 0);
  const summited = clearedCount === totalCount;

  const isActiveDone = completedSet.has(activeNode.id);
  const nodeAnswers = answersByNode[activeNode.id] ?? {};

  const handleSelectNode = (node: TrailNode, scrollToWorkspace = false) => {
    setManualNodeId(node.id);
    markTrailNodeVisited(trail.slug, node.id);
    if (
      scrollToWorkspace &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024
    ) {
      workspaceRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    const nextNodeAnswers = {
      ...nodeAnswers,
      [questionId]: optionIdx,
    };
    setAnswersByNode((prev) => ({
      ...prev,
      [activeNode.id]: nextNodeAnswers,
    }));

    const answeredAll = activeNode.checkpoints.every(
      (q) => typeof nextNodeAnswers[q.id] === "number"
    );
    if (answeredAll) {
      const score = activeNode.checkpoints.reduce(
        (acc, q) =>
          acc + (nextNodeAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      recordTrailCheckpoint(
        activeNode.id,
        score,
        activeNode.checkpoints.length,
        trail.slug
      );
    }
  };

  const handleResetQuiz = () => {
    setAnswersByNode((prev) => {
      const copy = { ...prev };
      delete copy[activeNode.id];
      return copy;
    });
  };

  // Build SVG path connecting all 8 orb centers cleanly
  const svgHeight = totalCount * ROW_HEIGHT;
  const fullPathD = useMemo(() => {
    return trail.nodes
      .map((_, i) => {
        const x = LANE_X[i % LANE_X.length];
        const y = i * ROW_HEIGHT + ROW_HEIGHT / 2;
        if (i === 0) return `M ${x} ${y}`;
        const prevX = LANE_X[(i - 1) % LANE_X.length];
        const prevY = (i - 1) * ROW_HEIGHT + ROW_HEIGHT / 2;
        const midY = (prevY + y) / 2;
        return `C ${prevX} ${midY}, ${x} ${midY}, ${x} ${y}`;
      })
      .join(" ");
  }, [trail.nodes]);

  const answeredCount = activeNode.checkpoints.filter(
    (q) => typeof nodeAnswers[q.id] === "number"
  ).length;
  const correctCount = activeNode.checkpoints.reduce(
    (acc, q) => acc + (nodeAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Trail Header Card */}
      <section className="rounded-2xl border border-border bg-card/85 p-5 shadow-xs backdrop-blur-md sm:p-6 space-y-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className={style.badgeClass}>
                {trail.codename}
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px]">
                {trail.gateMarks}
              </Badge>
              {summited && (
                <Badge className="gap-1 bg-amber-500/15 text-amber-500 border-amber-500/30">
                  <Trophy className="h-3 w-3" />
                  Summit Cleared
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {trail.title}
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {trail.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:min-w-[260px]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">
                {clearedCount} / {totalCount} Milestones ({masteryPct}%)
              </span>
              <span className="font-mono font-semibold text-primary">
                {earnedXp} / {totalXp} XP
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  summited ? "bg-amber-500" : style.barClass
                }`}
                style={{ width: `${masteryPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <Button asChild variant="outline" size="sm" className="gap-1.5">
                <Link href="/study">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  All Trails
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="gap-1.5">
                <Link
                  href={`/questions?subject=${encodeURIComponent(
                    activeNode.practiceSubject
                  )}`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Subject PYQs
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Subject Switcher */}
        <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
          {STUDY_TRAILS.map((item) => {
            const active = item.slug === trail.slug;
            return (
              <Link
                key={item.slug}
                href={`/study/trail/${item.slug}`}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.shortTitle}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Main Split: Winding Trail + Focused Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Winding Vertical Climb */}
        <section className="rounded-2xl border border-border bg-card/75 p-4 sm:p-5 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Winding Ascent
              </h2>
              <p className="text-xs text-muted-foreground">
                Click any milestone—all chapters open in any order
              </p>
            </div>
            <Badge variant="outline" className="font-mono text-[11px]">
              {trail.summitName}
            </Badge>
          </div>

          <div className="relative">
            {/* Curved SVG Spine */}
            <svg
              width="80"
              height={svgHeight}
              viewBox={`0 0 80 ${svgHeight}`}
              className="pointer-events-none absolute left-0 top-0 text-border"
              aria-hidden="true"
            >
              <path
                d={fullPathD}
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              {trail.nodes.map((node, i) => {
                if (i === 0) return null;
                const prevDone = completedSet.has(trail.nodes[i - 1].id);
                const currDone = completedSet.has(node.id);
                if (!prevDone && !currDone) return null;
                const x1 = LANE_X[(i - 1) % LANE_X.length];
                const y1 = (i - 1) * ROW_HEIGHT + ROW_HEIGHT / 2;
                const x2 = LANE_X[i % LANE_X.length];
                const y2 = i * ROW_HEIGHT + ROW_HEIGHT / 2;
                const midY = (y1 + y2) / 2;
                return (
                  <path
                    key={`seg-${node.id}`}
                    d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>

            {/* 8 Exact-Height Milestone Rows */}
            <div className="relative">
              {trail.nodes.map((node, idx) => {
                const isDone = completedSet.has(node.id);
                const isSelected = node.id === activeNode.id;
                const Icon = getNodeIcon(node, isDone);
                const orbLeft = LANE_X[idx % LANE_X.length];

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleSelectNode(node, true)}
                    style={{ height: `${ROW_HEIGHT}px` }}
                    className="group relative flex w-full items-center gap-3 text-left focus:outline-none"
                  >
                    {/* Weaving Orb Column */}
                    <div className="relative h-full w-20 shrink-0">
                      <span
                        style={{ left: `${orbLeft}px` }}
                        className={`absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-all duration-150 ${
                          isDone
                            ? `${style.barClass} border-transparent text-white shadow-sm`
                            : isSelected
                              ? "border-primary bg-primary/15 text-primary shadow-sm"
                              : "border-border bg-card text-muted-foreground group-hover:border-primary/50 group-hover:text-foreground"
                        } ${
                          isSelected
                            ? "ring-4 ring-primary/20 scale-105"
                            : ""
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    {/* Milestone Card */}
                    <div
                      className={`min-w-0 flex-1 rounded-xl border px-3.5 py-2.5 transition-all ${
                        isSelected
                          ? "border-primary/60 bg-primary/8 shadow-xs"
                          : "border-border bg-muted/25 group-hover:border-primary/35 group-hover:bg-muted/45"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-muted-foreground">
                          {node.order}. {node.tier} · {node.elevationLabel}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] font-semibold text-primary">
                          +{node.xp} XP
                        </span>
                      </div>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-foreground">
                        {node.title}
                      </span>
                      <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        <span className="truncate">{node.subtitle}</span>
                        {node.diagramKey && (
                          <span className="shrink-0 font-medium text-primary">
                            Lab
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right: Active Milestone Study, Lab & Checkpoint */}
        <div
          ref={workspaceRef}
          id="trail-workspace"
          className="space-y-5 lg:col-span-7 lg:sticky lg:top-20"
        >
          <Card className="border-border bg-card/90 backdrop-blur-md">
            <CardHeader className="border-b border-border/80 pb-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={getTierBadgeVariant(activeNode.tier)}>
                    Milestone {activeNode.order} · {activeNode.tier}
                  </Badge>
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {activeNode.elevationLabel}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {activeNode.estimatedMins} min
                  </span>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant={isActiveDone ? "secondary" : "default"}
                  onClick={() =>
                    setTrailNodeCompleted(
                      activeNode.id,
                      !isActiveDone,
                      trail.slug
                    )
                  }
                  className="gap-1.5"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isActiveDone
                    ? "Completed"
                    : `Complete (+${activeNode.xp} XP)`}
                </Button>
              </div>

              <div>
                <CardTitle className="text-xl leading-snug">
                  {activeNode.title}
                </CardTitle>
                <CardDescription className="mt-1 text-xs sm:text-sm">
                  {activeNode.subtitle}
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 pt-5">
              {/* 1. Core Concepts Breakdown */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  Core Concepts &amp; Derivations
                </div>
                <div className="space-y-2.5">
                  {activeNode.concepts.map((concept, idx) => (
                    <div
                      key={`${activeNode.id}-c-${idx}`}
                      className="rounded-xl border border-border/80 bg-muted/25 px-4 py-3 text-sm"
                    >
                      <MathRenderer text={concept} />
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Embedded Interactive Lab (when available) */}
              {activeNode.diagramKey && (
                <div className="space-y-3 rounded-2xl border border-primary/30 bg-primary/5 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                      <Flame className="h-3.5 w-3.5" />
                      {activeNode.diagramTitle ?? "Interactive Metallurgy Lab"}
                    </div>
                    <Badge variant="info" className="text-[11px]">
                      Hands-On Simulator
                    </Badge>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-border bg-card p-3">
                    {renderDiagram(activeNode.diagramKey)}
                  </div>
                </div>
              )}

              {/* 3. Anchor Formulas */}
              {activeNode.keyFormulas.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <Sigma className="h-3.5 w-3.5 text-primary" />
                    Anchor Equations
                  </div>
                  <div className="grid gap-3">
                    {activeNode.keyFormulas.map((eq, idx) => (
                      <div
                        key={`${activeNode.id}-eq-${idx}`}
                        className="rounded-xl border border-border bg-muted/20 p-3.5 space-y-1.5"
                      >
                        <div className="text-xs font-semibold text-foreground">
                          {eq.label}
                        </div>
                        <MathRenderer text={eq.latex} />
                        <div className="text-xs text-muted-foreground">
                          <MathRenderer text={eq.note} className="text-xs text-muted-foreground" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. NAT & Exam Trap Alert */}
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <AlertTriangle className="h-4 w-4" />
                  GATE NAT &amp; Conceptual Trap
                </div>
                <div className="text-xs sm:text-sm">
                  <MathRenderer text={activeNode.natTrap} />
                </div>
              </div>

              {/* 5. Checkpoint Mini-Quiz */}
              <div className="rounded-2xl border border-border bg-muted/20 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Milestone Checkpoint
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Score {activeNode.checkpoints.length}/{activeNode.checkpoints.length} to auto-clear this milestone &amp; earn +{activeNode.xp} XP
                    </p>
                  </div>
                  {answeredCount > 0 && (
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          correctCount === activeNode.checkpoints.length
                            ? "default"
                            : "secondary"
                        }
                        className="font-mono text-xs"
                      >
                        {correctCount}/{activeNode.checkpoints.length} Correct
                      </Badge>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={handleResetQuiz}
                        className="h-7 px-2 text-xs"
                      >
                        <RotateCcw className="mr-1 h-3 w-3" />
                        Retry
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  {activeNode.checkpoints.map((q, qIdx) => {
                    const chosen = nodeAnswers[q.id];
                    const hasAnswered = typeof chosen === "number";
                    const isRight = chosen === q.correctIndex;

                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-border bg-card p-3.5 space-y-3"
                      >
                        <div className="text-sm font-medium text-foreground">
                          <span className="mr-1.5 font-mono text-xs font-bold text-primary">
                            Q{qIdx + 1}.
                          </span>
                          <MathRenderer
                            text={q.prompt}
                            className="inline-block text-sm font-medium"
                          />
                        </div>

                        <div className="grid gap-2 sm:grid-cols-2">
                          {q.options.map((opt, optIdx) => {
                            const selected = chosen === optIdx;
                            const isCorrectOpt = optIdx === q.correctIndex;
                            let optClass =
                              "border-border bg-muted/25 hover:border-primary/45 hover:bg-muted/50";
                            if (hasAnswered) {
                              if (isCorrectOpt) {
                                optClass =
                                  "border-emerald-500/60 bg-emerald-500/12 text-foreground";
                              } else if (selected) {
                                optClass =
                                  "border-rose-500/60 bg-rose-500/12 text-foreground";
                              } else {
                                optClass = "border-border/60 opacity-65";
                              }
                            }

                            return (
                              <div
                                key={`${q.id}-opt-${optIdx}`}
                                role="button"
                                tabIndex={0}
                                onClick={() =>
                                  handleSelectOption(q.id, optIdx)
                                }
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    handleSelectOption(q.id, optIdx);
                                  }
                                }}
                                className={`flex cursor-pointer items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition-colors ${optClass}`}
                              >
                                <span className="mt-0.5 font-mono text-xs font-bold text-muted-foreground">
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <MathRenderer
                                  text={opt}
                                  className="text-xs sm:text-sm"
                                />
                              </div>
                            );
                          })}
                        </div>

                        {hasAnswered && (
                          <div
                            className={`rounded-lg px-3 py-2 text-xs ${
                              isRight
                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                : "bg-amber-500/10 text-amber-700 dark:text-amber-300"
                            }`}
                          >
                            <span className="font-semibold">
                              {isRight ? "Correct: " : "Explanation: "}
                            </span>
                            <MathRenderer
                              text={q.explanation}
                              className="inline text-xs"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer Milestone Navigation & PYQ Practice */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={activeIdx <= 0}
                  onClick={() => {
                    if (activeIdx > 0) {
                      handleSelectNode(trail.nodes[activeIdx - 1]);
                    }
                  }}
                >
                  <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                  Previous
                </Button>

                <Button asChild size="sm" variant="outline" className="gap-1.5">
                  <Link
                    href={`/questions?subject=${encodeURIComponent(
                      activeNode.practiceSubject
                    )}`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Practice {activeNode.practiceSubject} PYQs
                  </Link>
                </Button>

                <Button
                  type="button"
                  size="sm"
                  disabled={activeIdx >= trail.nodes.length - 1}
                  onClick={() => {
                    if (activeIdx < trail.nodes.length - 1) {
                      handleSelectNode(trail.nodes[activeIdx + 1]);
                    }
                  }}
                >
                  Next Milestone
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
