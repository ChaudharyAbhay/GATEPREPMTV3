"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  List,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { MathRenderer } from "@/components/questions/math-renderer";
import { TextbookDiagramRenderer } from "@/components/study/textbook-diagrams";
import { STUDY_VOLUME_CATALOG } from "@/lib/study/catalog";
import { loadStudyChapter } from "@/lib/study/chapter-loaders";
import {
  markChapterVisited,
  recordChapterCheckpoint,
  toggleChapterBookmark,
  toggleChapterCompleted,
  useTextbookProgress,
} from "@/lib/study/progress-store";
import type { StudyChapter, StudyVolumeMeta } from "@/lib/study/types";

interface VolumeReaderClientProps {
  meta: StudyVolumeMeta;
  initialChapter: StudyChapter | null;
}

export function VolumeReaderClient({
  meta,
  initialChapter,
}: VolumeReaderClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedChapterId = searchParams.get("ch");
  const progress = useTextbookProgress();

  const completedSet = useMemo(
    () => new Set(progress.completedChapterIds),
    [progress.completedChapterIds]
  );
  const bookmarkSet = useMemo(
    () => new Set(progress.bookmarkedChapterIds),
    [progress.bookmarkedChapterIds]
  );

  const targetChapterId = useMemo(() => {
    if (
      requestedChapterId &&
      meta.chapterTitles.some((c) => c.id === requestedChapterId)
    ) {
      return requestedChapterId;
    }
    return meta.chapterTitles[0]?.id ?? "";
  }, [meta.chapterTitles, requestedChapterId]);

  const [loadedMap, setLoadedMap] = useState<Record<string, StudyChapter>>(
    () => (initialChapter ? { [initialChapter.id]: initialChapter } : {})
  );
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<
    Record<string, Record<string, number>>
  >({});

  useEffect(() => {
    if (!targetChapterId || loadedMap[targetChapterId]) return;
    let cancelled = false;
    loadStudyChapter(meta.slug, targetChapterId).then((ch) => {
      if (cancelled || !ch) return;
      setLoadedMap((prev) => ({ ...prev, [ch.id]: ch }));
    });
    return () => {
      cancelled = true;
    };
  }, [loadedMap, meta.slug, targetChapterId]);

  const activeChapter = loadedMap[targetChapterId] ?? null;
  const activeMeta =
    meta.chapterTitles.find((c) => c.id === targetChapterId) ??
    meta.chapterTitles[0];
  const activeIdx = meta.chapterTitles.findIndex(
    (c) => c.id === activeMeta?.id
  );

  const isLoadingChapter = !activeChapter && Boolean(targetChapterId);

  const isCompleted = activeMeta ? completedSet.has(activeMeta.id) : false;
  const isBookmarked = activeMeta ? bookmarkSet.has(activeMeta.id) : false;
  const doneCount = meta.chapterTitles.filter((c) =>
    completedSet.has(c.id)
  ).length;
  const volPct = Math.round((doneCount / meta.chapterTitles.length) * 100);

  const handleSelectChapter = useCallback(
    (chapterId: string) => {
      setMobileTocOpen(false);
      markChapterVisited(meta.slug, chapterId);
      router.replace(`/study/${meta.slug}?ch=${chapterId}`, { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [meta.slug, router]
  );

  // Pre-warm the next chapter silently once active chapter renders
  useEffect(() => {
    if (!activeChapter || activeIdx < 0 || activeIdx >= meta.chapterTitles.length - 1) {
      return;
    }
    const nextId = meta.chapterTitles[activeIdx + 1]?.id;
    if (!nextId || loadedMap[nextId]) return;
    const timer = window.setTimeout(() => {
      void loadStudyChapter(meta.slug, nextId).then((ch) => {
        if (ch) {
          setLoadedMap((prev) => (prev[ch.id] ? prev : { ...prev, [ch.id]: ch }));
        }
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [activeChapter, activeIdx, loadedMap, meta.chapterTitles, meta.slug]);

  // Subtle chapter keyboard navigation: [ previous, ] next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "[" && activeIdx > 0) {
        e.preventDefault();
        handleSelectChapter(meta.chapterTitles[activeIdx - 1].id);
      } else if (e.key === "]" && activeIdx >= 0 && activeIdx < meta.chapterTitles.length - 1) {
        e.preventDefault();
        handleSelectChapter(meta.chapterTitles[activeIdx + 1].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, handleSelectChapter, meta.chapterTitles]);

  const chapterQuiz = activeChapter ? quizAnswers[activeChapter.id] ?? {} : {};
  const answeredCount = activeChapter
    ? activeChapter.checkpoints.filter(
        (q) => typeof chapterQuiz[q.id] === "number"
      ).length
    : 0;
  const correctCount = activeChapter
    ? activeChapter.checkpoints.reduce(
        (sum, q) => sum + (chapterQuiz[q.id] === q.correctIndex ? 1 : 0),
        0
      )
    : 0;

  const handlePickOption = (qId: string, optionIdx: number) => {
    if (!activeChapter) return;
    const nextForChapter = {
      ...(quizAnswers[activeChapter.id] ?? {}),
      [qId]: optionIdx,
    };
    setQuizAnswers((prev) => ({
      ...prev,
      [activeChapter.id]: nextForChapter,
    }));

    const nextCorrect = activeChapter.checkpoints.reduce(
      (sum, q) => sum + (nextForChapter[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    recordChapterCheckpoint(
      activeChapter.id,
      nextCorrect,
      activeChapter.checkpoints.length,
      meta.slug
    );
  };

  const renderTocBody = () => {
    let lastPart: string | undefined;
    return (
      <div className="space-y-4">
        <div className="space-y-1.5 border-b border-border/70 pb-3">
          <div className="text-[11px] font-medium text-muted-foreground">
            Volume {meta.volumeNumber} · {meta.shortTitle}
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {doneCount}/{meta.chapterTitles.length} chapters read
            </span>
            <span className="font-mono">{volPct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${volPct}%` }}
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Book Index
          </div>
          {meta.chapterTitles.map((ch) => {
            const selected = ch.id === activeMeta?.id;
            const done = completedSet.has(ch.id);
            const showPartHeader =
              ch.partLabel && ch.partLabel !== lastPart;
            lastPart = ch.partLabel;
            return (
              <React.Fragment key={ch.id}>
                {showPartHeader && (
                  <div className="px-2 pt-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary/80">
                    {ch.partLabel}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => handleSelectChapter(ch.id)}
                  className={`flex w-full items-start gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                    selected
                      ? "bg-primary/12 font-semibold text-foreground"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <span className="mt-0.5 w-5 shrink-0 font-mono text-[11px]">
                      {ch.number}.
                    </span>
                  )}
                  <span className="line-clamp-2 leading-snug">{ch.title}</span>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {activeChapter && activeChapter.sections.length > 0 && (
          <div className="space-y-1 border-t border-border/70 pt-3">
            <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              In This Chapter
            </div>
            {activeChapter.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setMobileTocOpen(false)}
                className="block truncate rounded-md px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground"
              >
                {sec.heading}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Minimal Volume Switcher Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
        <div className="min-w-0">
          <div className="text-xs font-medium text-primary">
            Volume {meta.volumeNumber} · {meta.primarySources.join(" · ")}
          </div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {meta.title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Sheet open={mobileTocOpen} onOpenChange={setMobileTocOpen}>
            <SheetTrigger asChild>
              <Button size="sm" variant="outline" className="lg:hidden gap-1.5">
                <List className="h-4 w-4" />
                Contents
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] overflow-y-auto p-5">
              <SheetHeader className="mb-4 text-left">
                <SheetTitle>{meta.shortTitle}</SheetTitle>
              </SheetHeader>
              {renderTocBody()}
            </SheetContent>
          </Sheet>

          <Button asChild size="sm" variant="ghost">
            <Link href="/study">All Volumes</Link>
          </Button>
        </div>
      </div>

      {/* Volume Quick Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {STUDY_VOLUME_CATALOG.map((item) => {
          const isCurrent = item.slug === meta.slug;
          return (
            <Link
              key={item.slug}
              href={`/study/${item.slug}`}
              className={`shrink-0 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                isCurrent
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              }`}
            >
              Vol {item.volumeNumber} · {item.shortTitle}
            </Link>
          );
        })}
      </div>

      {/* Two-Column Textbook Reader */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <aside className="hidden lg:block lg:w-68 lg:shrink-0 lg:sticky lg:top-20">
          <div className="max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-xl border border-border/80 bg-card/70 p-4">
            {renderTocBody()}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {isLoadingChapter || !activeChapter ? (
            <Card className="mx-auto max-w-3xl p-6 space-y-5">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-48 w-full" />
            </Card>
          ) : (
            <Card className="mx-auto max-w-3xl border-border/85 bg-card/90 shadow-xs">
              <CardHeader className="space-y-3 border-b border-border/70 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono font-semibold text-primary">
                      {activeChapter.partLabel
                        ? `${activeChapter.partLabel} · Ch. ${activeChapter.number}`
                        : `Chapter ${activeChapter.number}`}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {activeChapter.estimatedMins} min read
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleChapterBookmark(activeChapter.id)}
                      className="h-8 px-2.5 text-xs"
                    >
                      <BookMarked
                        className={`mr-1 h-3.5 w-3.5 ${
                          isBookmarked ? "fill-amber-500 text-amber-500" : ""
                        }`}
                      />
                      {isBookmarked ? "Saved" : "Save"}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={isCompleted ? "secondary" : "outline"}
                      onClick={() =>
                        toggleChapterCompleted(
                          activeChapter.id,
                          !isCompleted,
                          meta.slug
                        )
                      }
                      className="h-8 gap-1.5 text-xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isCompleted ? "Completed" : "Mark Read"}
                    </Button>
                  </div>
                </div>

                <div>
                  <CardTitle className="text-xl leading-snug sm:text-2xl">
                    {activeChapter.title}
                  </CardTitle>
                  <CardDescription className="mt-1.5 text-sm leading-relaxed">
                    {activeChapter.subtitle}
                  </CardDescription>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {activeChapter.sourceRefs.join(" · ")}
                  </p>
                </div>
              </CardHeader>

              <CardContent className="space-y-9 pt-7">
                {/* 1. Prose-First Textbook Sections with Inline Figures */}
                {activeChapter.sections.map((sec) => (
                  <section
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-24 space-y-4"
                  >
                    <h2 className="border-b border-border/50 pb-2 text-lg font-semibold text-foreground">
                      {sec.heading}
                    </h2>

                    <div className="space-y-3.5 text-[15px] leading-[1.78] text-foreground/95">
                      {sec.body.map((para, pIdx) => (
                        <div key={`${sec.id}-p-${pIdx}`}>
                          <MathRenderer text={para} />
                        </div>
                      ))}
                    </div>

                    {sec.diagram && (
                      <figure className="my-5 space-y-2.5 rounded-xl border border-border bg-muted/20 p-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <figcaption className="text-sm font-semibold text-foreground">
                            {sec.diagram.title}
                          </figcaption>
                          {sec.diagram.source && (
                            <span className="text-[11px] text-muted-foreground">
                              {sec.diagram.source}
                            </span>
                          )}
                        </div>
                        <div className="rounded-lg border border-border/70 bg-card p-3">
                          <TextbookDiagramRenderer id={sec.diagram.id} />
                        </div>
                        <div className="text-xs leading-relaxed text-muted-foreground">
                          <MathRenderer
                            text={sec.diagram.caption}
                            className="text-xs text-muted-foreground"
                          />
                        </div>
                      </figure>
                    )}

                    {sec.table && (
                      <div className="my-4 space-y-1.5">
                        <div className="overflow-x-auto rounded-lg border border-border">
                          <table className="w-full min-w-[480px] border-collapse text-left text-xs sm:text-sm">
                            <thead>
                              <tr className="border-b border-border bg-muted/45 font-semibold text-foreground">
                                {sec.table.headers.map((h) => (
                                  <th key={h} className="px-3.5 py-2.5">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border/70">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr key={`${sec.id}-r-${rIdx}`}>
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={`${sec.id}-c-${rIdx}-${cIdx}`}
                                      className="px-3.5 py-2 align-top"
                                    >
                                      <MathRenderer
                                        text={cell}
                                        className="text-xs sm:text-sm"
                                      />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {sec.table.caption && (
                          <p className="text-[11px] text-muted-foreground">
                            {sec.table.caption}
                          </p>
                        )}
                      </div>
                    )}

                    {sec.note && (
                      <aside className="rounded-r-lg border-l-2 border-primary/60 bg-muted/25 px-4 py-3 text-sm space-y-1">
                        <div className="font-semibold text-foreground">
                          {sec.note.title}
                        </div>
                        <div className="text-muted-foreground leading-relaxed">
                          <MathRenderer text={sec.note.text} className="text-sm" />
                        </div>
                      </aside>
                    )}
                  </section>
                ))}

                {/* 2. Worked Textbook Examples */}
                {activeChapter.workedExamples.length > 0 && (
                  <section id="chapter-examples" className="scroll-mt-24 space-y-4 pt-2">
                    <h2 className="border-b border-border/50 pb-2 text-lg font-semibold text-foreground">
                      Worked Examples
                    </h2>
                    <div className="space-y-4">
                      {activeChapter.workedExamples.map((ex, idx) => {
                        const expanded = Boolean(openSolutions[ex.id]);
                        return (
                          <div
                            key={ex.id}
                            className="rounded-xl border border-border bg-muted/15 p-4 space-y-3"
                          >
                            <div className="text-sm font-semibold text-foreground">
                              Example {idx + 1}. {ex.title}
                            </div>

                            <div className="text-sm leading-relaxed">
                              <MathRenderer text={ex.problem} />
                            </div>

                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                setOpenSolutions((prev) => ({
                                  ...prev,
                                  [ex.id]: !prev[ex.id],
                                }))
                              }
                              className="h-7 px-2.5 text-xs gap-1"
                            >
                              {expanded ? (
                                <>
                                  <ChevronUp className="h-3.5 w-3.5" />
                                  Hide Solution
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="h-3.5 w-3.5" />
                                  Show Solution
                                </>
                              )}
                            </Button>

                            {expanded && (
                              <div className="space-y-2 rounded-lg border border-border bg-card p-3.5 text-sm">
                                {ex.steps.map((st, sIdx) => (
                                  <div key={`${ex.id}-s-${sIdx}`} className="flex gap-2">
                                    <span className="font-mono text-xs font-bold text-primary mt-0.5">
                                      {sIdx + 1}.
                                    </span>
                                    <MathRenderer text={st} className="text-sm" />
                                  </div>
                                ))}
                                <div className="mt-2 border-t border-border/70 pt-2 font-semibold">
                                  <MathRenderer
                                    text={`Answer: ${ex.answer}`}
                                    className="text-sm font-semibold"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* 3. Chapter Self-Check */}
                {activeChapter.checkpoints.length > 0 && (
                  <section
                    id="chapter-checkpoint"
                    className="scroll-mt-24 space-y-4 rounded-xl border border-border bg-muted/15 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold text-foreground">
                          Check Your Understanding
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Answer all {activeChapter.checkpoints.length} questions to complete this chapter.
                        </p>
                      </div>
                      {answeredCount > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-muted-foreground">
                            {correctCount}/{activeChapter.checkpoints.length}
                          </span>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() =>
                              setQuizAnswers((prev) => {
                                const copy = { ...prev };
                                delete copy[activeChapter.id];
                                return copy;
                              })
                            }
                            className="h-7 px-2 text-xs"
                          >
                            <RotateCcw className="mr-1 h-3 w-3" />
                            Reset
                          </Button>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      {activeChapter.checkpoints.map((q, qIdx) => {
                        const chosen = chapterQuiz[q.id];
                        const hasAnswered = typeof chosen === "number";
                        const isRight = chosen === q.correctIndex;
                        return (
                          <div
                            key={q.id}
                            className="rounded-lg border border-border bg-card p-3.5 space-y-3"
                          >
                            <div className="flex items-start gap-2 text-sm font-medium text-foreground">
                              <span className="mt-0.5 font-mono text-xs font-bold text-primary">
                                Q{qIdx + 1}.
                              </span>
                              <MathRenderer text={q.prompt} className="text-sm" />
                            </div>

                            <div className="grid gap-2 sm:grid-cols-2">
                              {q.options.map((opt, optIdx) => {
                                const selected = chosen === optIdx;
                                const isCorrectOpt = optIdx === q.correctIndex;
                                let optClass =
                                  "border-border bg-muted/20 hover:border-primary/45 hover:bg-muted/45";
                                if (hasAnswered) {
                                  if (isCorrectOpt) {
                                    optClass =
                                      "border-emerald-500/60 bg-emerald-500/12";
                                  } else if (selected) {
                                    optClass = "border-rose-500/60 bg-rose-500/12";
                                  } else {
                                    optClass = "border-border/60 opacity-65";
                                  }
                                }
                                return (
                                  <div
                                    key={`${q.id}-o-${optIdx}`}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handlePickOption(q.id, optIdx)}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        handlePickOption(q.id, optIdx);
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
                                className={`rounded-md px-3 py-2 text-xs ${
                                  isRight
                                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                    : "bg-amber-500/10 text-amber-700 dark:text-amber-300"
                                }`}
                              >
                                <span className="font-semibold">
                                  {isRight ? "Correct — " : "Explanation — "}
                                </span>
                                <MathRenderer
                                  text={q.explanation}
                                  className="text-xs"
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Chapter Navigation Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-5">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={activeIdx <= 0}
                    onClick={() => {
                      if (activeIdx > 0) {
                        handleSelectChapter(
                          meta.chapterTitles[activeIdx - 1].id
                        );
                      }
                    }}
                  >
                    <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                    Previous
                    <kbd className="ml-2 hidden rounded border border-border bg-muted/60 px-1 font-mono text-[10px] text-muted-foreground sm:inline">
                      [
                    </kbd>
                  </Button>

                  <Button asChild size="sm" variant="outline" className="gap-1.5">
                    <Link
                      href={`/questions?subject=${encodeURIComponent(
                        activeChapter.practiceSubject
                      )}&q=${encodeURIComponent(activeChapter.practiceQuery)}`}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Practice Topic PYQs
                    </Link>
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    disabled={activeIdx >= meta.chapterTitles.length - 1}
                    onClick={() => {
                      if (activeIdx < meta.chapterTitles.length - 1) {
                        handleSelectChapter(
                          meta.chapterTitles[activeIdx + 1].id
                        );
                      }
                    }}
                  >
                    Next Chapter
                    <kbd className="ml-2 hidden rounded border border-primary-foreground/30 bg-primary-foreground/15 px-1 font-mono text-[10px] sm:inline">
                      ]
                    </kbd>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
