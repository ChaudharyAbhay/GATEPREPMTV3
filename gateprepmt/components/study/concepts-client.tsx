"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Flame, Layers, ShieldCheck, Sigma } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MathRenderer } from "@/components/questions/math-renderer";
import {
  EllinghamExplorer,
  FeCPhaseExplorer,
  MohrYieldExplorer,
  TttDiagramExplorer,
  XrdLatticeExplorer,
} from "@/components/study/study-diagrams";

type ConceptTab = "fec" | "ellingham" | "ttt" | "mohr" | "xrd";

const TABS: Array<{
  id: ConceptTab;
  title: string;
  subject: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "fec", title: "Fe–Fe₃C & Lever Rule", subject: "Physical Metallurgy", icon: Layers },
  { id: "ellingham", title: "Ellingham Diagrams", subject: "Thermodynamics", icon: Flame },
  { id: "ttt", title: "TTT & Heat Treatment", subject: "Physical Metallurgy", icon: Compass },
  { id: "mohr", title: "Mohr's Circle & Yielding", subject: "Mechanical Metallurgy", icon: Sigma },
  { id: "xrd", title: "XRD Indexing & Lattices", subject: "Physical Metallurgy", icon: ShieldCheck },
];

export function ConceptsClient() {
  const [active, setActive] = useState<ConceptTab>("fec");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <Button
              key={t.id}
              type="button"
              size="sm"
              variant={active === t.id ? "default" : "outline"}
              onClick={() => setActive(t.id)}
              className="gap-1.5"
            >
              <Icon className="h-3.5 w-3.5" />
              {t.title}
            </Button>
          );
        })}
      </div>

      {active === "fec" && (
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="info" className="mb-2">Interactive Diagram + Lever Calculator</Badge>
                <CardTitle>Iron–Carbon (Fe–Fe₃C) Phase Diagram &amp; Microconstituents</CardTitle>
                <CardDescription>
                  Master invariant reactions, phase vs. microconstituent Lever Rule, and hypoeutectoid/hypereutectoid steel structures.
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/questions?subject=Physical+Metallurgy">
                  <BookOpen className="h-3.5 w-3.5" />
                  Practice PYQs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 pt-5">
            <FeCPhaseExplorer />

            <div className="grid gap-3 md:grid-cols-3 text-xs">
              <div className="rounded-lg border border-border bg-muted/25 p-3 space-y-1">
                <p className="font-semibold text-foreground">Peritectic (1493°C)</p>
                <MathRenderer text="$$L(0.53\%\text{C}) + \delta(0.09\%\text{C}) \leftrightarrow \gamma(0.17\%\text{C})$$" />
              </div>
              <div className="rounded-lg border border-border bg-muted/25 p-3 space-y-1">
                <p className="font-semibold text-foreground">Eutectic (1147°C)</p>
                <MathRenderer text="$$L(4.3\%\text{C}) \leftrightarrow \gamma(2.14\%\text{C}) + \text{Fe}_3\text{C}(6.67\%\text{C})$$" />
              </div>
              <div className="rounded-lg border border-border bg-muted/25 p-3 space-y-1">
                <p className="font-semibold text-foreground">Eutectoid (727°C)</p>
                <MathRenderer text="$$\gamma(0.76\%\text{C}) \leftrightarrow \alpha(0.022\%\text{C}) + \text{Fe}_3\text{C}(6.67\%\text{C})$$" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {active === "ellingham" && (
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="info" className="mb-2">Interactive ΔG°–T Diagram</Badge>
                <CardTitle>Ellingham Diagram &amp; Carbothermic Reduction</CardTitle>
                <CardDescription>
                  Sweep temperature to compare oxide stability (ΔG° per mol O₂) and see where C / CO reduction becomes spontaneous.
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/questions?subject=Thermodynamics+%26+Rate+Processes">
                  <BookOpen className="h-3.5 w-3.5" />
                  Practice PYQs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 pt-5">
            <EllinghamExplorer />
            <div className="rounded-lg border border-border bg-muted/25 p-4 text-xs space-y-2">
              <p className="font-semibold text-foreground">GATE MT Golden Rules for Ellingham Diagrams</p>
              <MathRenderer text="1. Lower $\Delta G^\circ$ line $\implies$ more stable oxide $\implies$ that metal reduces any oxide whose line lies ABOVE it." />
              <MathRenderer text="2. Metal oxidation slopes UPWARD ($\Delta S^\circ < 0$); slope steepens sharply above boiling point $T_b$ of the metal." />
              <MathRenderer text="3. $2\text{C} + \text{O}_2 \to 2\text{CO}$ slopes DOWNWARD ($\Delta S^\circ > 0$), crossing below metal oxide lines at high $T$ (above ~1000 K for FeO, ~1500 K for $\text{Cr}_2\text{O}_3$)." />
            </div>
          </CardContent>
        </Card>
      )}

      {active === "ttt" && (
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="info" className="mb-2">Interactive Heat-Treatment Paths</Badge>
                <CardTitle>TTT Diagram &amp; Transformation Microstructures</CardTitle>
                <CardDescription>
                  Click cooling regimes to trace Pearlite, Bainite, and diffusionless Martensite formation across log-time.
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/questions?subject=Physical+Metallurgy">
                  <BookOpen className="h-3.5 w-3.5" />
                  Practice PYQs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 pt-5">
            <TttDiagramExplorer />
            <div className="grid gap-3 md:grid-cols-2 text-xs">
              <div className="rounded-lg border border-border bg-muted/25 p-3 space-y-1">
                <p className="font-semibold text-foreground">Martensite Properties</p>
                <div className="text-muted-foreground">
                  <MathRenderer text="Body-Centred Tetragonal (BCT) supersaturated solid solution. Athermal transformation ($M_s$ depends on carbon/alloy content, NOT cooling rate); volume expansion (~4%) creates quench residual stress." />
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/25 p-3 space-y-1">
                <p className="font-semibold text-foreground">Retained Austenite &amp; Tempering</p>
                <div className="text-muted-foreground">
                  <MathRenderer text="High C (>0.6%) pushes $M_f$ below 0°C, leaving retained $\gamma$. Tempering relieves internal stress and forms fine carbides (tempered martensite = high strength + toughness)." />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {active === "mohr" && (
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="info" className="mb-2">Interactive Stress Plotter</Badge>
                <CardTitle>Mohr&apos;s Circle, Principal Stresses &amp; Yield Criteria</CardTitle>
                <CardDescription>
                  Enter any 2D stress state to visualize Mohr&apos;s Circle and compare Tresca vs. von Mises equivalent stress.
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/questions?subject=Mechanical+Metallurgy">
                  <BookOpen className="h-3.5 w-3.5" />
                  Practice PYQs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 pt-5">
            <MohrYieldExplorer />
          </CardContent>
        </Card>
      )}

      {active === "xrd" && (
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="info" className="mb-2">Interactive Diffraction Peaks</Badge>
                <CardTitle>Crystal Structure &amp; XRD Extinction Indexing</CardTitle>
                <CardDescription>
                  Switch crystal lattices to inspect allowed (hkl) reflections and characteristic sin²θ peak ratios.
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/questions?subject=Physical+Metallurgy">
                  <BookOpen className="h-3.5 w-3.5" />
                  Practice PYQs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 pt-5">
            <XrdLatticeExplorer />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
