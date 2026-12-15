"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Search, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MathRenderer } from "@/components/questions/math-renderer";
import {
  ALLOY_TABLE,
  CRYSTAL_GEOMETRY_TABLE,
  NAT_TRAPS,
  NDT_TABLE,
  ORE_TABLE,
} from "@/lib/study-data";

type RefTab = "traps" | "ores" | "alloys" | "crystals" | "ndt";

export function ReferenceClient() {
  const [tab, setTab] = useState<RefTab>("traps");
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["traps", "Top 10 NAT Traps"],
              ["ores", "Ores & Minerals"],
              ["alloys", "Industrial Alloys"],
              ["crystals", "Crystal Geometry"],
              ["ndt", "NDT Methods"],
            ] as const
          ).map(([id, label]) => (
            <Button
              key={id}
              type="button"
              size="sm"
              variant={tab === id ? "default" : "outline"}
              onClick={() => setTab(id)}
            >
              {label}
            </Button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter table..."
            className="h-9 pl-9 pr-8 text-xs"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {tab === "traps" && (
        <div className="grid gap-3 md:grid-cols-2">
          {NAT_TRAPS.filter(
            (t) =>
              !q ||
              t.title.toLowerCase().includes(q) ||
              t.trap.toLowerCase().includes(q) ||
              t.fix.toLowerCase().includes(q)
          ).map((item, idx) => (
            <Card key={item.title}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Badge variant="warning" className="font-mono text-[10px]">
                    #{idx + 1}
                  </Badge>
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                <div className="flex items-start gap-2 text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <MathRenderer text={item.trap} />
                </div>
                <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <MathRenderer text={item.fix} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === "ores" && (
        <Card>
          <CardContent className="overflow-x-auto pt-5">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border text-muted-foreground uppercase">
                <tr>
                  <th className="pb-2.5 pr-4">Ore / Mineral</th>
                  <th className="pb-2.5 pr-4">Formula</th>
                  <th className="pb-2.5 pr-4">Primary Metal</th>
                  <th className="pb-2.5">Key Extraction Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {ORE_TABLE.filter(
                  (r) =>
                    !q ||
                    r.ore.toLowerCase().includes(q) ||
                    r.metal.toLowerCase().includes(q) ||
                    r.formula.toLowerCase().includes(q)
                ).map((r) => (
                  <tr key={r.ore}>
                    <td className="py-2.5 pr-4 font-semibold text-foreground">{r.ore}</td>
                    <td className="py-2.5 pr-4 font-mono text-primary">{r.formula}</td>
                    <td className="py-2.5 pr-4 text-foreground">{r.metal}</td>
                    <td className="py-2.5 text-muted-foreground">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {tab === "alloys" && (
        <Card>
          <CardContent className="overflow-x-auto pt-5">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border text-muted-foreground uppercase">
                <tr>
                  <th className="pb-2.5 pr-4">Alloy / Steel</th>
                  <th className="pb-2.5 pr-4">Nominal Composition</th>
                  <th className="pb-2.5">Metallurgical Key Trait</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {ALLOY_TABLE.filter(
                  (r) =>
                    !q ||
                    r.alloy.toLowerCase().includes(q) ||
                    r.composition.toLowerCase().includes(q) ||
                    r.keyTrait.toLowerCase().includes(q)
                ).map((r) => (
                  <tr key={r.alloy}>
                    <td className="py-2.5 pr-4 font-semibold text-foreground">{r.alloy}</td>
                    <td className="py-2.5 pr-4 font-mono text-muted-foreground">{r.composition}</td>
                    <td className="py-2.5 text-foreground">
                      <MathRenderer text={r.keyTrait} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {tab === "crystals" && (
        <Card>
          <CardContent className="overflow-x-auto pt-5">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border text-muted-foreground uppercase">
                <tr>
                  <th className="pb-2.5 pr-3">Structure</th>
                  <th className="pb-2.5 pr-3">CN</th>
                  <th className="pb-2.5 pr-3">Z (Atoms)</th>
                  <th className="pb-2.5 pr-3">a vs R</th>
                  <th className="pb-2.5 pr-3">APF</th>
                  <th className="pb-2.5 pr-3">Slip System</th>
                  <th className="pb-2.5">XRD Allowed Reflections</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {CRYSTAL_GEOMETRY_TABLE.filter(
                  (r) => !q || r.structure.toLowerCase().includes(q) || r.slip.toLowerCase().includes(q)
                ).map((r) => (
                  <tr key={r.structure}>
                    <td className="py-2.5 pr-3 font-semibold text-foreground">{r.structure}</td>
                    <td className="py-2.5 pr-3 font-mono">{r.cn}</td>
                    <td className="py-2.5 pr-3 font-mono">{r.nEff}</td>
                    <td className="py-2.5 pr-3 font-mono text-primary">{r.aRatio}</td>
                    <td className="py-2.5 pr-3 font-mono">{r.apf}</td>
                    <td className="py-2.5 pr-3 font-mono text-muted-foreground">{r.slip}</td>
                    <td className="py-2.5 text-muted-foreground">{r.xrd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {tab === "ndt" && (
        <Card>
          <CardContent className="overflow-x-auto pt-5">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border text-muted-foreground uppercase">
                <tr>
                  <th className="pb-2.5 pr-4">NDT Method</th>
                  <th className="pb-2.5 pr-4">Flaws Detected</th>
                  <th className="pb-2.5 pr-4">Applicable Materials</th>
                  <th className="pb-2.5">Depth Sensitivity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {NDT_TABLE.filter(
                  (r) =>
                    !q ||
                    r.method.toLowerCase().includes(q) ||
                    r.detects.toLowerCase().includes(q) ||
                    r.materials.toLowerCase().includes(q)
                ).map((r) => (
                  <tr key={r.method}>
                    <td className="py-2.5 pr-4 font-semibold text-foreground">{r.method}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{r.detects}</td>
                    <td className="py-2.5 pr-4 text-foreground">{r.materials}</td>
                    <td className="py-2.5 font-mono text-primary">{r.depth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
