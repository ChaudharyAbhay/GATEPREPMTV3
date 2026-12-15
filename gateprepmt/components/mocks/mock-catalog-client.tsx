"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  History,
  KeyRound,
  Layers,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BackToTop } from "@/components/ui/back-to-top";
import {
  deleteSubmittedResult,
  useActiveAttemptPaperIds,
  useSubmittedResults,
} from "@/lib/exam-storage";
import { formatMarks } from "@/lib/utils";
import type { MockDifficulty, PaperCategory, PaperMetadata } from "@/types/exam";

interface MockCatalogClientProps {
  mocks: PaperMetadata[];
}

type CategoryTab = "all" | "mock_full" | "mock_subject" | "mock_topic";

const PAGE_SIZE = 24;

function getDifficultyBadge(difficulty?: MockDifficulty) {
  switch (difficulty) {
    case "standard":
      return { label: "Standard GATE", variant: "secondary" as const };
    case "tough":
      return { label: "IIT Tough", variant: "warning" as const };
    case "rank_booster":
      return { label: "Rank Booster", variant: "destructive" as const };
    default:
      return null;
  }
}

function getCategoryBadge(category?: PaperCategory) {
  switch (category) {
    case "mock_full":
      return { label: "Full-Length (180m)", variant: "info" as const };
    case "mock_subject":
      return { label: "Subject Test (45m)", variant: "success" as const };
    case "mock_topic":
      return { label: "Topic Mini-Test (30m)", variant: "warning" as const };
    default:
      return { label: "Mock Test", variant: "secondary" as const };
  }
}

export function MockCatalogClient({ mocks }: MockCatalogClientProps) {
  const [tab, setTab] = useState<CategoryTab>("all");
  const [subject, setSubject] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const activeMockIds = useActiveAttemptPaperIds();
  const allSubmittedResults = useSubmittedResults();
  const mockResults = useMemo(
    () => allSubmittedResults.filter((r) => r.paper.id.startsWith("MOCK-")),
    [allSubmittedResults]
  );

  const counts = useMemo(
    () => ({
      all: mocks.length,
      full: mocks.filter((m) => m.category === "mock_full").length,
      subject: mocks.filter((m) => m.category === "mock_subject").length,
      topic: mocks.filter((m) => m.category === "mock_topic").length,
    }),
    [mocks]
  );

  const subjects = useMemo(() => {
    const s = new Set<string>();
    for (const m of mocks) {
      if (m.category !== "mock_full") {
        s.add(m.subject);
      }
    }
    return Array.from(s).sort();
  }, [mocks]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mocks.filter((m) => {
      if (tab !== "all" && m.category !== tab) return false;
      if (subject !== "all" && m.subject !== subject) return false;
      if (difficulty !== "all" && m.difficulty !== difficulty) return false;
      if (q) {
        const hay = `${m.id} ${m.title} ${m.subject} ${m.topicFocus ?? ""} ${m.difficulty ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [mocks, tab, subject, difficulty, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  const hasFilters = tab !== "all" || subject !== "all" || difficulty !== "all" || search.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* Compact Stats Overview */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-3.5 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Layers className="h-3.5 w-3.5 text-primary" />
            Full-Length Mocks
          </p>
          <p className="mt-1 font-mono text-xl font-semibold text-foreground">
            {counts.full}
          </p>
          <p className="text-[11px] text-muted-foreground">65 Qs · 100 Marks · 180m</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-3.5 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Target className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            Subject-Wise Tests
          </p>
          <p className="mt-1 font-mono text-xl font-semibold text-foreground">
            {counts.subject}
          </p>
          <p className="text-[11px] text-muted-foreground">15 Qs · 25 Marks · 45m</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-3.5 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            Topic Mini-Tests
          </p>
          <p className="mt-1 font-mono text-xl font-semibold text-foreground">
            {counts.topic}
          </p>
          <p className="text-[11px] text-muted-foreground">10 Qs · 16 Marks · 30m</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-3.5 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            Answer Keys &amp; Solutions
          </p>
          <p className="mt-1 font-mono text-xl font-semibold text-foreground">
            100%
          </p>
          <p className="text-[11px] text-muted-foreground">Verified across all {counts.all} mocks</p>
        </div>
      </div>

      {/* Recent Mock Attempts History */}
      {mockResults.length > 0 && (
        <Card className="shadow-xs">
          <CardHeader className="pb-3 border-b border-border">
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="h-4 w-4 text-primary" />
              Recent Mock Attempts
              <Badge variant="secondary" className="font-mono">
                {mockResults.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {mockResults.slice(0, 6).map((res) => (
                <div
                  key={res.attemptId}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-semibold text-foreground">
                        {res.paper.title}
                      </span>
                      <Badge variant="outline" className="shrink-0 font-mono text-[10px]">
                        {formatMarks(res.marksObtained)} / {res.maxMarks}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {res.attemptedQuestions}/{res.totalQuestions} attempted ·{" "}
                      {res.accuracyPercentage}% accuracy
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <Button asChild size="sm" variant="outline" className="h-7 px-2 text-xs">
                      <Link href={`/results/${res.attemptId}`}>
                        Review
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={() => {
                        deleteSubmittedResult(res.attemptId);
                        toast("Mock attempt removed from history");
                      }}
                      aria-label="Delete mock attempt history"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filter Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-xs">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs
            value={tab}
            onValueChange={(v) => {
              setTab(v as CategoryTab);
              setPage(1);
            }}
          >
            <TabsList className="flex-wrap h-auto">
              <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
              <TabsTrigger value="mock_full">Full-Length ({counts.full})</TabsTrigger>
              <TabsTrigger value="mock_subject">Subject-Wise ({counts.subject})</TabsTrigger>
              <TabsTrigger value="mock_topic">Topic Mini ({counts.topic})</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-56">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search mock # or topic..."
                className="pl-8"
              />
            </div>

            <Select
              value={subject}
              onValueChange={(v) => {
                setSubject(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-full sm:w-56" aria-label="Filter by subject">
                <SelectValue placeholder="All Subjects" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {subjects.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={difficulty}
              onValueChange={(v) => {
                setDifficulty(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-full sm:w-44" aria-label="Filter by difficulty">
                <SelectValue placeholder="All Difficulty Tiers" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Difficulty Tiers</SelectItem>
                <SelectItem value="standard">Standard GATE</SelectItem>
                <SelectItem value="tough">IIT Tough</SelectItem>
                <SelectItem value="rank_booster">Rank Booster</SelectItem>
              </SelectContent>
            </Select>

            {hasFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setTab("all");
                  setSubject("all");
                  setDifficulty("all");
                  setSearch("");
                  setPage(1);
                }}
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </Button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Showing{" "}
            <strong className="font-mono text-foreground">
              {filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filtered.length)}
            </strong>{" "}
            of <strong className="font-mono text-foreground">{filtered.length}</strong> mock tests
          </span>
          <span className="font-mono">
            Page {safePage} / {totalPages}
          </span>
        </div>
      </div>

      {/* Grid of Mock Cards */}
      {paginated.length === 0 ? (
        <Card className="border-dashed py-12 text-center">
          <CardContent className="space-y-3">
            <p className="text-sm font-medium text-foreground">
              No mock tests matched your current filters.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setTab("all");
                setSubject("all");
                setDifficulty("all");
                setSearch("");
                setPage(1);
              }}
            >
              Show All {counts.all} Mock Tests
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((mock) => {
            const cat = getCategoryBadge(mock.category);
            const diffBadge = getDifficultyBadge(mock.difficulty);
            const inProgress = activeMockIds.has(mock.id);
            return (
              <Card
                key={mock.id}
                className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <CardHeader className="pb-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-muted-foreground">
                      {mock.id}
                    </span>
                    <div className="flex flex-wrap items-center justify-end gap-1">
                      {inProgress && <Badge variant="warning">In Progress</Badge>}
                      {diffBadge && <Badge variant={diffBadge.variant}>{diffBadge.label}</Badge>}
                      <Badge variant={cat.variant}>{cat.label}</Badge>
                    </div>
                  </div>
                  <CardTitle className="text-base leading-snug">
                    {mock.title}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {mock.category === "mock_full"
                      ? "Full GATE MT Syllabus (GA + Core MT + Engg Math)"
                      : mock.topicFocus
                        ? `${mock.subject} · ${mock.topicFocus}`
                        : mock.subject}
                  </p>
                </CardHeader>

                <CardContent className="pb-4 space-y-2.5 text-xs">
                  <div className="grid grid-cols-3 gap-2 rounded-lg border border-border bg-muted/40 p-2.5">
                    <div>
                      <p className="flex items-center gap-1 text-muted-foreground">
                        <FileText className="h-3 w-3" />
                        Qs
                      </p>
                      <p className="mt-0.5 font-mono font-semibold text-foreground">
                        {mock.totalQuestions}
                      </p>
                    </div>
                    <div>
                      <p className="flex items-center gap-1 text-muted-foreground">
                        <Target className="h-3 w-3" />
                        Marks
                      </p>
                      <p className="mt-0.5 font-mono font-semibold text-foreground">
                        {mock.totalMarks}
                      </p>
                    </div>
                    <div>
                      <p className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        Time
                      </p>
                      <p className="mt-0.5 font-mono font-semibold text-foreground">
                        {mock.durationMinutes}m
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px] text-emerald-700 dark:text-emerald-400">
                    <span className="flex items-center gap-1.5">
                      <KeyRound className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>
                          {mock.verifiedKeysCount ?? mock.totalQuestions}/{mock.totalQuestions}
                        </strong>{" "}
                        verified keys
                      </span>
                    </span>
                    {typeof mock.diagramCount === "number" && mock.diagramCount > 0 && (
                      <span className="font-mono text-muted-foreground">
                        {mock.diagramCount} diagram{mock.diagramCount > 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                </CardContent>

                <CardFooter className="flex items-center gap-2 pt-0">
                  <Button asChild size="sm" className="flex-1">
                    <Link href={`/mock-tests/${mock.id}/test`}>
                      {inProgress ? (
                        <>
                          <RotateCcw className="h-3.5 w-3.5" />
                          Resume Mock
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          Start Mock
                        </>
                      )}
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/mock-tests/${mock.id}`}>Instructions</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <span className="px-3 font-mono text-xs text-muted-foreground">
            Page {safePage} of {totalPages}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      <BackToTop />
    </div>
  );
}
