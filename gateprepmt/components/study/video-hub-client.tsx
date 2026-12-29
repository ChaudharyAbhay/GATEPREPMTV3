"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  const [lectureQuery, setLectureQuery] = useState("");
  const [loadedMap, setLoadedMap] = useState<Record<string, VideoCourse>>(() => ({
    [initialCourse.slug]: initialCourse,
  }));
  const [collapsedModules, setCollapsedModules] = useState<
    Record<string, boolean>
  >({});

  const courseRailRef = useRef<HTMLDivElement | null>(null);
  const playerAnchorRef = useRef<HTMLDivElement | null>(null);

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
      playerAnchorRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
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
    if (selectedDomain === "all") return VIDEO_COURSE_CATALOG;
    return VIDEO_COURSE_CATALOG.filter((c) => c.domainId === selectedDomain);
  }, [selectedDomain]);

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
    <div className="space-y-4">
      {/* Compact Top Header + Subject & Course Picker */}
      <section className="space-y-3 rounded-2xl border border-border bg-card/85 p-3.5 shadow-xs backdrop-blur-md sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 text-base font-bold tracking-tight text-foreground sm:text-lg">
              <TvMinimalPlay className="h-4.5 w-4.5 text-primary" />
              <span>NPTEL Video Lectures</span>
            </div>
            <span className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              {totalWatched}/{VIDEO_TOTAL_LECTURES} watched
            </span>
          </div>

          {progress.lastCourseSlug &&
            progress.lastVideoId &&
            progress.lastCourseSlug !== resolvedCourseSlug && (
              <Button
                variant="secondary"
                size="sm"
                className="h-7 gap-1.5 text-xs"
                onClick={() =>
                  selectCourse(progress.lastCourseSlug!, progress.lastVideoId!)
                }
              >
                <PlayCircle className="h-3.5 w-3.5 text-primary" />
                <span>Resume Last Video</span>
              </Button>
            )}
        </div>

        {/* Domain Filter Pills */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {VIDEO_DOMAINS.map((dom) => {
            const active = selectedDomain === dom.id;
            return (
              <button
                key={dom.id}
                type="button"
                onClick={() => setSelectedDomain(dom.id)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {dom.label}
              </button>
            );
          })}
        </div>

        {/* Single-Row Scrollable Course Selector (Player stays immediately above the fold) */}
        <div className="relative flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Scroll courses left"
            onClick={() =>
              courseRailRef.current?.scrollBy({ left: -260, behavior: "smooth" })
            }
            className="hidden h-9 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-background/60 text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={courseRailRef}
            className="no-scrollbar flex flex-1 items-stretch gap-2 overflow-x-auto py-0.5"
          >
            {filteredCourses.map((c) => {
              const isSelected = c.slug === resolvedCourseSlug;
              const prefix = `${c.slug}:`;
              let done = 0;
              for (const k of watchedSet) {
                if (k.startsWith(prefix)) done += 1;
              }
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => selectCourse(c.slug)}
                  className={cn(
                    "flex shrink-0 flex-col justify-between rounded-xl border px-3 py-2 text-left transition-all",
                    "w-[225px] sm:w-[240px]",
                    isSelected
                      ? "border-primary bg-primary/12 ring-1 ring-primary/35"
                      : "border-border/80 bg-background/50 hover:border-primary/40 hover:bg-card"
                  )}
                >
                  <div className="line-clamp-1 text-xs font-semibold text-foreground">
                    {c.title}
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                    <span className="truncate">{c.instructor}</span>
                    <span className="shrink-0 font-mono">
                      {done}/{c.lectureCount}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Scroll courses right"
            onClick={() =>
              courseRailRef.current?.scrollBy({ left: 260, behavior: "smooth" })
            }
            className="hidden h-9 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-background/60 text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Main Theater Player + Course Lectures Sidebar */}
      <div ref={playerAnchorRef}>
        {!activeCourse || !activeEntry ? (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)]">
            <div className="space-y-3">
              <Skeleton className="aspect-video w-full rounded-2xl" />
              <Skeleton className="h-24 w-full rounded-2xl" />
            </div>
            <Skeleton className="h-[520px] w-full rounded-2xl" />
          </div>
        ) : (
          <section className="grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_360px]">
            {/* Left: Video Player & Compact Controls */}
            <div className="space-y-3">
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

              <div className="rounded-2xl border border-border bg-card/85 p-4 shadow-xs backdrop-blur-md space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium",
                          courseStyle.badgeClass
                        )}
                      >
                        {activeCourse.domainLabel}
                      </span>
                      <span className="font-mono text-muted-foreground">
                        Lecture {activeEntry.lecture.index}/{activeCourse.lectureCount}
                      </span>
                      {activeEntry.lecture.duration && (
                        <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {activeEntry.lecture.duration}
                        </span>
                      )}
                    </div>
                    <h1 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                      {activeEntry.lecture.title}
                    </h1>
                    <p className="text-xs text-muted-foreground">
                      {activeCourse.title} · {activeCourse.instructor} (
                      {activeCourse.institute})
                    </p>
                  </div>

                  <a
                    href={`https://www.youtube.com/watch?v=${activeEntry.lecture.videoId}&list=${activeCourse.playlistId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!prevLecture}
                      onClick={() =>
                        prevLecture && selectLecture(prevLecture.videoId)
                      }
                      className="h-8 gap-1 text-xs"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Prev
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!nextLecture}
                      onClick={() =>
                        nextLecture && selectLecture(nextLecture.videoId)
                      }
                      className="h-8 gap-1 text-xs"
                    >
                      Next
                      <ChevronRight className="h-3.5 w-3.5" />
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
                    className="h-8 gap-1.5 text-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {activeIsWatched ? "Watched" : "Mark Watched"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Right: Topic-Grouped Lectures Rail */}
            <aside className="flex flex-col rounded-2xl border border-border bg-card/85 shadow-xs backdrop-blur-md lg:max-h-[590px]">
              <div className="space-y-2.5 border-b border-border/70 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <ListVideo className="h-4 w-4 text-primary" />
                    <span>Course Lectures</span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {courseWatchedCount}/{activeCourse.lectureCount}
                  </span>
                </div>

                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={lectureQuery}
                    onChange={(e) => setLectureQuery(e.target.value)}
                    placeholder="Find lecture or topic..."
                    className="h-8 pl-8 text-xs"
                  />
                </div>
              </div>

              <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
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
                        <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted-foreground">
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
    </div>
  );
}
