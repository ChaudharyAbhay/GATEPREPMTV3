"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Library,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getSubjectStyle } from "@/lib/subject-theme";
import {
  STUDY_TOTAL_CHAPTERS,
  STUDY_VOLUME_CATALOG,
} from "@/lib/study/catalog";
import { useTextbookProgress } from "@/lib/study/progress-store";

export function StudyLibraryClient() {
  const progress = useTextbookProgress();
  const [query, setQuery] = useState("");
  const [expandedVols, setExpandedVols] = useState<Record<string, boolean>>({});

  const completedSet = useMemo(
    () => new Set(progress.completedChapterIds),
    [progress.completedChapterIds]
  );

  const completedTotal = useMemo(
    () =>
      STUDY_VOLUME_CATALOG.reduce(
        (sum, vol) =>
          sum +
          vol.chapterTitles.filter((ch) => completedSet.has(ch.id)).length,
        0
      ),
    [completedSet]
  );

  const overallPct =
    STUDY_TOTAL_CHAPTERS > 0
      ? Math.round((completedTotal / STUDY_TOTAL_CHAPTERS) * 100)
      : 0;

  const resumeTarget = useMemo(() => {
    if (progress.lastReadVolume) {
      const vol = STUDY_VOLUME_CATALOG.find(
        (v) => v.slug === progress.lastReadVolume
      );
      if (vol) {
        const ch =
          vol.chapterTitles.find((c) => c.id === progress.lastReadChapterId) ??
          vol.chapterTitles[0];
        return { vol, ch };
      }
    }
    const firstPendingVol =
      STUDY_VOLUME_CATALOG.find((v) =>
        v.chapterTitles.some((c) => !completedSet.has(c.id))
      ) ?? STUDY_VOLUME_CATALOG[0];
    const ch =
      firstPendingVol.chapterTitles.find((c) => !completedSet.has(c.id)) ??
      firstPendingVol.chapterTitles[0];
    return { vol: firstPendingVol, ch };
  }, [completedSet, progress.lastReadChapterId, progress.lastReadVolume]);

  const matchingChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: Array<{
      volSlug: string;
      volShort: string;
      volNum: number;
      chId: string;
      chNum: number;
      chTitle: string;
      bookRef: string;
    }> = [];
    for (const vol of STUDY_VOLUME_CATALOG) {
      const volMatch =
        vol.title.toLowerCase().includes(q) ||
        vol.primarySources.some((s) => s.toLowerCase().includes(q));
      for (const ch of vol.chapterTitles) {
        if (
          volMatch ||
          ch.title.toLowerCase().includes(q) ||
          ch.bookRef.toLowerCase().includes(q)
        ) {
          results.push({
            volSlug: vol.slug,
            volShort: vol.shortTitle,
            volNum: vol.volumeNumber,
            chId: ch.id,
            chNum: ch.number,
            chTitle: ch.title,
            bookRef: ch.bookRef,
          });
        }
      }
    }
    return results.slice(0, 12);
  }, [query]);

  return (
    <div className="space-y-7">
      {/* Minimalist Book Shelf Header */}
      <section className="rounded-2xl border border-border bg-card/85 p-6 shadow-xs backdrop-blur-md sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-primary">
              <Library className="h-4 w-4" />
              <span>6 Standard-Textbook Volumes · {STUDY_TOTAL_CHAPTERS} Chapters</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              GATE MT Study Library
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Structured in the exact chapter order of Callister, Raghavan, Porter &amp; Easterling, Gaskell, Blundell, Bird–Stewart–Lightfoot, H.S. Ray, Steelmaking, and Dieter — built from elementary intuition upward.
            </p>

            <div className="max-w-md space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {completedTotal} of {STUDY_TOTAL_CHAPTERS} chapters read
                </span>
                <span className="font-mono">{overallPct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:min-w-[260px]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to topic or textbook..."
                className="pl-9"
              />
            </div>

            <Button asChild size="default" className="w-full justify-between gap-2">
              <Link
                href={`/study/${resumeTarget.vol.slug}?ch=${resumeTarget.ch.id}`}
              >
                <span className="truncate text-left">
                  Continue: Vol {resumeTarget.vol.volumeNumber} · Ch{" "}
                  {resumeTarget.ch.number}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </Button>
          </div>
        </div>

        {matchingChapters.length > 0 && (
          <div className="mt-5 grid gap-2 border-t border-border/70 pt-4 sm:grid-cols-2">
            {matchingChapters.map((item) => (
              <Link
                key={item.chId}
                href={`/study/${item.volSlug}?ch=${item.chId}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/25 px-3.5 py-2.5 text-sm transition-colors hover:border-primary/45 hover:bg-muted/50"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-primary">
                    Vol {item.volNum} · Ch {item.chNum} · {item.bookRef}
                  </div>
                  <div className="truncate font-medium text-foreground">
                    {item.chTitle}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 6 Book-Ordered Volumes Grid */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {STUDY_VOLUME_CATALOG.map((vol) => {
          const style = getSubjectStyle(vol.subjectKey);
          const doneCount = vol.chapterTitles.filter((c) =>
            completedSet.has(c.id)
          ).length;

          return (
            <Card
              key={vol.slug}
              className="group flex flex-col justify-between transition-colors hover:border-primary/40"
            >
              <CardHeader className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-7 items-center rounded-md border px-2 font-mono text-xs font-semibold ${style.iconBoxClass}`}
                  >
                    Volume {vol.volumeNumber}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {doneCount}/{vol.chapterTitles.length} read
                  </span>
                </div>

                <div>
                  <CardTitle className="text-lg leading-snug">
                    {vol.title}
                  </CardTitle>
                  <CardDescription className="mt-1 text-xs leading-relaxed">
                    {vol.overview}
                  </CardDescription>
                </div>

                <p className="text-[11px] font-medium text-muted-foreground">
                  {vol.primarySources.join(" · ")}
                </p>
              </CardHeader>

              <CardContent className="pt-0 space-y-2.5">
                {doneCount > 0 && (
                  <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary/80 transition-all duration-300"
                      style={{
                        width: `${Math.round((doneCount / vol.chapterTitles.length) * 100)}%`,
                      }}
                    />
                  </div>
                )}

                <div className="space-y-0.5">
                  {(expandedVols[vol.slug]
                    ? vol.chapterTitles
                    : vol.chapterTitles.slice(0, 4)
                  ).map((ch) => {
                    const isDone = completedSet.has(ch.id);
                    const isSaved = progress.bookmarkedChapterIds.includes(ch.id);
                    return (
                      <Link
                        key={ch.id}
                        href={`/study/${vol.slug}?ch=${ch.id}`}
                        className="flex items-center justify-between gap-2 rounded-md px-2 py-1 text-xs transition-colors hover:bg-muted/50"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          {isDone ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          ) : (
                            <span className="w-5 shrink-0 font-mono text-[11px] text-muted-foreground">
                              {ch.number}.
                            </span>
                          )}
                          <span className="truncate text-foreground/90">
                            {ch.title}
                          </span>
                        </span>
                        {isSaved && (
                          <BookMarked className="h-3 w-3 shrink-0 text-amber-500" />
                        )}
                      </Link>
                    );
                  })}
                </div>

                {vol.chapterTitles.length > 4 && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedVols((prev) => ({
                        ...prev,
                        [vol.slug]: !prev[vol.slug],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-2 text-[11px] font-medium text-primary hover:underline cursor-pointer"
                  >
                    {expandedVols[vol.slug] ? (
                      <>
                        <ChevronUp className="h-3 w-3" />
                        Show fewer chapters
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3 w-3" />
                        Show all {vol.chapterTitles.length} chapters
                      </>
                    )}
                  </button>
                )}
              </CardContent>

              <CardFooter>
                <Button
                  asChild
                  className="w-full justify-between"
                  variant={
                    doneCount === vol.chapterTitles.length ? "outline" : "default"
                  }
                >
                  <Link href={`/study/${vol.slug}`}>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4" />
                      Read Volume {vol.volumeNumber}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
