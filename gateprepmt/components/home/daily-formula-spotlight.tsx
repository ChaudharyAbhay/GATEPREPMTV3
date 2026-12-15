"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MathRenderer } from "@/components/questions/math-renderer";
import { FORMULAS } from "@/lib/study-data";
import { getSubjectStyle } from "@/lib/subject-theme";
import { useIsClient } from "@/lib/use-is-client";
import { cn } from "@/lib/utils";

function getDailySeedIndex(): number {
  const now = new Date();
  const dayKey = now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate();
  return dayKey % FORMULAS.length;
}

export function DailyFormulaSpotlight() {
  const isClient = useIsClient();
  const defaultIdx = useMemo(
    () => (isClient ? getDailySeedIndex() : 0),
    [isClient]
  );
  const [offset, setOffset] = useState(0);

  const idx = ((defaultIdx + offset) % FORMULAS.length + FORMULAS.length) % FORMULAS.length;
  const item = FORMULAS[idx];
  const style = getSubjectStyle(item.subject);

  return (
    <Card className="relative overflow-hidden border-border/80 bg-card/90 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-md">
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-20 blur-2xl"
        style={{ background: "var(--primary)" }}
      />
      <CardHeader className="pb-3 flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <CardTitle className="text-base">Daily Formula &amp; Trap Spotlight</CardTitle>
          <Badge variant="outline" className={cn("text-[11px]", style.badgeClass)}>
            {item.subject}
          </Badge>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-full"
            onClick={() => setOffset((o) => o - 1)}
            aria-label="Previous formula"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>
          <span className="font-mono text-[11px] text-muted-foreground">
            {idx + 1}/{FORMULAS.length}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-full"
            onClick={() => setOffset((o) => o + 1)}
            aria-label="Next formula"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        <div className="grid gap-3 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div className="rounded-xl border border-border/70 bg-muted/40 p-3.5">
            <p className="mb-1 text-xs font-semibold text-foreground">{item.title}</p>
            <div className="text-sm text-foreground">
              <MathRenderer text={item.formula} />
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="text-muted-foreground leading-relaxed">
              <MathRenderer text={item.notes} />
            </div>
            {item.unitTrap && (
              <div className="flex items-start gap-2 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-2 text-amber-800 dark:text-amber-300">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <MathRenderer text={item.unitTrap} />
              </div>
            )}
            <div className="flex justify-end">
              <Link
                href="/study/formulas"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                Open All {FORMULAS.length}+ Formulas
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
