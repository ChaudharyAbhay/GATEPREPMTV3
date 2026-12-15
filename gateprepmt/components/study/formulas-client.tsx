"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Atom,
  BookOpen,
  Search,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MathRenderer } from "@/components/questions/math-renderer";
import {
  FORMULAS,
  PHYSICAL_CONSTANTS,
  STUDY_SUBJECTS,
  type StudySubject,
} from "@/lib/study-data";
import { getSubjectStyle } from "@/lib/subject-theme";
import { cn } from "@/lib/utils";

export function FormulasClient() {
  const [selectedSubject, setSelectedSubject] = useState<StudySubject | "all">("all");
  const [search, setSearch] = useState("");
  const [trapsOnly, setTrapsOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FORMULAS.filter((item) => {
      if (selectedSubject !== "all" && item.subject !== selectedSubject) {
        return false;
      }
      if (trapsOnly && !item.unitTrap) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.formula.toLowerCase().includes(q)
      );
    });
  }, [selectedSubject, search, trapsOnly]);

  return (
    <div className="space-y-6">
      {/* Physical Constants Strip */}
      <Card>
        <CardHeader className="border-b border-border pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Atom className="h-4 w-4 text-primary" />
            Essential GATE MT Physical Constants
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PHYSICAL_CONSTANTS.map((c) => (
              <div
                key={c.symbol}
                className="rounded-lg border border-border bg-muted/25 p-2.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-primary">
                    {c.symbol}
                  </span>
                  <span className="truncate text-[10px] text-muted-foreground">
                    {c.name}
                  </span>
                </div>
                <p className="mt-1 font-mono font-semibold text-foreground">
                  {c.value}
                </p>
                {c.note && (
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    {c.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search & Subject Filters */}
      <Card>
        <CardContent className="space-y-4 pt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search any formula, topic, or law (e.g. Bragg, Sievert, Chvorinov, Mohr)..."
                className="pl-9 pr-9"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <Button
              type="button"
              size="sm"
              variant={trapsOnly ? "default" : "outline"}
              onClick={() => setTrapsOnly((v) => !v)}
              className="gap-1.5 shrink-0"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              With NAT Traps Only
            </Button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <Button
              type="button"
              size="sm"
              variant={selectedSubject === "all" ? "default" : "outline"}
              className="h-7 text-xs"
              onClick={() => setSelectedSubject("all")}
            >
              All Subjects ({FORMULAS.length})
            </Button>
            {STUDY_SUBJECTS.map((sub) => {
              const cnt = FORMULAS.filter((f) => f.subject === sub).length;
              return (
                <Button
                  key={sub}
                  type="button"
                  size="sm"
                  variant={selectedSubject === sub ? "default" : "outline"}
                  className="h-7 text-xs"
                  onClick={() => setSelectedSubject(sub)}
                >
                  {sub} ({cnt})
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Formula Cards */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{filtered.length}</strong>{" "}
          formula{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-8 text-center text-sm text-muted-foreground">
          No formulas matched your current filter. Try clearing the search box.
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const style = getSubjectStyle(item.subject);
            return (
              <Card key={item.id} className="flex flex-col justify-between">
                <CardHeader className="space-y-2 pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className={cn("text-[11px]", style.badgeClass)}
                    >
                      {item.subject}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {item.topic}
                    </span>
                  </div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-3 pt-1 text-xs">
                  <div className="overflow-x-auto rounded-lg border border-border bg-muted/30 px-3 py-2 text-foreground">
                    <MathRenderer text={item.formula} />
                  </div>

                  <div className="leading-relaxed text-muted-foreground">
                    <MathRenderer text={item.notes} />
                  </div>

                  {item.unitTrap && (
                    <div className="flex items-start gap-2 rounded-md border border-amber-300/60 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-300">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <div>
                        <MathRenderer text={item.unitTrap} />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end border-t border-border/60 pt-2">
                    <Link
                      href={`/questions?subject=${encodeURIComponent(item.subject)}`}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                    >
                      <BookOpen className="h-3 w-3" />
                      Practice {item.subject} PYQs
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
