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
import { getSubjectStyle } from "@/lib/subject-theme";
import { useIsClient } from "@/lib/use-is-client";
import type { StudyVolumeSlug } from "@/lib/study/types";
import { cn } from "@/lib/utils";

interface ConceptSpotlightItem {
  id: string;
  volumeSlug: StudyVolumeSlug;
  chapterId: string;
  subject: string;
  title: string;
  formula: string;
  notes: string;
  unitTrap?: string;
}

const DAILY_SPOTLIGHTS: ConceptSpotlightItem[] = [
  {
    id: "sp-bragg",
    volumeSlug: "physical-metallurgy",
    chapterId: "pm-03",
    subject: "Physical Metallurgy",
    title: "Bragg's Law & Cubic XRD Indexing",
    formula: "$$n\\lambda = 2d_{hkl}\\sin\\theta, \\qquad \\sin^2\\theta = \\frac{\\lambda^2}{4a^2}(h^2+k^2+l^2)$$",
    notes: "The first two peaks give $\\sin^2\\theta_2/\\sin^2\\theta_1 = 2$ for BCC and $4/3$ for FCC.",
    unitTrap: "XRD tables report $2\\theta$ — always halve it before evaluating $\\sin\\theta$.",
  },
  {
    id: "sp-scheil",
    volumeSlug: "phase-transformations",
    chapterId: "pt-04",
    subject: "Physical Metallurgy",
    title: "Scheil–Gulliver Non-Equilibrium Solidification",
    formula: "$$C_S^* = k\\, C_0\\, (1 - f_S)^{k - 1}$$",
    notes: "Assumes zero diffusion in solid, complete mixing in liquid, and local equilibrium $k = C_S / C_L$.",
    unitTrap: "Here $f_S$ is solid fraction formed ($1 - f_S$ is liquid fraction remaining).",
  },
  {
    id: "sp-regular",
    volumeSlug: "thermodynamics",
    chapterId: "th-09",
    subject: "Thermodynamics & Rate Processes",
    title: "Regular Solution Activity & Miscibility Gap",
    formula: "$$RT\\ln\\gamma_1 = \\Omega (1 - X_1)^2, \\qquad T_c = \\frac{\\Omega}{2R}$$",
    notes: "Positive $\\Omega$ raises activity ($\\gamma > 1$) and creates a two-phase miscibility gap below $T_c$.",
    unitTrap: "Convert $\\Omega$ to J/mol so it matches $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$.",
  },
  {
    id: "sp-griffith",
    volumeSlug: "mechanical-metallurgy",
    chapterId: "me-07",
    subject: "Mechanical Metallurgy",
    title: "Griffith Brittle Fracture Stress",
    formula: "$$\\sigma_f = \\sqrt{\\frac{2 E \\gamma_s}{\\pi a}}$$",
    notes: "Crack instability occurs when elastic strain energy release exceeds new surface energy created.",
    unitTrap: "Here $a$ is half the internal crack length ($2a$) or full surface crack depth.",
  },
];

function getDailySeedIndex(): number {
  const now = new Date();
  const dayKey = now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate();
  return dayKey % DAILY_SPOTLIGHTS.length;
}

export function DailyFormulaSpotlight() {
  const isClient = useIsClient();
  const defaultIdx = useMemo(
    () => (isClient ? getDailySeedIndex() : 0),
    [isClient]
  );
  const [offset, setOffset] = useState(0);

  const idx =
    ((defaultIdx + offset) % DAILY_SPOTLIGHTS.length + DAILY_SPOTLIGHTS.length) %
    DAILY_SPOTLIGHTS.length;
  const item = DAILY_SPOTLIGHTS[idx];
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
          <CardTitle className="text-base">Daily Textbook Concept Spotlight</CardTitle>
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
            aria-label="Previous concept"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>
          <span className="font-mono text-[11px] text-muted-foreground">
            {idx + 1}/{DAILY_SPOTLIGHTS.length}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-full"
            onClick={() => setOffset((o) => o + 1)}
            aria-label="Next concept"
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
                <MathRenderer text={item.unitTrap} className="text-xs" />
              </div>
            )}
            <Link
              href={`/study/${item.volumeSlug}?ch=${item.chapterId}`}
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              Read full derivation in book
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
