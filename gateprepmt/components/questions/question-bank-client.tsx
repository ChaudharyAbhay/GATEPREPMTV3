"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Calculator,
  Focus,
  List,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BackToTop } from "@/components/ui/back-to-top";
import { ScientificCalculator } from "@/components/cbt/scientific-calculator";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { ProgressRing } from "@/components/ui/progress-ring";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  QuestionFilters,
  type QuestionFilterState,
} from "@/components/questions/question-filters";
import { QuestionCard } from "@/components/questions/question-card";
import {
  SubjectSelector,
  type SubjectSummary,
} from "@/components/questions/subject-selector";
import {
  clearAllProgress,
  clearSubjectProgress,
  computeOverallProgress,
  useQuestionProgress,
} from "@/lib/progress-store";
import { useBookmarks } from "@/lib/bookmarks-store";
import { StreakWidget } from "@/components/streak/streak-widget";
import type { Question } from "@/types/exam";

interface QuestionBankClientProps {
  questions: Question[];
}

const INITIAL_FILTERS: QuestionFilterState = {
  search: "",
  year: "all",
  topic: "all",
  marks: "all",
  type: "all",
  progress: "all",
  sort: "year_desc",
};

const SUBJECT_DESCRIPTIONS: Record<string, string> = {
  "Physical Metallurgy":
    "Crystal structures, phase diagrams, diffusion, heat treatment, and phase transformations.",
  "Thermodynamics & Rate Processes":
    "Metallurgical thermodynamics, Ellingham diagrams, kinetics, heat & mass transfer.",
  "Extractive Metallurgy":
    "Mineral processing, ironmaking, steelmaking, and non-ferrous extraction.",
  "Mechanical Metallurgy":
    "Elasticity, plasticity, dislocations, strengthening, creep, fatigue, and fracture.",
  "Manufacturing Processes":
    "Casting, solidification, welding, metal forming, powder metallurgy, and NDT.",
  "Engineering Mathematics":
    "Linear algebra, calculus, differential equations, probability, and numerical methods.",
  "General Aptitude":
    "Verbal aptitude, quantitative reasoning, analytical puzzles, and data interpretation.",
  "Metallurgical Engineering":
    "Core metallurgy questions from visually archived GATE MT papers (2015, 2017, 2020).",
};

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

const PAGE_SIZE = 15;

function formatStopwatch(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function QuestionBankClient({ questions }: QuestionBankClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const progress = useQuestionProgress();
  const bookmarks = useBookmarks();
  const overall = useMemo(
    () => computeOverallProgress(questions, progress),
    [questions, progress]
  );

  const urlSubject = searchParams.get("subject");
  const urlQuery = searchParams.get("q") ?? "";
  const urlProgressParam = searchParams.get("progress");
  const validProgressModes = new Set<QuestionFilterState["progress"]>([
    "all",
    "unattempted",
    "attempted",
    "correct",
    "incorrect",
    "bookmarked",
  ]);
  const initialUrlProgress: QuestionFilterState["progress"] =
    urlProgressParam &&
    validProgressModes.has(urlProgressParam as QuestionFilterState["progress"])
      ? (urlProgressParam as QuestionFilterState["progress"])
      : "all";

  const validSubjects = useMemo(
    () => new Set(questions.map((q) => q.subject)),
    [questions]
  );
  const selectedSubject =
    urlSubject === "all" || (urlSubject && validSubjects.has(urlSubject))
      ? urlSubject
      : null;

  const [filters, setFilters] = useState<QuestionFilterState>(() => ({
    ...INITIAL_FILTERS,
    search: urlQuery,
    progress: initialUrlProgress,
  }));
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [calcOpen, setCalcOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "exam">("list");
  const [focusIdx, setFocusIdx] = useState(0);
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerPaused, setTimerPaused] = useState(false);

  const subjectSummaries = useMemo<SubjectSummary[]>(() => {
    const grouped = new Map<string, { count: number; topics: Set<string> }>();
    for (const q of questions) {
      const entry = grouped.get(q.subject) ?? { count: 0, topics: new Set() };
      entry.count += 1;
      entry.topics.add(q.topic);
      grouped.set(q.subject, entry);
    }

    return Array.from(grouped.entries())
      .sort(([a], [b]) => {
        const idxA = SUBJECT_ORDER.indexOf(a);
        const idxB = SUBJECT_ORDER.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
      })
      .map(([name, info]) => {
        const stats = overall.bySubject[name];
        return {
          id: name,
          label: name,
          description:
            SUBJECT_DESCRIPTIONS[name] ??
            `Practice previous-year GATE MT questions in ${name}.`,
          questionCount: info.count,
          topicCount: info.topics.size,
          attemptedCount: stats?.attempted ?? 0,
          correctCount: stats?.correct ?? 0,
          percentage: stats?.percentage ?? 0,
        };
      });
  }, [questions, overall.bySubject]);

  const totalTopics = useMemo(
    () => new Set(questions.map((q) => q.topic)).size,
    [questions]
  );

  const subjectQuestions = useMemo(() => {
    if (!selectedSubject || selectedSubject === "all") {
      return questions;
    }
    return questions.filter((q) => q.subject === selectedSubject);
  }, [questions, selectedSubject]);

  const years = useMemo(
    () =>
      Array.from(new Set(subjectQuestions.map((q) => q.year))).sort(
        (a, b) => b - a
      ),
    [subjectQuestions]
  );

  const topics = useMemo(
    () => Array.from(new Set(subjectQuestions.map((q) => q.topic))).sort(),
    [subjectQuestions]
  );

  const effectiveSearch =
    filters.search !== "" ? filters.search : urlQuery;

  const filtered = useMemo(() => {
    const query = effectiveSearch.trim().toLowerCase();

    const matched = subjectQuestions.filter((q) => {
      if (filters.year !== "all" && q.year !== Number(filters.year)) {
        return false;
      }
      if (filters.topic !== "all" && q.topic !== filters.topic) {
        return false;
      }
      if (filters.marks !== "all" && q.marks !== Number(filters.marks)) {
        return false;
      }
      if (filters.type !== "all" && q.type !== filters.type) {
        return false;
      }
      const rec = progress[q.id];
      if (filters.progress === "unattempted" && rec) return false;
      if (filters.progress === "attempted" && !rec) return false;
      if (filters.progress === "correct" && rec?.outcome !== "correct") {
        return false;
      }
      if (filters.progress === "incorrect" && rec?.outcome !== "incorrect") {
        return false;
      }
      if (filters.progress === "bookmarked" && !bookmarks.has(q.id)) {
        return false;
      }
      if (query) {
        const haystack = [
          q.id,
          q.subject,
          q.topic,
          q.content.text,
          ...(q.options?.map((o) => o.text) ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      switch (filters.sort) {
        case "year_asc":
          return a.year !== b.year ? a.year - b.year : a.number - b.number;
        case "marks_asc":
          return a.marks !== b.marks
            ? a.marks - b.marks
            : b.year - a.year || a.number - b.number;
        case "marks_desc":
          return a.marks !== b.marks
            ? b.marks - a.marks
            : b.year - a.year || a.number - b.number;
        case "year_desc":
        default:
          return b.year !== a.year ? b.year - a.year : a.number - b.number;
      }
    });
  }, [subjectQuestions, filters, effectiveSearch, progress, bookmarks]);

  const handleSelectSubject = (subjectId: string) => {
    setFilters(INITIAL_FILTERS);
    setVisibleCount(PAGE_SIZE);
    setFocusIdx(0);
    setElapsedSeconds(0);
    router.push(`/questions?subject=${encodeURIComponent(subjectId)}`);
  };

  const handleBackToSubjects = () => {
    setFilters(INITIAL_FILTERS);
    setVisibleCount(PAGE_SIZE);
    setFocusIdx(0);
    setElapsedSeconds(0);
    router.push("/questions");
  };

  const handleFiltersChange = (next: QuestionFilterState) => {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
    setFocusIdx(0);
    setElapsedSeconds(0);
  };

  const safeFocusIdx =
    filtered.length > 0 ? Math.min(focusIdx, filtered.length - 1) : 0;

  const goToFocusIdx = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= filtered.length) return;
      setFocusIdx(nextIdx);
      setElapsedSeconds(0);
      if (viewMode === "list") {
        if (nextIdx >= visibleCount) {
          setVisibleCount((c) => Math.max(c + PAGE_SIZE, nextIdx + 1));
        }
        const targetId = filtered[nextIdx]?.id;
        if (targetId) {
          window.requestAnimationFrame(() => {
            const el = document.querySelector(`[data-pyq-card="${targetId}"]`);
            if (el instanceof HTMLElement) {
              el.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          });
        }
      }
    },
    [filtered, viewMode, visibleCount]
  );

  useEffect(() => {
    if (selectedSubject === null || viewMode !== "exam" || timerPaused) {
      return;
    }
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setElapsedSeconds((s) => s + 1);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [selectedSubject, viewMode, timerPaused]);

  useEffect(() => {
    if (selectedSubject === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "c" || e.key === "C") {
        e.preventDefault();
        setCalcOpen((o) => !o);
        return;
      }

      if (calcOpen) return;

      if (e.key === "ArrowRight" || e.key === "n" || e.key === "N") {
        e.preventDefault();
        goToFocusIdx(safeFocusIdx + 1);
      } else if (e.key === "ArrowLeft" || e.key === "p" || e.key === "P") {
        e.preventDefault();
        goToFocusIdx(safeFocusIdx - 1);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        setViewMode((m) => (m === "exam" ? "list" : "exam"));
        setElapsedSeconds(0);
      } else {
        const activeId = filtered[safeFocusIdx]?.id;
        if (!activeId) return;
        if (e.key === "r" || e.key === "R") {
          e.preventDefault();
          const btn = document.querySelector(`[data-pyq-reveal="${activeId}"]`);
          if (btn instanceof HTMLElement) btn.click();
        } else if (e.key === "b" || e.key === "B") {
          e.preventDefault();
          const btn = document.querySelector(`[data-pyq-bookmark="${activeId}"]`);
          if (btn instanceof HTMLElement) btn.click();
        } else if (e.key === "d" || e.key === "D") {
          e.preventDefault();
          const btn = document.querySelector(`[data-pyq-done="${activeId}"]`);
          if (btn instanceof HTMLElement) btn.click();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedSubject, calcOpen, goToFocusIdx, safeFocusIdx, filtered]);

  if (selectedSubject === null) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <ProgressRing value={overall.completionPercentage} size={64} />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                Overall Question Bank Progress
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                {overall.attemptedCount} / {overall.totalQuestions} PYQs attempted
                {overall.accuracyPercentage !== null &&
                  ` · ${overall.accuracyPercentage}% accuracy`}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span>
                  Solved:{" "}
                  <strong className="font-mono text-emerald-600 dark:text-emerald-400">
                    {overall.correctCount}
                  </strong>
                </span>
                <span>
                  Incorrect:{" "}
                  <strong className="font-mono text-red-600 dark:text-red-400">
                    {overall.incorrectCount}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Bookmark className="h-3 w-3 text-amber-500" />
                  Bookmarked:{" "}
                  <strong className="font-mono text-foreground">
                    {bookmarks.size}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {overall.incorrectCount > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-xs border-red-500/30 text-red-600 hover:bg-red-500/10 dark:text-red-400"
                onClick={() => {
                  setFilters({ ...INITIAL_FILTERS, progress: "incorrect" });
                  setVisibleCount(PAGE_SIZE);
                  router.push("/questions?subject=all&progress=incorrect");
                }}
              >
                Mistake Notebook ({overall.incorrectCount})
              </Button>
            )}
            {bookmarks.size > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-xs border-amber-500/30 text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
                onClick={() => {
                  setFilters({ ...INITIAL_FILTERS, progress: "bookmarked" });
                  setVisibleCount(PAGE_SIZE);
                  router.push("/questions?subject=all&progress=bookmarked");
                }}
              >
                <Bookmark className="h-3.5 w-3.5" />
                Bookmarked ({bookmarks.size})
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => {
                setFilters({ ...INITIAL_FILTERS, progress: "unattempted" });
                setVisibleCount(PAGE_SIZE);
                router.push("/questions?subject=all&progress=unattempted");
              }}
            >
              Practice Unattempted
            </Button>
            {overall.attemptedCount > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="text-xs text-muted-foreground"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Reset All Progress
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reset all practice progress?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This clears your saved question progress across all subjects.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => {
                        clearAllProgress();
                        toast("All question progress reset");
                      }}
                    >
                      Reset All
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>

        <StreakWidget mode="compact" />

        <SubjectSelector
          subjects={subjectSummaries}
          totalQuestions={questions.length}
          totalTopics={totalTopics}
          totalAttempted={overall.attemptedCount}
          totalCorrect={overall.correctCount}
          totalPercentage={overall.completionPercentage}
          onSelect={handleSelectSubject}
        />
      </div>
    );
  }

  const activeSubjectLabel =
    selectedSubject === "all" ? "All Subjects" : selectedSubject;
  const activeStats =
    selectedSubject === "all"
      ? {
          total: overall.totalQuestions,
          attempted: overall.attemptedCount,
          correct: overall.correctCount,
          incorrect: overall.incorrectCount,
          percentage: overall.completionPercentage,
        }
      : overall.bySubject[selectedSubject] ?? {
          total: subjectQuestions.length,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          percentage: 0,
        };

  const visibleQuestions = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="space-y-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <button
              type="button"
              onClick={handleBackToSubjects}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              Previous Year Questions
            </button>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{activeSubjectLabel}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <StreakWidget mode="compact" />

      <div className="rounded-xl border border-border bg-card p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleBackToSubjects}
            >
              <ArrowLeft className="h-4 w-4" />
              All Subjects
            </Button>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold text-foreground sm:text-lg">
                {activeSubjectLabel}
              </h2>
              <Badge variant="secondary" className="font-mono">
                {activeStats.total} Questions
              </Badge>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              onClick={() => setCalcOpen(true)}
            >
              <Calculator className="h-3.5 w-3.5 text-primary" />
              Calculator
            </Button>

            <div
              className="inline-flex items-center rounded-lg border border-border bg-muted/50 p-0.5 text-xs"
              role="group"
              aria-label="Question text size"
            >
              {(["sm", "base", "lg"] as const).map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={cn(
                    "rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                    fontSize === sz
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  aria-label={`Font size ${sz}`}
                >
                  {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
                </button>
              ))}
            </div>

            {activeStats.attempted > 0 && (
              <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-xs text-muted-foreground"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Reset Subject Progress
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Reset progress for {activeSubjectLabel}?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This removes your saved progress for questions in {activeSubjectLabel}.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      if (selectedSubject === "all") {
                        clearAllProgress();
                      } else {
                        clearSubjectProgress(
                          selectedSubject,
                          subjectQuestions.map((q) => q.id)
                        );
                      }
                      toast(`Progress reset for ${activeSubjectLabel}`);
                    }}
                  >
                    Reset Progress
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              Attempted:{" "}
              <strong className="font-mono text-foreground">
                {activeStats.attempted} / {activeStats.total}
              </strong>
              {activeStats.correct > 0 && (
                <span className="ml-2 text-emerald-600 dark:text-emerald-400">
                  · {activeStats.correct} solved
                </span>
              )}
              {activeStats.incorrect > 0 && (
                <span className="ml-2 text-red-600 dark:text-red-400">
                  · {activeStats.incorrect} incorrect
                </span>
              )}
            </span>
            <span className="font-mono font-semibold text-foreground">
              {activeStats.percentage}%
            </span>
          </div>
          <Progress value={activeStats.percentage} className="h-2" />
        </div>
      </div>

      <QuestionFilters
        filters={{ ...filters, search: effectiveSearch }}
        years={years}
        topics={topics}
        onChange={handleFiltersChange}
        onClear={() => {
          handleFiltersChange(INITIAL_FILTERS);
          if (urlQuery || urlProgressParam) {
            router.replace(`/questions?subject=${encodeURIComponent(selectedSubject)}`);
          }
        }}
      />

      {filters.progress === "incorrect" && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-500/25 bg-red-500/5 px-4 py-2.5 text-xs text-foreground">
          <span>
            <strong>Mistake Notebook Mode:</strong> Showing questions you answered incorrectly in CBT papers or practice mode. Re-solving a question correctly moves it out of this list.
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={() => handleFiltersChange({ ...filters, progress: "all" })}
          >
            Show All Questions
          </Button>
        </div>
      )}

      {(filters.year !== "all" ||
        filters.topic !== "all" ||
        filters.type !== "all" ||
        filters.marks !== "all" ||
        filters.progress !== "all" ||
        effectiveSearch !== "") && (
        <div className="flex flex-wrap items-center gap-2">
          {effectiveSearch !== "" && (
            <button
              type="button"
              onClick={() => {
                handleFiltersChange({ ...filters, search: "" });
                if (urlQuery) {
                  router.replace(`/questions?subject=${encodeURIComponent(selectedSubject)}`);
                }
              }}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground hover:bg-muted cursor-pointer"
            >
              Search: &ldquo;{effectiveSearch}&rdquo;
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
          {filters.year !== "all" && (
            <button
              type="button"
              onClick={() => handleFiltersChange({ ...filters, year: "all" })}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground hover:bg-muted cursor-pointer"
            >
              Year: {filters.year}
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
          {filters.topic !== "all" && (
            <button
              type="button"
              onClick={() => handleFiltersChange({ ...filters, topic: "all" })}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground hover:bg-muted cursor-pointer"
            >
              Topic: {filters.topic}
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
          {filters.type !== "all" && (
            <button
              type="button"
              onClick={() => handleFiltersChange({ ...filters, type: "all" })}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground hover:bg-muted cursor-pointer"
            >
              Type: {filters.type}
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
          {filters.marks !== "all" && (
            <button
              type="button"
              onClick={() => handleFiltersChange({ ...filters, marks: "all" })}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground hover:bg-muted cursor-pointer"
            >
              {filters.marks} Mark{filters.marks === "2" ? "s" : ""}
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
          {filters.progress !== "all" && (
            <button
              type="button"
              onClick={() =>
                handleFiltersChange({ ...filters, progress: "all" })
              }
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground hover:bg-muted cursor-pointer capitalize"
            >
              Status: {filters.progress}
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          Showing{" "}
          <strong className="font-mono text-foreground">
            {viewMode === "exam"
              ? filtered.length > 0
                ? `${safeFocusIdx + 1}`
                : "0"
              : visibleQuestions.length}
          </strong>{" "}
          of{" "}
          <strong className="font-mono text-foreground">
            {filtered.length}
          </strong>{" "}
          matching questions
        </span>

        {filtered.length > 0 && (
          <div className="inline-flex items-center rounded-lg border border-border bg-muted/50 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                viewMode === "list"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <List className="h-3.5 w-3.5" />
              Feed View
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode("exam");
                setElapsedSeconds(0);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                viewMode === "exam"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Focus className="h-3.5 w-3.5" />
              Exam Focus Mode
            </button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-card p-10 text-center">
          <p className="text-sm font-medium text-foreground">
            No questions match your current filters.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try clearing some filters or adjusting your search query.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => handleFiltersChange(INITIAL_FILTERS)}
          >
            Clear Filters
          </Button>
        </div>
      ) : viewMode === "exam" ? (
        (() => {
          const activeQ = filtered[safeFocusIdx];
          if (!activeQ) return null;
          const targetPace = activeQ.marks >= 2 ? 180 : 90;
          const overPace = elapsedSeconds > targetPace;

          return (
            <div className="space-y-4">
              {/* Exam Focus Control Strip */}
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold",
                      overPace
                        ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                        : "border-border bg-muted/50 text-foreground"
                    )}
                    title={`Recommended GATE pace: ~${targetPace}s for ${activeQ.marks}M`}
                  >
                    <Timer className="h-3.5 w-3.5 text-primary" />
                    <span>{formatStopwatch(elapsedSeconds)}</span>
                    <span className="text-[10px] font-normal text-muted-foreground">
                      / {formatStopwatch(targetPace)} pace
                    </span>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 rounded-md"
                    onClick={() => setTimerPaused((p) => !p)}
                    aria-label={timerPaused ? "Resume stopwatch" : "Pause stopwatch"}
                    title={timerPaused ? "Resume stopwatch" : "Pause stopwatch"}
                  >
                    {timerPaused ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 rounded-md"
                    onClick={() => setElapsedSeconds(0)}
                    aria-label="Reset question stopwatch"
                    title="Reset stopwatch"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Horizontally Scrollable Question Number Jump Strip */}
                <div
                  className="flex items-center gap-1 overflow-x-auto pb-1 sm:max-w-md sm:pb-0 no-scrollbar"
                  aria-label="Question jump strip"
                >
                  {filtered.slice(0, 60).map((item, idx) => {
                    const rec = progress[item.id];
                    const isCur = idx === safeFocusIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goToFocusIdx(idx)}
                        className={cn(
                          "h-7 min-w-7 shrink-0 rounded-md border px-1.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer",
                          isCur && "ring-2 ring-primary ring-offset-1 ring-offset-card",
                          rec?.outcome === "correct"
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : rec?.outcome === "incorrect"
                              ? "border-red-600 bg-red-600 text-white"
                              : rec
                                ? "border-primary/40 bg-primary/15 text-primary"
                                : "border-border bg-muted/50 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                  {filtered.length > 60 && (
                    <span className="px-1.5 font-mono text-[10px] text-muted-foreground shrink-0">
                      +{filtered.length - 60}
                    </span>
                  )}
                </div>
              </div>

              <QuestionCard
                key={activeQ.id}
                question={activeQ}
                progressRecord={progress[activeQ.id]}
                bookmarked={bookmarks.has(activeQ.id)}
                onOpenCalculator={() => setCalcOpen(true)}
                fontSize={fontSize}
                questionOrderLabel={`Q ${safeFocusIdx + 1} / ${filtered.length}`}
                canGoPrevious={safeFocusIdx > 0}
                canGoNext={safeFocusIdx < filtered.length - 1}
                onPrevious={() => goToFocusIdx(safeFocusIdx - 1)}
                onNext={() => goToFocusIdx(safeFocusIdx + 1)}
              />

              <p className="text-center text-[11px] text-muted-foreground">
                Shortcuts:{" "}
                <kbd className="rounded border border-border px-1 py-0.5 font-mono">←</kbd>/<kbd className="rounded border border-border px-1 py-0.5 font-mono">→</kbd> or{" "}
                <kbd className="rounded border border-border px-1 py-0.5 font-mono">P</kbd>/<kbd className="rounded border border-border px-1 py-0.5 font-mono">N</kbd> Prev/Next ·{" "}
                <kbd className="rounded border border-border px-1 py-0.5 font-mono">R</kbd> Check/Reveal ·{" "}
                <kbd className="rounded border border-border px-1 py-0.5 font-mono">C</kbd> Calculator ·{" "}
                <kbd className="rounded border border-border px-1 py-0.5 font-mono">B</kbd> Bookmark ·{" "}
                <kbd className="rounded border border-border px-1 py-0.5 font-mono">D</kbd> Mark Done ·{" "}
                <kbd className="rounded border border-border px-1 py-0.5 font-mono">F</kbd> Mode
              </p>
            </div>
          );
        })()
      ) : (
        <div className="space-y-4">
          {visibleQuestions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              progressRecord={progress[q.id]}
              bookmarked={bookmarks.has(q.id)}
              onOpenCalculator={() => setCalcOpen(true)}
              fontSize={fontSize}
              isActiveCard={idx === safeFocusIdx}
              onActivate={() => setFocusIdx(idx)}
            />
          ))}
          <p className="hidden sm:block text-center text-[11px] text-muted-foreground pt-1">
            Shortcuts:{" "}
            <kbd className="rounded border border-border px-1 py-0.5 font-mono">←</kbd>/<kbd className="rounded border border-border px-1 py-0.5 font-mono">→</kbd> or{" "}
            <kbd className="rounded border border-border px-1 py-0.5 font-mono">P</kbd>/<kbd className="rounded border border-border px-1 py-0.5 font-mono">N</kbd> Jump Cards ·{" "}
            <kbd className="rounded border border-border px-1 py-0.5 font-mono">R</kbd> Check/Reveal ·{" "}
            <kbd className="rounded border border-border px-1 py-0.5 font-mono">C</kbd> Calculator ·{" "}
            <kbd className="rounded border border-border px-1 py-0.5 font-mono">B</kbd> Bookmark ·{" "}
            <kbd className="rounded border border-border px-1 py-0.5 font-mono">F</kbd> Exam Focus
          </p>
        </div>
      )}

      {viewMode === "list" && hasMore && (
        <div className="flex justify-center pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            Load More Questions ({filtered.length - visibleQuestions.length}{" "}
            remaining)
          </Button>
        </div>
      )}

      <Button
        type="button"
        size="sm"
        onClick={() => setCalcOpen(true)}
        className="fixed bottom-5 left-5 z-30 h-10 gap-1.5 rounded-full border border-border/80 bg-card/90 px-3.5 text-foreground shadow-lg backdrop-blur-md hover:border-primary/50 hover:bg-accent"
        aria-label="Open GATE Scientific Calculator"
      >
        <Calculator className="h-4 w-4 text-primary" />
        <span className="text-xs font-medium">Calculator</span>
      </Button>

      <ScientificCalculator open={calcOpen} onOpenChange={setCalcOpen} />

      <BackToTop />
    </div>
  );
}
