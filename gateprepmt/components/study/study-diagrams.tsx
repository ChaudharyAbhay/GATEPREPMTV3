"use client";

import React, { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/* ------------------------------------------------------------------ */
/* 1. Interactive Fe–Fe3C Phase Diagram + Lever Rule Calculator       */
/* ------------------------------------------------------------------ */
export function FeCPhaseExplorer() {
  const [carbonPct, setCarbonPct] = useState(0.45);

  const lever = useMemo(() => {
    const c0 = carbonPct;
    const cAlpha = 0.022;
    const cEutectoid = 0.76;
    const cCementite = 6.67;

    // Total ferrite and cementite across alpha + Fe3C region (< 727°C)
    const totalAlpha =
      ((cCementite - c0) / (cCementite - cAlpha)) * 100;
    const totalCementite = 100 - totalAlpha;

    let regime: "Hypoeutectoid Steel" | "Eutectoid Steel" | "Hypereutectoid Steel" =
      "Eutectoid Steel";
    let proEutectoidName = "None";
    let proEutectoidPct = 0;
    let pearlitePct = 100;

    if (c0 < cEutectoid - 0.01) {
      regime = "Hypoeutectoid Steel";
      proEutectoidName = "Proeutectoid Ferrite (α)";
      proEutectoidPct =
        ((cEutectoid - c0) / (cEutectoid - cAlpha)) * 100;
      pearlitePct = 100 - proEutectoidPct;
    } else if (c0 > cEutectoid + 0.01) {
      regime = "Hypereutectoid Steel";
      proEutectoidName = "Proeutectoid Cementite (Fe₃C)";
      proEutectoidPct =
        ((c0 - cEutectoid) / (cCementite - cEutectoid)) * 100;
      pearlitePct = 100 - proEutectoidPct;
    }

    return {
      regime,
      proEutectoidName,
      proEutectoidPct: Math.max(0, proEutectoidPct),
      pearlitePct: Math.max(0, pearlitePct),
      totalAlpha: Math.max(0, totalAlpha),
      totalCementite: Math.max(0, totalCementite),
    };
  }, [carbonPct]);

  // SVG coordinate helpers: x in [0, 6.67] -> [48, 430], y in [400, 1600] -> [255, 25]
  const mapX = (c: number) => 48 + (c / 6.67) * (430 - 48);
  const mapY = (t: number) => 255 - ((t - 400) / (1600 - 400)) * (255 - 25);
  const cursorX = mapX(carbonPct);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="rounded-xl border border-border bg-muted/20 p-3 lg:col-span-7">
        <svg
          viewBox="0 0 460 290"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Iron-Carbon Fe-Fe3C Phase Diagram"
        >
          {/* Axes */}
          <line x1="48" y1="20" x2="48" y2="255" stroke="currentColor" strokeOpacity="0.4" />
          <line x1="48" y1="255" x2="436" y2="255" stroke="currentColor" strokeOpacity="0.4" />
          <line x1="430" y1="20" x2="430" y2="255" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />

          {/* Liquidus & Solidus Key Boundaries */}
          {/* 1538 pure Fe melting -> 1493 (0.53) -> 1147 (4.3) -> 1227 (6.67) */}
          <polyline
            fill="none"
            stroke="#60a5fa"
            strokeWidth="2"
            points={`${mapX(0)},${mapY(1538)} ${mapX(0.53)},${mapY(1493)} ${mapX(4.3)},${mapY(1147)} ${mapX(6.67)},${mapY(1227)}`}
          />
          {/* Solidus */}
          <polyline
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.6"
            points={`${mapX(0)},${mapY(1538)} ${mapX(0.17)},${mapY(1493)} ${mapX(2.14)},${mapY(1147)} ${mapX(6.67)},${mapY(1147)}`}
          />
          {/* Peritectic & Eutectic Horizontal Invariants */}
          <line x1={mapX(0.09)} y1={mapY(1493)} x2={mapX(0.53)} y2={mapY(1493)} stroke="#f59e0b" strokeWidth="1.8" />
          <line x1={mapX(2.14)} y1={mapY(1147)} x2={mapX(6.67)} y2={mapY(1147)} stroke="#f59e0b" strokeWidth="2" />

          {/* Austenite A3 & Acm */}
          <polyline
            fill="none"
            stroke="#ef4444"
            strokeWidth="2"
            points={`${mapX(0)},${mapY(912)} ${mapX(0.76)},${mapY(727)} ${mapX(2.14)},${mapY(1147)}`}
          />
          {/* A1 Eutectoid Horizontal 727°C */}
          <line x1={mapX(0.022)} y1={mapY(727)} x2={mapX(6.67)} y2={mapY(727)} stroke="#ef4444" strokeWidth="2" />
          {/* Ferrite solvus */}
          <polyline
            fill="none"
            stroke="#10b981"
            strokeWidth="1.8"
            points={`${mapX(0)},${mapY(912)} ${mapX(0.022)},${mapY(727)} ${mapX(0.005)},${mapY(400)}`}
          />

          {/* Interactive carbon vertical tie-line */}
          <line
            x1={cursorX}
            y1={mapY(1560)}
            x2={cursorX}
            y2={mapY(400)}
            stroke="#f59e0b"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <circle cx={cursorX} cy={mapY(727)} r="4" fill="#f59e0b" />

          {/* Labels */}
          <text x="16" y={mapY(1493) + 3} fontSize="9" fill="currentColor" opacity="0.7">1493</text>
          <text x="16" y={mapY(1147) + 3} fontSize="9" fill="currentColor" opacity="0.7">1147</text>
          <text x="18" y={mapY(912) + 3} fontSize="9" fill="currentColor" opacity="0.7">912</text>
          <text x="18" y={mapY(727) + 3} fontSize="9" fill="#ef4444" fontWeight="600">727°C</text>

          <text x={mapX(0) - 4} y="270" fontSize="9" fill="currentColor" opacity="0.7">0</text>
          <text x={mapX(0.76) - 10} y="270" fontSize="9" fill="#ef4444" fontWeight="600">0.76%</text>
          <text x={mapX(2.14) - 10} y="270" fontSize="9" fill="currentColor" opacity="0.8">2.14%</text>
          <text x={mapX(4.3) - 10} y="270" fontSize="9" fill="#f59e0b" fontWeight="600">4.3%</text>
          <text x={mapX(6.67) - 18} y="270" fontSize="9" fill="currentColor" opacity="0.8">6.67%</text>

          <text x={mapX(2.5)} y={mapY(1420)} fontSize="11" fill="#60a5fa" fontWeight="600">Liquid (L)</text>
          <text x={mapX(0.85)} y={mapY(960)} fontSize="11" fill="#ef4444" fontWeight="600">γ (Austenite)</text>
          <text x={mapX(0.75)} y={mapY(550)} fontSize="10" fill="currentColor" opacity="0.85">α + Fe₃C (Pearlite / Ferrite)</text>
          <text x={mapX(3.5)} y={mapY(920)} fontSize="10" fill="currentColor" opacity="0.8">γ + Fe₃C + Ledeburite</text>
          <text x={mapX(3.4)} y={mapY(550)} fontSize="10" fill="currentColor" opacity="0.8">Ledeburite + Pearlite</text>
        </svg>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 lg:col-span-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Live Lever Rule Calculator (726°C)
            </span>
            <Badge variant="info" className="font-mono">
              {carbonPct.toFixed(2)} wt% C
            </Badge>
          </div>

          <input
            type="range"
            min="0.05"
            max="2.0"
            step="0.01"
            value={carbonPct}
            onChange={(e) => setCarbonPct(Number(e.target.value))}
            aria-label="Carbon weight percentage"
            className="w-full accent-primary cursor-pointer"
          />

          <div className="flex flex-wrap gap-1.5">
            {[0.2, 0.45, 0.76, 1.2].map((preset) => (
              <Button
                key={preset}
                type="button"
                size="sm"
                variant={Math.abs(carbonPct - preset) < 0.01 ? "default" : "outline"}
                className="h-7 px-2.5 font-mono text-[11px]"
                onClick={() => setCarbonPct(preset)}
              >
                {preset}% C
              </Button>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Classification</span>
              <span className="font-semibold text-foreground">{lever.regime}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{lever.proEutectoidName}</span>
              <span className="font-mono font-semibold text-primary">
                {lever.proEutectoidPct.toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Pearlite Microconstituent</span>
              <span className="font-mono font-semibold text-amber-600 dark:text-amber-400">
                {lever.pearlitePct.toFixed(1)}%
              </span>
            </div>
            <div className="border-t border-border/70 pt-2 flex items-center justify-between">
              <span className="text-muted-foreground">Total α-Ferrite / Total Fe₃C</span>
              <span className="font-mono font-medium text-foreground">
                {lever.totalAlpha.toFixed(1)}% / {lever.totalCementite.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        <p className="text-[11px] leading-relaxed text-muted-foreground">
          <strong>Exam Tip:</strong> Distinguish <em>phase</em> fractions (Total α + Fe₃C across 0.022–6.67%) from <em>microconstituent</em> fractions (Proeutectoid + Pearlite across 0.022–0.76% or 0.76–6.67%).
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Interactive Ellingham Diagram Explorer                            */
/* ------------------------------------------------------------------ */
const ELLINGHAM_LINES = [
  { id: "C_CO", label: "2C + O₂ → 2CO", dg300: -275, slope: -0.175, color: "#f59e0b" },
  { id: "C_CO2", label: "C + O₂ → CO₂", dg300: -395, slope: -0.002, color: "#a855f7" },
  { id: "Fe_FeO", label: "2Fe + O₂ → 2FeO", dg300: -495, slope: 0.135, color: "#60a5fa" },
  { id: "Cr_Cr2O3", label: "4/3Cr + O₂ → 2/3Cr₂O₃", dg300: -700, slope: 0.172, color: "#10b981" },
  { id: "Al_Al2O3", label: "4/3Al + O₂ → 2/3Al₂O₃", dg300: -1055, slope: 0.212, color: "#ef4444" },
];

export function EllinghamExplorer() {
  const [tempK, setTempK] = useState(1100);

  const mapX = (t: number) => 48 + ((t - 300) / (2100 - 300)) * 380;
  const mapY = (dg: number) => 20 + ((0 - dg) / 1200) * 230;
  const curX = mapX(tempK);

  const values = useMemo(() => {
    const calc = (line: (typeof ELLINGHAM_LINES)[number]) =>
      Math.round(line.dg300 + line.slope * (tempK - 300));
    const cCo = calc(ELLINGHAM_LINES[0]);
    const feO = calc(ELLINGHAM_LINES[2]);
    const crO = calc(ELLINGHAM_LINES[3]);
    const alO = calc(ELLINGHAM_LINES[4]);
    return {
      rows: ELLINGHAM_LINES.map((l) => ({ ...l, val: calc(l) })),
      reducesFe: cCo < feO,
      reducesCr: cCo < crO,
      reducesAl: cCo < alO,
    };
  }, [tempK]);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="rounded-xl border border-border bg-muted/20 p-3 lg:col-span-7">
        <svg viewBox="0 0 460 285" className="h-auto w-full select-none" role="img" aria-label="Ellingham Diagram">
          <line x1="48" y1="20" x2="48" y2="255" stroke="currentColor" strokeOpacity="0.4" />
          <line x1="48" y1="20" x2="430" y2="20" stroke="currentColor" strokeOpacity="0.4" />

          {ELLINGHAM_LINES.map((line) => {
            const y1 = mapY(line.dg300);
            const y2 = mapY(line.dg300 + line.slope * (2100 - 300));
            return (
              <line
                key={line.id}
                x1={mapX(300)}
                y1={y1}
                x2={mapX(2100)}
                y2={y2}
                stroke={line.color}
                strokeWidth="2"
              />
            );
          })}

          <line x1={curX} y1="20" x2={curX} y2="255" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.5" />
          {values.rows.map((r) => (
            <circle key={r.id} cx={curX} cy={mapY(r.val)} r="3.5" fill={r.color} />
          ))}

          <text x="10" y="25" fontSize="9" fill="currentColor" opacity="0.75">0</text>
          <text x="8" y={mapY(-400)} fontSize="9" fill="currentColor" opacity="0.75">-400</text>
          <text x="8" y={mapY(-800)} fontSize="9" fill="currentColor" opacity="0.75">-800</text>
          <text x="6" y={mapY(-1100)} fontSize="9" fill="currentColor" opacity="0.75">-1100</text>
          <text x={mapX(300) - 8} y="272" fontSize="9" fill="currentColor" opacity="0.75">300K</text>
          <text x={mapX(1000) - 12} y="272" fontSize="9" fill="currentColor" opacity="0.75">1000K</text>
          <text x={mapX(1700) - 12} y="272" fontSize="9" fill="currentColor" opacity="0.75">1700K</text>
          <text x={mapX(2100) - 18} y="272" fontSize="9" fill="currentColor" opacity="0.75">2100K</text>
        </svg>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 lg:col-span-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Temperature Cursor
            </span>
            <Badge variant="info" className="font-mono">
              {tempK} K ({tempK - 273}°C)
            </Badge>
          </div>
          <input
            type="range"
            min="350"
            max="2050"
            step="25"
            value={tempK}
            onChange={(e) => setTempK(Number(e.target.value))}
            aria-label="Ellingham temperature Kelvin"
            className="w-full accent-primary cursor-pointer"
          />

          <div className="space-y-1.5 text-xs">
            {values.rows.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-md border border-border bg-muted/25 px-2.5 py-1.5"
              >
                <span className="flex items-center gap-2 font-medium text-foreground">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: r.color }} />
                  {r.label}
                </span>
                <span className="font-mono text-foreground">{r.val} kJ</span>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs space-y-1">
            <p className="font-semibold text-foreground">Carbothermic Reduction Feasibility (via CO):</p>
            <p className="text-muted-foreground">
              • FeO → Fe: <strong className={values.reducesFe ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}>{values.reducesFe ? "Spontaneous" : "Not favorable"}</strong>
            </p>
            <p className="text-muted-foreground">
              • Cr₂O₃ → Cr: <strong className={values.reducesCr ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500"}>{values.reducesCr ? "Spontaneous (>~1500 K)" : "Needs higher T"}</strong>
            </p>
            <p className="text-muted-foreground">
              • Al₂O₃ → Al: <strong className="text-red-500">{values.reducesAl ? "Possible" : "Use Hall–Héroult electrolysis"}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Interactive TTT Diagram & Cooling Paths Explorer                */
/* ------------------------------------------------------------------ */
const TTT_PATHS = [
  {
    id: "furnace",
    label: "Furnace Cool",
    product: "Coarse Pearlite (~15 HRC)",
    desc: "Very slow cooling crosses the upper C-curve; thick alternating α + Fe₃C lamellae.",
    pts: "48,40 165,65 360,110",
    color: "#10b981",
  },
  {
    id: "air",
    label: "Normalizing (Air)",
    product: "Fine Pearlite (~28 HRC)",
    desc: "Moderate cooling near the nose produces finer lamellar spacing and higher strength.",
    pts: "48,40 140,85 260,130",
    color: "#60a5fa",
  },
  {
    id: "austemper",
    label: "Austempering",
    product: "Lower Bainite (~50 HRC)",
    desc: "Rapid quench above Ms (~320°C) + isothermal hold gives tough acicular bainite.",
    pts: "48,40 105,155 360,155",
    color: "#f59e0b",
  },
  {
    id: "quench",
    label: "Water / Oil Quench",
    product: "Untempered Martensite (~64 HRC)",
    desc: "Exceeds Critical Cooling Rate (misses nose), transforming diffusionlessly below Ms (220°C).",
    pts: "48,40 105,165 135,245",
    color: "#ef4444",
  },
] as const;

export function TttDiagramExplorer() {
  const [selectedId, setSelectedId] = useState<(typeof TTT_PATHS)[number]["id"]>("quench");
  const active = TTT_PATHS.find((p) => p.id === selectedId) ?? TTT_PATHS[0];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="rounded-xl border border-border bg-muted/20 p-3 lg:col-span-7">
        <svg viewBox="0 0 460 280" className="h-auto w-full select-none" role="img" aria-label="TTT Diagram">
          <line x1="48" y1="20" x2="48" y2="255" stroke="currentColor" strokeOpacity="0.4" />
          <line x1="48" y1="255" x2="430" y2="255" stroke="currentColor" strokeOpacity="0.4" />

          {/* A1 */}
          <line x1="48" y1="42" x2="425" y2="42" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="4 3" />
          <text x="12" y="45" fontSize="9" fill="currentColor" opacity="0.8">A₁ 727°C</text>

          {/* TTT C-curves (Start & Finish) */}
          <path d="M 380,48 Q 115,105 330,195" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M 410,55 Q 195,112 395,195" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="128" y="108" fontSize="9" fill="currentColor" opacity="0.8">Nose (~550°C)</text>

          {/* Ms & Mf */}
          <line x1="48" y1="200" x2="425" y2="200" stroke="#ef4444" strokeOpacity="0.7" strokeDasharray="4 3" />
          <text x="16" y="203" fontSize="9" fill="#ef4444">Ms ~220°C</text>
          <line x1="48" y1="240" x2="425" y2="240" stroke="#ef4444" strokeOpacity="0.45" strokeDasharray="4 3" />
          <text x="16" y="243" fontSize="9" fill="#ef4444">Mf</text>

          {/* Active Cooling Path */}
          <polyline
            fill="none"
            stroke={active.color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={active.pts}
          />
          <text x="310" y="272" fontSize="9" fill="currentColor" opacity="0.7">Log Time (seconds →)</text>
        </svg>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 lg:col-span-5">
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Select Heat-Treatment Path
          </span>
          <div className="grid grid-cols-2 gap-2">
            {TTT_PATHS.map((p) => (
              <Button
                key={p.id}
                type="button"
                size="sm"
                variant={p.id === selectedId ? "default" : "outline"}
                className="justify-start text-xs"
                onClick={() => setSelectedId(p.id)}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-muted/30 p-3.5 space-y-1.5">
            <Badge variant="info" className="font-mono text-[11px]">
              {active.product}
            </Badge>
            <p className="text-xs leading-relaxed text-muted-foreground pt-1">
              {active.desc}
            </p>
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground">
          Alloying additions (Cr, Mo, Ni, Mn) shift the C-curve nose to the <strong>right</strong>, lowering Critical Cooling Rate and raising hardenability.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Interactive Mohr's Circle + Yield Surface Calculator            */
/* ------------------------------------------------------------------ */
export function MohrYieldExplorer() {
  const [sx, setSx] = useState(120);
  const [sy, setSy] = useState(-40);
  const [txy, setTxy] = useState(60);

  const calc = useMemo(() => {
    const center = (sx + sy) / 2;
    const radius = Math.sqrt(((sx - sy) / 2) ** 2 + txy ** 2);
    const s1 = center + radius;
    const s2 = center - radius;
    const tresca = Math.max(Math.abs(s1 - s2), Math.abs(s1), Math.abs(s2));
    const vonMises = Math.sqrt(s1 * s1 - s1 * s2 + s2 * s2);
    return { center, radius, s1, s2, tresca, vonMises };
  }, [sx, sy, txy]);

  const maxSpan = Math.max(150, Math.abs(calc.s1) + 30, Math.abs(calc.s2) + 30, calc.radius + 30);
  const scale = 100 / maxSpan;
  const cx = 140 + calc.center * scale;
  const cy = 125;
  const rPx = Math.max(4, calc.radius * scale);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="rounded-xl border border-border bg-muted/20 p-3 lg:col-span-6">
        <svg viewBox="0 0 280 250" className="mx-auto h-auto max-h-64 w-full select-none" role="img" aria-label="Mohr Circle">
          <line x1="15" y1="125" x2="265" y2="125" stroke="currentColor" strokeOpacity="0.35" />
          <line x1="140" y1="15" x2="140" y2="235" stroke="currentColor" strokeOpacity="0.35" />

          <circle
            cx={cx}
            cy={cy}
            r={rPx}
            fill="rgba(59, 130, 246, 0.12)"
            stroke="#60a5fa"
            strokeWidth="2"
          />
          <circle cx={140 + calc.s1 * scale} cy={cy} r="4" fill="#10b981" />
          <circle cx={140 + calc.s2 * scale} cy={cy} r="4" fill="#ef4444" />
          <circle cx={cx} cy={cy - rPx} r="3.5" fill="#f59e0b" />

          <text x="248" y="120" fontSize="9" fill="currentColor" opacity="0.7">σ</text>
          <text x="145" y="25" fontSize="9" fill="currentColor" opacity="0.7">τ</text>
          <text x={Math.min(235, 140 + calc.s1 * scale + 5)} y="140" fontSize="9" fill="#10b981" fontWeight="600">
            σ₁={calc.s1.toFixed(0)}
          </text>
          <text x={Math.max(12, 140 + calc.s2 * scale - 28)} y="140" fontSize="9" fill="#ef4444" fontWeight="600">
            σ₂={calc.s2.toFixed(0)}
          </text>
        </svg>
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-card p-4 lg:col-span-6">
        <div className="grid grid-cols-3 gap-2.5">
          <div>
            <Label htmlFor="sx" className="text-[11px]">σₓ (MPa)</Label>
            <Input
              id="sx"
              type="number"
              value={sx}
              onChange={(e) => setSx(Number(e.target.value) || 0)}
              className="mt-1 h-8 font-mono text-xs"
            />
          </div>
          <div>
            <Label htmlFor="sy" className="text-[11px]">σᵧ (MPa)</Label>
            <Input
              id="sy"
              type="number"
              value={sy}
              onChange={(e) => setSy(Number(e.target.value) || 0)}
              className="mt-1 h-8 font-mono text-xs"
            />
          </div>
          <div>
            <Label htmlFor="txy" className="text-[11px]">τₓᵧ (MPa)</Label>
            <Input
              id="txy"
              type="number"
              value={txy}
              onChange={(e) => setTxy(Number(e.target.value) || 0)}
              className="mt-1 h-8 font-mono text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-7 text-[11px]"
            onClick={() => {
              setSx(100);
              setSy(0);
              setTxy(0);
            }}
          >
            Uniaxial
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-7 text-[11px]"
            onClick={() => {
              setSx(0);
              setSy(0);
              setTxy(80);
            }}
          >
            Pure Shear
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-7 text-[11px]"
            onClick={() => {
              setSx(140);
              setSy(70);
              setTxy(0);
            }}
          >
            Thin Cylinder (2:1)
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg border border-border bg-muted/25 p-2.5">
            <p className="text-[11px] text-muted-foreground">Principal (σ₁, σ₂)</p>
            <p className="mt-0.5 font-mono font-semibold text-foreground">
              {calc.s1.toFixed(1)}, {calc.s2.toFixed(1)} MPa
            </p>
          </div>
          <div className="rounded-lg border border-border bg-muted/25 p-2.5">
            <p className="text-[11px] text-muted-foreground">In-Plane τₘₐₓ</p>
            <p className="mt-0.5 font-mono font-semibold text-amber-600 dark:text-amber-400">
              {calc.radius.toFixed(1)} MPa
            </p>
          </div>
          <div className="rounded-lg border border-border bg-muted/25 p-2.5">
            <p className="text-[11px] text-muted-foreground">Tresca Eq. Stress</p>
            <p className="mt-0.5 font-mono font-semibold text-foreground">
              {calc.tresca.toFixed(1)} MPa
            </p>
          </div>
          <div className="rounded-lg border border-border bg-muted/25 p-2.5">
            <p className="text-[11px] text-muted-foreground">von Mises σ_vm</p>
            <p className="mt-0.5 font-mono font-semibold text-primary">
              {calc.vonMises.toFixed(1)} MPa
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Interactive XRD & Crystal Lattice Explorer                      */
/* ------------------------------------------------------------------ */
const CRYSTAL_PEAKS = {
  SC: {
    label: "Simple Cubic (SC)",
    rule: "All (h,k,l) allowed",
    apf: "52%",
    aRel: "a = 2R",
    peaks: [
      { hkl: "100", s: 1 },
      { hkl: "110", s: 2 },
      { hkl: "111", s: 3 },
      { hkl: "200", s: 4 },
      { hkl: "210", s: 5 },
      { hkl: "211", s: 6 },
    ],
  },
  BCC: {
    label: "Body-Centred Cubic (BCC)",
    rule: "h + k + l = even",
    apf: "68%",
    aRel: "a = 4R/√3",
    peaks: [
      { hkl: "110", s: 2 },
      { hkl: "200", s: 4 },
      { hkl: "211", s: 6 },
      { hkl: "220", s: 8 },
      { hkl: "310", s: 10 },
      { hkl: "222", s: 12 },
    ],
  },
  FCC: {
    label: "Face-Centred Cubic (FCC)",
    rule: "h, k, l all odd or all even",
    apf: "74%",
    aRel: "a = 2√2 R",
    peaks: [
      { hkl: "111", s: 3 },
      { hkl: "200", s: 4 },
      { hkl: "220", s: 8 },
      { hkl: "311", s: 11 },
      { hkl: "222", s: 12 },
      { hkl: "400", s: 16 },
    ],
  },
  DC: {
    label: "Diamond Cubic (DC)",
    rule: "FCC + (h+k+l = 4n or odd)",
    apf: "34%",
    aRel: "a = 8R/√3",
    peaks: [
      { hkl: "111", s: 3 },
      { hkl: "220", s: 8 },
      { hkl: "311", s: 11 },
      { hkl: "400", s: 16 },
      { hkl: "331", s: 19 },
    ],
  },
} as const;

export function XrdLatticeExplorer() {
  const [lattice, setLattice] = useState<keyof typeof CRYSTAL_PEAKS>("FCC");
  const info = CRYSTAL_PEAKS[lattice];
  const baseS = info.peaks[0].s;

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(CRYSTAL_PEAKS) as Array<keyof typeof CRYSTAL_PEAKS>).map((k) => (
            <Button
              key={k}
              type="button"
              size="sm"
              variant={k === lattice ? "default" : "outline"}
              className="h-7 font-mono text-xs"
              onClick={() => setLattice(k)}
            >
              {k}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <Badge variant="secondary" className="font-mono">APF: {info.apf}</Badge>
          <Badge variant="outline" className="font-mono">{info.aRel}</Badge>
          <Badge variant="info">{info.rule}</Badge>
        </div>
      </div>

      {/* XRD Stick Pattern SVG */}
      <div className="rounded-lg border border-border bg-muted/20 p-3">
        <svg viewBox="0 0 460 120" className="h-auto w-full select-none" role="img" aria-label="XRD Diffraction Peak Ratios">
          <line x1="25" y1="92" x2="440" y2="92" stroke="currentColor" strokeOpacity="0.4" />
          {info.peaks.map((pk, idx) => {
            const x = 38 + (pk.s / 20) * 390;
            const h = idx === 0 ? 58 : Math.max(22, 56 - idx * 6);
            return (
              <g key={pk.hkl}>
                <line
                  x1={x}
                  y1={92}
                  x2={x}
                  y2={92 - h}
                  stroke="#60a5fa"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <text x={x - 10} y={88 - h} fontSize="9" fill="currentColor" fontWeight="600">
                  ({pk.hkl})
                </text>
                <text x={x - 6} y="106" fontSize="8.5" fill="currentColor" opacity="0.75">
                  {pk.s}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-1 text-center font-mono text-[11px] text-muted-foreground">
          h²+k²+l² sequence: {info.peaks.map((p) => p.s).join(" : ")} (Normalized sin²θ ratio:{" "}
          {info.peaks.map((p) => (p.s / baseS).toFixed(2).replace(/\.00$/, "")).join(" : ")})
        </p>
      </div>
    </div>
  );
}
