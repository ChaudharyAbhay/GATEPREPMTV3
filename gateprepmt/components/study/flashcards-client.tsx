"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MathRenderer } from "@/components/questions/math-renderer";
import {
  FLASHCARDS,
  STUDY_SUBJECTS,
  type StudySubject,
} from "@/lib/study-data";
import { getSubjectStyle } from "@/lib/subject-theme";
import { cn } from "@/lib/utils";

const MASTERED_STORAGE_KEY = "gate_mt_flashcards_mastered_v1";
const MASTERED_EVENT = "gate-mt-flashcards-mastered-change";
const EMPTY_MASTERED: string[] = [];
let cachedMasteredRaw: string | null = null;
let cachedMasteredList: string[] = EMPTY_MASTERED;

function readMasteredSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_MASTERED;
  try {
    const raw = window.localStorage.getItem(MASTERED_STORAGE_KEY);
    if (raw === cachedMasteredRaw) return cachedMasteredList;
    cachedMasteredRaw = raw;
    if (!raw) {
      cachedMasteredList = EMPTY_MASTERED;
      return cachedMasteredList;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedMasteredList = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : EMPTY_MASTERED;
    return cachedMasteredList;
  } catch {
    return EMPTY_MASTERED;
  }
}

function subscribeMastered(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", cb);
  window.addEventListener(MASTERED_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(MASTERED_EVENT, cb);
  };
}

export function FlashcardsClient() {
  const [subjectFilter, setSubjectFilter] = useState<StudySubject | "all">("all");
  const [onlyReview, setOnlyReview] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const masteredIds = useSyncExternalStore(
    subscribeMastered,
    readMasteredSnapshot,
    () => EMPTY_MASTERED
  );

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);

  const deck = useMemo(() => {
    let list = FLASHCARDS.filter((c) => {
      if (subjectFilter !== "all" && c.subject !== subjectFilter) return false;
      if (onlyReview && masteredSet.has(c.id)) return false;
      return true;
    });
    if (shuffledOrder) {
      const orderMap = new Map(shuffledOrder.map((id, i) => [id, i]));
      list = [...list].sort(
        (a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999)
      );
    }
    return list;
  }, [subjectFilter, onlyReview, masteredSet, shuffledOrder]);

  const safeIdx = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const activeCard = deck[safeIdx] ?? null;

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((i) => (i + 1) % deck.length);
  }, [deck.length]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  }, [deck.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === "ArrowRight") {
        goNext();
      } else if (e.code === "ArrowLeft") {
        goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const toggleMastered = (id: string) => {
    const next = masteredSet.has(id)
      ? masteredIds.filter((x) => x !== id)
      : [...masteredIds, id];
    try {
      const raw = JSON.stringify(next);
      cachedMasteredRaw = raw;
      cachedMasteredList = next;
      window.localStorage.setItem(MASTERED_STORAGE_KEY, raw);
      window.dispatchEvent(new Event(MASTERED_EVENT));
    } catch {
      // Ignore storage failures
    }
  };

  const handleShuffle = () => {
    const ids = FLASHCARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setIndex(0);
    setFlipped(false);
  };

  const masteredPct = Math.round((masteredIds.length / FLASHCARDS.length) * 100);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="space-y-4 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Deck Mastery:{" "}
                <strong className="font-mono text-foreground">
                  {masteredIds.length} / {FLASHCARDS.length} ({masteredPct}%)
                </strong>
              </p>
              <Progress value={masteredPct} className="h-1.5 w-52" />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant={onlyReview ? "default" : "outline"}
                onClick={() => {
                  setOnlyReview((v) => !v);
                  setIndex(0);
                  setFlipped(false);
                }}
              >
                Need Review Only
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={handleShuffle}>
                <Shuffle className="h-3.5 w-3.5" />
                Shuffle
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <Button
              type="button"
              size="sm"
              variant={subjectFilter === "all" ? "default" : "outline"}
              className="h-7 text-xs"
              onClick={() => {
                setSubjectFilter("all");
                setIndex(0);
                setFlipped(false);
              }}
            >
              All ({FLASHCARDS.length})
            </Button>
            {STUDY_SUBJECTS.map((sub) => (
              <Button
                key={sub}
                type="button"
                size="sm"
                variant={subjectFilter === sub ? "default" : "outline"}
                className="h-7 text-xs"
                onClick={() => {
                  setSubjectFilter(sub);
                  setIndex(0);
                  setFlipped(false);
                }}
              >
                {sub}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {!activeCard ? (
        <Card className="p-8 text-center space-y-3">
          <Sparkles className="mx-auto h-7 w-7 text-emerald-500" />
          <p className="text-sm font-medium text-foreground">
            All cards in this filter are marked Mastered!
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOnlyReview(false)}
          >
            Show All Cards
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") setFlipped((f) => !f);
            }}
            className="cursor-pointer rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm transition-all hover:border-primary/40 min-h-[280px] flex flex-col justify-between"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[11px]",
                    getSubjectStyle(activeCard.subject).badgeClass
                  )}
                >
                  {activeCard.subject}
                </Badge>
                <Badge variant="secondary" className="text-[11px]">
                  {activeCard.topic}
                </Badge>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                Card {safeIdx + 1} / {deck.length} ·{" "}
                {flipped ? "Answer Side" : "Question Side"}
              </span>
            </div>

            <div className="my-6 space-y-4">
              {!flipped ? (
                <div className="space-y-2 text-center">
                  <div className="text-lg font-medium leading-relaxed text-foreground sm:text-xl">
                    <MathRenderer text={activeCard.prompt} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Click card or press <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px]">Space</kbd> to flip
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm font-medium text-foreground">
                    <MathRenderer text={activeCard.answerFormula} />
                  </div>
                  <div className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    <MathRenderer text={activeCard.explanation} />
                  </div>
                  {activeCard.trap && (
                    <div className="flex items-start gap-2 rounded-lg border border-amber-300/60 bg-amber-500/10 p-2.5 text-xs text-amber-800 dark:text-amber-300">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <MathRenderer text={activeCard.trap} />
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
              <span>Use ← / → arrows to navigate</span>
              {masteredSet.has(activeCard.id) ? (
                <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mastered
                </span>
              ) : (
                <span>In Review Queue</span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={goPrev}>
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={goNext}>
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setFlipped((f) => !f)}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Flip Card
              </Button>
              <Button
                type="button"
                variant={masteredSet.has(activeCard.id) ? "secondary" : "default"}
                size="sm"
                onClick={() => toggleMastered(activeCard.id)}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {masteredSet.has(activeCard.id)
                  ? "Unmark Mastered"
                  : "Mark Mastered"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
