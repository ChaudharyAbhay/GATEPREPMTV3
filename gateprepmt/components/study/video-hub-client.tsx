"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  ExternalLink,
  ListVideo,
  Play,
  PlayCircle,
  Search,
  TvMinimalPlay,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { getSubjectStyle } from "@/lib/subject-theme";
import {
  VIDEO_COURSE_CATALOG,
  VIDEO_DOMAINS,
  VIDEO_TOTAL_LECTURES,
  loadVideoCourse,
} from "@/lib/study/videos/catalog";
import type {
  VideoCourse,
  VideoDomainId,
  VideoLecture,
} from "@/lib/study/videos/types";
import {
  getLectureKey,
  setLastWatchedVideo,
  toggleLectureWatched,
  useVideoProgress,
} from "@/lib/study/video-progress-store";

interface VideoHubClientProps {
  initialCourse: VideoCourse;
}

export function VideoHubClient({ initialCourse }: VideoHubClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const progress = useVideoProgress();

  const urlCourseSlug = searchParams.get("course");
  const urlVideoId = searchParams.get("v");

  const [selectedDomain, setSelectedDomain] = useState<VideoDomainId | "all">(
    "all"
  );
  const [courseQuery, setCourseQuery] = useState("");
  const [lectureQuery, setLectureQuery] = useState("");

  const [loadedMap, setLoadedMap] = useState<Record<string, VideoCourse>>(() => ({
    [initialCourse.slug]: initialCourse,
  }));
  const [collapsedModules, setCollapsedModules] = useState<
    Record<string, boolean>
  >({});

  const watchedSet = useMemo(
    () => new Set(progress.watchedLectureKeys),
    [progress.watchedLectureKeys]
  );

  const resolvedCourseSlug = useMemo(() => {
    if (
      urlCourseSlug &&
      VIDEO_COURSE_CATALOG.some((c) => c.slug === urlCourseSlug)
    ) {
      return urlCourseSlug;
    }
    return initialCourse.slug;
  }, [initialCourse.slug, urlCourseSlug]);

  useEffect(() => {
    if (!resolvedCourseSlug || loadedMap[resolvedCourseSlug]) return;
    let cancelled = false;
    loadVideoCourse(resolvedCourseSlug).then((loaded) => {
      if (cancelled || !loaded) return;
      setLoadedMap((prev) => ({ ...prev, [loaded.slug]: loaded }));
    });
    return () => {
      cancelled = true;
    };
  }, [loadedMap, resolvedCourseSlug]);

  const activeCourse = loadedMap[resolvedCourseSlug] ?? null;

  const flatLectures = useMemo(() => {
    if (!activeCourse) return [];
    const list: Array<{
      lecture: VideoLecture;
      moduleId: string;
      moduleTitle: string;
    }> = [];
    for (const mod of activeCourse.modules) {
      for (const lec of mod.lectures) {
        list.push({ lecture: lec, moduleId: mod.id, moduleTitle: mod.title });
      }
    }
    return list;
  }, [activeCourse]);

  const activeEntry = useMemo(() => {
    if (!activeCourse || flatLectures.length === 0) return null;
    if (urlVideoId) {
      const hit = flatLectures.find((x) => x.lecture.videoId === urlVideoId);
      if (hit) return hit;
    }
    if (progress.lastCourseSlug === activeCourse.slug && progress.lastVideoId) {
      const resumeHit = flatLectures.find(
        (x) => x.lecture.videoId === progress.lastVideoId
      );
      if (resumeHit) return resumeHit;
    }
    return flatLectures[0] ?? null;
  }, [
    activeCourse,
    flatLectures,
    progress.lastCourseSlug,
    progress.lastVideoId,
    urlVideoId,
  ]);

  const activeLectureIdx = activeEntry
    ? flatLectures.findIndex(
        (x) => x.lecture.videoId === activeEntry.lecture.videoId
      )
    : -1;
  const prevLecture =
    activeLectureIdx > 0 ? flatLectures[activeLectureIdx - 1].lecture : null;
  const nextLecture =
    activeLectureIdx >= 0 && activeLectureIdx < flatLectures.length - 1
      ? flatLectures[activeLectureIdx + 1].lecture
      : null;

  useEffect(() => {
    if (!activeCourse || !activeEntry) return;
    setLastWatchedVideo(activeCourse.slug, activeEntry.lecture.videoId);
  }, [activeCourse, activeEntry]);

  const selectCourse = useCallback(
    (slug: string, videoId?: string) => {
      setLectureQuery("");
      const params = new URLSearchParams();
      params.set("course", slug);
      if (videoId) params.set("v", videoId);
      router.replace(`/study/videos?${params.toString()}`, { scroll: false });
    },
    [router]
  );

  const selectLecture = useCallback(
    (videoId: string) => {
      if (!activeCourse) return;
      const targetMod = activeCourse.modules.find((m) =>
        m.lectures.some((l) => l.videoId === videoId)
      );
      if (targetMod) {
        const key = `${activeCourse.slug}:${targetMod.id}`;
        setCollapsedModules((prev) =>
          prev[key] ? { ...prev, [key]: false } : prev
        );
      }
      const params = new URLSearchParams();
      params.set("course", activeCourse.slug);
      params.set("v", videoId);
      router.replace(`/study/videos?${params.toString()}`, { scroll: false });
    },
    [activeCourse, router]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if ((e.key === "[" || e.key === "ArrowLeft") && prevLecture) {
        e.preventDefault();
        selectLecture(prevLecture.videoId);
      } else if ((e.key === "]" || e.key === "ArrowRight") && nextLecture) {
        e.preventDefault();
        selectLecture(nextLecture.videoId);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextLecture, prevLecture, selectLecture]);

  const filteredCourses = useMemo(() => {
    const q = courseQuery.trim().toLowerCase();
    return VIDEO_COURSE_CATALOG.filter((c) => {
      if (selectedDomain !== "all" && c.domainId !== selectedDomain) {
        return false;
      }
      if (q.length < 2) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.institute.toLowerCase().includes(q) ||
        c.domainLabel.toLowerCase().includes(q) ||
        c.overview.toLowerCase().includes(q)
      );
    });
  }, [courseQuery, selectedDomain]);

  const filteredModules = useMemo(() => {
    if (!activeCourse) return [];
    const q = lectureQuery.trim().toLowerCase();
    if (!q) return activeCourse.modules;
    return activeCourse.modules
      .map((mod) => ({
        ...mod,
        lectures: mod.lectures.filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            String(l.index).includes(q) ||
            mod.title.toLowerCase().includes(q)
        ),
      }))
      .filter((mod) => mod.lectures.length > 0);
  }, [activeCourse, lectureQuery]);

  const totalWatched = watchedSet.size;
  const totalPct =
    VIDEO_TOTAL_LECTURES > 0
      ? Math.round((totalWatched / VIDEO_TOTAL_LECTURES) * 100)
      : 0;

  const courseWatchedCount = useMemo(() => {
    if (!activeCourse) return 0;
    let count = 0;
    for (const item of flatLectures) {
      if (watchedSet.has(getLectureKey(activeCourse.slug, item.lecture.videoId))) {
        count += 1;
      }
    }
    return count;
  }, [activeCourse, flatLectures, watchedSet]);

  const activeIsWatched =
    activeCourse && activeEntry
      ? watchedSet.has(
          getLectureKey(activeCourse.slug, activeEntry.lecture.videoId)
        )
      : false;

  const courseStyle = getSubjectStyle(activeCourse?.subjectKey ?? "");

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <section className="rounded-2xl border border-border bg-card/85 p-5 shadow-xs backdrop-blur-md sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-primary">
              <TvMinimalPlay className="h-4 w-4" />
              <span>
                {VIDEO_COURSE_CATALOG.length} Official IIT / NPTEL Playlists ·{" "}
                {VIDEO_TOTAL_LECTURES} Lectures
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              NPTEL Video Lectures
            </h1>
            <p className="text-sm text-muted-foreground">
              Curated subject-wise NPTEL courses organized topic-wise from foundational concepts to advanced metallurgy.
            </p>
            <div className="max-w-md space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {totalWatched} of {VIDEO_TOTAL_LECTURES} lectures watched
                </span>
                <span className="font-mono">{totalPct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${totalPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:min-w-[260px]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={courseQuery}
                onChange={(e) => setCourseQuery(e.target.value)}
                placeholder="Search NPTEL course, professor, topic..."
                className="pl-9"
              />
            </div>

            {progress.lastCourseSlug && progress.lastVideoId && (
              <Button
                variant="secondary"
                size="sm"
                className="justify-between gap-2"
                onClick={() =>
                  selectCourse(progress.lastCourseSlug!, progress.lastVideoId!)
                }
              >
                <span className="flex items-center gap-1.5 truncate">
                  <PlayCircle className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">Resume Last Lecture</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Domain Filter Strip + Course Selector */}
      <section className="space-y-3">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {VIDEO_DOMAINS.map((dom) => {
            const active = selectedDomain === dom.id;
            return (
              <button
                key={dom.id}
                type="button"
                onClick={() => setSelectedDomain(dom.id)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-xs"
                    : "border-border bg-card/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {dom.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCourses.map((c) => {
            const isSelected = c.slug === resolvedCourseSlug;
            const style = getSubjectStyle(c.subjectKey);
            const watchedPrefix = `${c.slug}:`;
            let courseDone = 0;
            for (const key of watchedSet) {
              if (key.startsWith(watchedPrefix)) courseDone += 1;
            }
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => selectCourse(c.slug)}
                className={cn(
                  "flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all",
                  isSelected
                    ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-xs"
                    : "border-border bg-card/70 hover:border-primary/40 hover:bg-card"
                )}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium",
                        style.badgeClass
                      )}
                    >
                      {c.domainLabel}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {c.lectureCount} lec
                    </span>
                  </div>
                  <div className="line-clamp-2 text-sm font-semibold leading-snug text-foreground">
                    {c.title}
                  </div>
                  <div className="truncate text-xs text-muted-foreground">
                    {c.instructor} · {c.institute}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {c.totalDurationLabel}
                  </span>
                  <span className="font-mono">
                    {courseDone}/{c.lectureCount}
                  </span>
                </div>
              </button>
            );
          })}
          {filteredCourses.length === 0 && (
            <div className="col-span-full rounded-xl border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
              No NPTEL courses match &ldquo;{courseQuery}&rdquo;.
            </div>
          )}
        </div>
      </section>

      {/* Split Theater Player & Sequential Playlist */}
      {!activeCourse || !activeEntry ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)]">
          <div className="space-y-4">
            <Skeleton className="aspect-video w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
          </div>
          <Skeleton className="h-[540px] w-full rounded-2xl" />
        </div>
      ) : (
        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)]">
          {/* Left: Video Player & Controls */}
          <div className="space-y-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black shadow-lg">
              <iframe
                key={activeEntry.lecture.videoId}
                src={`https://www.youtube-nocookie.com/embed/${activeEntry.lecture.videoId}?rel=0&modestbranding=1`}
                title={activeEntry.lecture.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-border bg-card/85 p-5 shadow-xs backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 font-medium",
                      courseStyle.badgeClass
                    )}
                  >
                    {activeCourse.domainLabel}
                  </span>
                  <span className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-muted-foreground">
                    Lecture {activeEntry.lecture.index} /{" "}
                    {activeCourse.lectureCount}
                  </span>
                  {activeEntry.lecture.duration && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {activeEntry.lecture.duration}
                    </span>
                  )}
                </div>

                <a
                  href={`https://www.youtube.com/watch?v=${activeEntry.lecture.videoId}&list=${activeCourse.playlistId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  <span>Playlist on YouTube</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-medium text-primary">
                  {activeEntry.moduleTitle}
                </div>
                <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                  {activeEntry.lecture.title}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {activeCourse.title} · {activeCourse.instructor} (
                  {activeCourse.institute})
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!prevLecture}
                    onClick={() =>
                      prevLecture && selectLecture(prevLecture.videoId)
                    }
                    className="gap-1.5"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!nextLecture}
                    onClick={() =>
                      nextLecture && selectLecture(nextLecture.videoId)
                    }
                    className="gap-1.5"
                  >
                    Next Lecture
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                <Button
                  variant={activeIsWatched ? "default" : "secondary"}
                  size="sm"
                  onClick={() =>
                    toggleLectureWatched(
                      activeCourse.slug,
                      activeEntry.lecture.videoId
                    )
                  }
                  className="gap-1.5"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {activeIsWatched ? "Watched" : "Mark Watched"}
                </Button>
              </div>
            </div>
          </div>

          {/* Right: Topic-Grouped Sequential Playlist */}
          <aside className="flex flex-col rounded-2xl border border-border bg-card/85 shadow-xs backdrop-blur-md lg:max-h-[680px]">
            <div className="space-y-3 border-b border-border/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <ListVideo className="h-4 w-4 text-primary" />
                  <span>Course Lectures</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {courseWatchedCount}/{activeCourse.lectureCount} watched
                </span>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={lectureQuery}
                  onChange={(e) => setLectureQuery(e.target.value)}
                  placeholder="Filter topic in playlist..."
                  className="h-8 pl-8 text-xs"
                />
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-3">
              {filteredModules.map((mod) => {
                const modKey = `${activeCourse.slug}:${mod.id}`;
                const isCollapsed =
                  Boolean(collapsedModules[modKey]) &&
                  activeEntry.moduleId !== mod.id;
                const modDone = mod.lectures.filter((l) =>
                  watchedSet.has(getLectureKey(activeCourse.slug, l.videoId))
                ).length;

                return (
                  <div
                    key={mod.id}
                    className="overflow-hidden rounded-xl border border-border/70 bg-muted/20"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setCollapsedModules((prev) => ({
                          ...prev,
                          [modKey]: !prev[modKey],
                        }))
                      }
                      className="flex w-full items-center justify-between gap-2 bg-muted/40 px-3 py-2 text-left transition-colors hover:bg-muted/70"
                    >
                      <span className="text-xs font-semibold leading-snug text-foreground">
                        {mod.title}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                        {modDone}/{mod.lectures.length}
                        {isCollapsed ? (
                          <ChevronDown className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronUp className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    {!isCollapsed && (
                      <div className="divide-y divide-border/50">
                        {mod.lectures.map((lec) => {
                          const isCurrent =
                            lec.videoId === activeEntry.lecture.videoId;
                          const isWatched = watchedSet.has(
                            getLectureKey(activeCourse.slug, lec.videoId)
                          );

                          return (
                            <div
                              key={lec.videoId}
                              className={cn(
                                "flex items-center gap-2 px-2.5 py-2 text-xs transition-colors",
                                isCurrent
                                  ? "bg-primary/12 text-foreground"
                                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                              )}
                            >
                              <button
                                type="button"
                                onClick={() => selectLecture(lec.videoId)}
                                className="flex min-w-0 flex-1 items-center gap-2 text-left"
                              >
                                <span
                                  className={cn(
                                    "flex h-5 w-6 shrink-0 items-center justify-center rounded font-mono text-[10px]",
                                    isCurrent
                                      ? "bg-primary font-semibold text-primary-foreground"
                                      : "bg-secondary text-secondary-foreground"
                                  )}
                                >
                                  {isCurrent ? (
                                    <Play className="h-3 w-3 fill-current" />
                                  ) : (
                                    String(lec.index).padStart(2, "0")
                                  )}
                                </span>
                                <span
                                  className={cn(
                                    "min-w-0 flex-1 truncate",
                                    isCurrent && "font-semibold text-foreground"
                                  )}
                                  title={lec.title}
                                >
                                  {lec.title}
                                </span>
                                {lec.duration && (
                                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                                    {lec.duration}
                                  </span>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  toggleLectureWatched(
                                    activeCourse.slug,
                                    lec.videoId
                                  )
                                }
                                title={
                                  isWatched
                                    ? "Unmark watched"
                                    : "Mark as watched"
                                }
                                className={cn(
                                  "shrink-0 rounded p-0.5 transition-colors",
                                  isWatched
                                    ? "text-emerald-500 hover:text-emerald-400"
                                    : "text-muted-foreground/40 hover:text-foreground"
                                )}
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredModules.length === 0 && (
                <div className="py-8 text-center text-xs text-muted-foreground">
                  No lectures match &ldquo;{lectureQuery}&rdquo;.
                </div>
              )}
            </div>
          </aside>
        </section>
      )}
    </div>
  );
}
