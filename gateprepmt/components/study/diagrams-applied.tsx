"use client";

import React, { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/* 8. Pipe Flow Velocity Profile & Transport Analogies */
export function PipeBoundaryTransportDiagram() {
  const [flowRegime, setFlowRegime] = useState<"laminar" | "turbulent">("laminar");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <Button
            type="button"
            size="sm"
            variant={flowRegime === "laminar" ? "default" : "outline"}
            onClick={() => setFlowRegime("laminar")}
          >
            Laminar (Re &lt; 2100)
          </Button>
          <Button
            type="button"
            size="sm"
            variant={flowRegime === "turbulent" ? "default" : "outline"}
            onClick={() => setFlowRegime("turbulent")}
          >
            Turbulent (Re &gt; 4000)
          </Button>
        </div>
        <Badge variant="outline" className="font-mono">
          {flowRegime === "laminar" ? "v_avg = 0.5 v_max | f = 16/Re" : "Flattened core | v_avg ≈ 0.82 v_max"}
        </Badge>
      </div>

      <svg viewBox="0 0 540 190" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="40" y1="30" x2="500" y2="30" className="stroke-foreground" strokeWidth="2" />
        <line x1="40" y1="160" x2="500" y2="160" className="stroke-foreground" strokeWidth="2" />
        <line x1="40" y1="95" x2="500" y2="95" className="stroke-border" strokeDasharray="4 4" />
        <line x1="170" y1="30" x2="170" y2="160" className="stroke-muted-foreground" />
        {flowRegime === "laminar" ? (
          <path d="M 170,30 Q 430,95 170,160" fill="none" className="stroke-primary" strokeWidth="2.8" />
        ) : (
          <path d="M 170,30 Q 290,34 315,95 Q 290,156 170,160" fill="none" className="stroke-amber-500" strokeWidth="2.8" />
        )}
        {[46, 70, 95, 120, 144].map((y) => {
          const rNorm = Math.abs(y - 95) / 65;
          const len = flowRegime === "laminar" ? 130 * (1 - rNorm * rNorm) : 135 * Math.pow(1 - rNorm, 1 / 7);
          return (
            <line
              key={y}
              x1="170"
              y1={y}
              x2={170 + len}
              y2={y}
              className={flowRegime === "laminar" ? "stroke-primary/70" : "stroke-amber-500/70"}
              strokeWidth="2"
            />
          );
        })}
        <text x="270" y="180" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          {flowRegime === "laminar"
            ? "Hagen–Poiseuille: vz(r) = vmax[1 - (r/R)²], Q = πΔPR⁴ / (8μL)"
            : "Turbulent eddy diffusivity flattens velocity profile across core"}
        </text>
      </svg>
    </div>
  );
}

/* 9. Interactive Biot Number & Lumped Heat Conduction Explorer */
export function BiotLumpedHeatDiagram() {
  const [h, setH] = useState(40);
  const [k, setK] = useState(25);
  const L = 0.05; // 5 cm half thickness
  const bi = (h * L) / k;
  const lumpedValid = bi < 0.1;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">L_c = 0.05 m | Bi = {bi.toFixed(3)}</Badge>
        <Badge variant={lumpedValid ? "info" : "warning"}>
          {lumpedValid ? "Bi < 0.1: Lumped Capacitance Valid" : "Bi ≥ 0.1: Internal T Gradient Significant"}
        </Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-xs text-muted-foreground">
        <label className="flex items-center justify-between gap-2">
          <span>Convection h ({h} W/m²K):</span>
          <input type="range" min="10" max="800" step="10" value={h} onChange={(e) => setH(Number(e.target.value))} className="w-32 accent-primary" />
        </label>
        <label className="flex items-center justify-between gap-2">
          <span>Solid k ({k} W/m·K):</span>
          <input type="range" min="5" max="200" step="5" value={k} onChange={(e) => setK(Number(e.target.value))} className="w-32 accent-primary" />
        </label>
      </div>

      <svg viewBox="0 0 520 175" className="w-full rounded-xl border border-border bg-muted/20">
        <rect x="85" y="25" width="350" height="120" className="fill-card stroke-border" strokeWidth="1.5" />
        <line x1="260" y1="25" x2="260" y2="145" className="stroke-border" strokeDasharray="4 4" />
        <path
          d={
            lumpedValid
              ? "M 85,54 Q 260,50 435,54"
              : `M 85,${Math.min(132, 65 + Math.min(60, bi * 22))} Q 260,42 435,${Math.min(132, 65 + Math.min(60, bi * 22))}`
          }
          fill="none"
          className={lumpedValid ? "stroke-emerald-500" : "stroke-amber-500"}
          strokeWidth="2.8"
        />
        <text x="260" y="162" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          Left Wall (-L) ← Centerline T_max → Right Wall (+L)
        </text>
      </svg>
    </div>
  );
}

/* 10. Blast Furnace Thermal Zones & Slag Basicity Sulfur Partition */
export function BlastFurnaceRistDiagram() {
  const [basicity, setBasicity] = useState(1.15);
  const lsEstimate = Math.round(18 * Math.pow(basicity, 2.4));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">Basicity CaO/SiO₂ = {basicity.toFixed(2)}</Badge>
        <Badge variant="info" className="font-mono">Sulfur Partition Ls = (%S)/[%S] ≈ {lsEstimate}</Badge>
      </div>
      <input
        type="range"
        min="0.85"
        max="1.45"
        step="0.05"
        value={basicity}
        onChange={(e) => setBasicity(Number(e.target.value))}
        className="w-full accent-primary"
      />
      <svg viewBox="0 0 540 215" className="w-full rounded-xl border border-border bg-muted/20">
        {/* Furnace shaft profile */}
        <polygon points="105,22 155,22 185,125 165,165 165,195 95,195 95,165 75,125" className="fill-card stroke-border" strokeWidth="1.8" />
        <line x1="88" y1="68" x2="172" y2="68" className="stroke-primary/50" strokeDasharray="3 3" />
        <line x1="78" y1="125" x2="182" y2="125" className="stroke-amber-500/70" strokeDasharray="3 3" />
        <line x1="95" y1="168" x2="165" y2="168" className="stroke-rose-500" />
        <text x="130" y="48" textAnchor="middle" fontSize="10" className="fill-primary font-semibold">200–700°C</text>
        <text x="130" y="98" textAnchor="middle" fontSize="10" className="fill-amber-500 font-semibold">950°C Reserve</text>
        <text x="130" y="150" textAnchor="middle" fontSize="10" className="fill-rose-500 font-semibold">Bosh ~1500°C</text>
        <text x="130" y="185" textAnchor="middle" fontSize="10" className="fill-foreground font-mono">Slag + Hot Metal</text>

        {/* Zone Descriptions */}
        <rect x="215" y="20" width="305" height="175" rx="10" className="fill-card stroke-border" />
        <text x="230" y="44" fontSize="11.5" className="fill-foreground font-bold">Key Blast Furnace Reactions</text>
        <text x="230" y="68" fontSize="10.5" className="fill-primary font-medium">1. Stack (&lt;900°C): Indirect reduction by CO</text>
        <text x="242" y="84" fontSize="10" className="fill-muted-foreground font-mono">Fe₂O₃ → Fe₃O₄ → FeO → Fe</text>
        <text x="230" y="108" fontSize="10.5" className="fill-amber-500 font-medium">2. Thermal Reserve (~950°C): Boudouard</text>
        <text x="242" y="124" fontSize="10" className="fill-muted-foreground font-mono">C + CO₂ ⇌ 2CO (solution loss, ΔH &gt; 0)</text>
        <text x="230" y="148" fontSize="10.5" className="fill-rose-500 font-medium">3. Hearth (~1500°C): Desulfurization</text>
        <text x="242" y="164" fontSize="10" className="fill-muted-foreground font-mono">[S] + (O²⁻) + C → (S²⁻) + CO(g)</text>
        <text x="242" y="182" fontSize="10" className="fill-emerald-500 font-semibold">Favored by: High Basicity, High T, Low pO₂</text>
      </svg>
    </div>
  );
}

/* 11. BOF vs AOD Stainless Refining Diagram */
export function SteelmakingRefiningDiagram() {
  const [pCo, setPCo] = useState(0.2);
  const crEquil = (18 * (0.2 / Math.max(0.05, pCo))).toFixed(1);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">AOD Gas Dilution: p_CO = {pCo.toFixed(2)} atm</Badge>
        <Badge variant="info" className="font-mono">Protected Cr/C selectivity ↑ as p_CO ↓ ({crEquil} index)</Badge>
      </div>
      <input
        type="range"
        min="0.05"
        max="1.0"
        step="0.05"
        value={pCo}
        onChange={(e) => setPCo(Number(e.target.value))}
        className="w-full accent-primary"
      />
      <svg viewBox="0 0 540 190" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="55" y1="162" x2="495" y2="162" className="stroke-border" strokeWidth="1.5" />
        <line x1="55" y1="22" x2="55" y2="162" className="stroke-border" strokeWidth="1.5" />
        {/* BOF Curves: Si/Mn drop fast, C drops linearly mid-blow, P drops late */}
        <path d="M 55,60 Q 110,145 210,158" fill="none" className="stroke-emerald-500" strokeWidth="2.2" />
        <path d="M 55,35 L 130,45 L 400,152 L 480,158" fill="none" className="stroke-primary" strokeWidth="2.4" />
        <path d="M 55,85 Q 210,88 330,138 L 480,154" fill="none" className="stroke-amber-500" strokeWidth="2.2" />
        <text x="115" y="138" fontSize="10" className="fill-emerald-500 font-bold">Si, Mn</text>
        <text x="275" y="96" fontSize="10.5" className="fill-primary font-bold">Carbon (CO boil)</text>
        <text x="375" y="128" fontSize="10" className="fill-amber-500 font-bold">Phosphorus (needs low T, high FeO)</text>
        <text x="275" y="180" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          BOF Blowing Time (0% → 100%)
        </text>
      </svg>
    </div>
  );
}

/* 12. Interactive Mohr's Circle + Tresca/von Mises Yield Envelope */
export function MohrYieldDiagram() {
  const [sx, setSx] = useState(220);
  const [sy, setSy] = useState(60);
  const [txy, setTxy] = useState(90);
  const sigmaY = 300;

  const { s1, s2, tauMax, vm, tresca } = useMemo(() => {
    const avg = (sx + sy) / 2;
    const rad = Math.sqrt(Math.pow((sx - sy) / 2, 2) + txy * txy);
    const p1 = avg + rad;
    const p2 = avg - rad;
    const vmVal = Math.sqrt(p1 * p1 - p1 * p2 + p2 * p2);
    const trVal = Math.max(Math.abs(p1 - p2), Math.abs(p1), Math.abs(p2));
    return { s1: p1, s2: p2, tauMax: rad, vm: vmVal, tresca: trVal };
  }, [sx, sy, txy]);

  const mapS = (val: number) => 135 + (val / 400) * 90;
  const cx = mapS((s1 + s2) / 2);
  const rPx = Math.max(2, (tauMax / 400) * 90);

  return (
    <div className="space-y-3">
      <div className="grid gap-2.5 sm:grid-cols-3 text-xs text-muted-foreground">
        <label className="flex flex-col gap-1">
          <span>σx = {sx} MPa</span>
          <input type="range" min="-250" max="300" step="10" value={sx} onChange={(e) => setSx(Number(e.target.value))} className="accent-primary" />
        </label>
        <label className="flex flex-col gap-1">
          <span>σy = {sy} MPa</span>
          <input type="range" min="-250" max="300" step="10" value={sy} onChange={(e) => setSy(Number(e.target.value))} className="accent-primary" />
        </label>
        <label className="flex flex-col gap-1">
          <span>τxy = {txy} MPa</span>
          <input type="range" min="0" max="200" step="10" value={txy} onChange={(e) => setTxy(Number(e.target.value))} className="accent-primary" />
        </label>
      </div>

      <svg viewBox="0 0 540 210" className="w-full rounded-xl border border-border bg-muted/20">
        {/* Left: Mohr Circle */}
        <rect x="12" y="12" width="250" height="186" rx="10" className="fill-card stroke-border" />
        <line x1="25" y1="105" x2="250" y2="105" className="stroke-border" />
        <line x1="135" y1="26" x2="135" y2="184" className="stroke-border" />
        <circle cx={cx} cy="105" r={rPx} className="fill-primary/15 stroke-primary" strokeWidth="2.2" />
        <text x="137" y="192" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">
          σ₁={s1.toFixed(0)}, σ₂={s2.toFixed(0)}, τmax={tauMax.toFixed(0)}
        </text>

        {/* Right: Yield Locus (σy = 300 MPa) */}
        <rect x="278" y="12" width="250" height="186" rx="10" className="fill-card stroke-border" />
        <line x1="295" y1="105" x2="510" y2="105" className="stroke-border" />
        <line x1="403" y1="26" x2="403" y2="184" className="stroke-border" />
        {/* Tresca Hexagon (scaled sigmaY=300 -> 58px) */}
        <polygon
          points="461,105 461,47 403,47 345,105 345,163 403,163"
          className="fill-none stroke-amber-500"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        {/* von Mises Ellipse */}
        <ellipse
          cx="403"
          cy="105"
          rx="66"
          ry="40"
          transform="rotate(-45 403 105)"
          className="fill-primary/10 stroke-primary"
          strokeWidth="2"
        />
        {/* State Dot */}
        <circle
          cx={403 + (s1 / sigmaY) * 58}
          cy={105 - (s2 / sigmaY) * 58}
          r="5"
          className={vm >= sigmaY ? "fill-rose-500" : "fill-emerald-500"}
        />
        <text x="403" y="192" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">
          σ_vm={vm.toFixed(0)} | Tresca={tresca.toFixed(0)} (σy=300)
        </text>
      </svg>
    </div>
  );
}

/* 13. Dislocation Pile-up & Hall-Petch Schematic */
export function DislocationHallPetchDiagram() {
  return (
    <svg viewBox="0 0 540 190" className="w-full rounded-xl border border-border bg-muted/20" role="img" aria-label="Dislocation pile-up against grain boundary">
      <rect x="18" y="16" width="504" height="158" rx="10" className="fill-card stroke-border" />
      <text x="270" y="38" textAnchor="middle" fontSize="12" className="fill-foreground font-bold">
        Grain Boundary Dislocation Pile-Up (Hall–Petch Strengthening)
      </text>
      {/* Grain boundary vertical wall */}
      <line x1="340" y1="48" x2="340" y2="155" className="stroke-amber-500" strokeWidth="3.5" />
      <text x="352" y="64" fontSize="10.5" className="fill-amber-500 font-bold">Grain Boundary Barrier</text>
      {/* Slip plane */}
      <line x1="50" y1="115" x2="340" y2="115" className="stroke-primary" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* Piled up edge dislocations ⊥ */}
      {[120, 185, 240, 282, 312, 330].map((x, idx) => (
        <g key={idx}>
          <line x1={x} y1="95" x2={x} y2="115" className="stroke-primary" strokeWidth="2.2" />
          <line x1={x - 6} y1="115" x2={x + 6} y2="115" className="stroke-primary" strokeWidth="2.2" />
        </g>
      ))}
      <text x="270" y="165" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
        Slip length d/2 limits pile-up n → σ_y = σ_0 + k_y · d^(-1/2)
      </text>
    </svg>
  );
}

/* 14. Interactive Fracture Toughness K_IC & Creep Stages */
export function FractureParisCreepDiagram() {
  const [stress, setStress] = useState(250);
  const [crackMm, setCrackMm] = useState(2.0);
  const kic = 45; // MPa sqrt(m)
  const kApplied = stress * Math.sqrt(Math.PI * (crackMm / 1000));
  const safe = kApplied < kic;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">
          K_I = {kApplied.toFixed(1)} MPa√m (K_IC = {kic} MPa√m)
        </Badge>
        <Badge variant={safe ? "info" : "warning"}>
          {safe ? `Safe (SF = ${(kic / Math.max(0.1, kApplied)).toFixed(2)})` : "UNSTABLE FRACTURE (K_I ≥ K_IC)"}
        </Badge>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 text-xs text-muted-foreground">
        <label className="flex items-center justify-between gap-2">
          <span>Stress σ ({stress} MPa):</span>
          <input type="range" min="50" max="600" step="10" value={stress} onChange={(e) => setStress(Number(e.target.value))} className="w-32 accent-primary" />
        </label>
        <label className="flex items-center justify-between gap-2">
          <span>Half-crack a ({crackMm.toFixed(1)} mm):</span>
          <input type="range" min="0.5" max="10" step="0.5" value={crackMm} onChange={(e) => setCrackMm(Number(e.target.value))} className="w-32 accent-primary" />
        </label>
      </div>
      <svg viewBox="0 0 540 175" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="45" y1="150" x2="500" y2="150" className="stroke-border" strokeWidth="1.5" />
        <line x1="45" y1="20" x2="45" y2="150" className="stroke-border" strokeWidth="1.5" />
        {/* 3-stage creep curve */}
        <path d="M 45,148 Q 70,112 135,104 L 365,78 Q 435,66 470,22" fill="none" className="stroke-primary" strokeWidth="2.5" />
        <line x1="135" y1="25" x2="135" y2="150" className="stroke-border" strokeDasharray="3 3" />
        <line x1="365" y1="25" x2="365" y2="150" className="stroke-border" strokeDasharray="3 3" />
        <text x="90" y="138" textAnchor="middle" fontSize="10" className="fill-muted-foreground">I. Primary</text>
        <text x="250" y="138" textAnchor="middle" fontSize="10" className="fill-primary font-bold">II. Steady-State (ε̇s = const)</text>
        <text x="430" y="138" textAnchor="middle" fontSize="10" className="fill-rose-500 font-semibold">III. Tertiary</text>
      </svg>
    </div>
  );
}

/* 15. Interactive Flat Rolling Bite & Friction Hill */
export function RollingForgingDiagram() {
  const [mu, setMu] = useState(0.18);
  const [diamMm, setDiamMm] = useState(400);
  const R = diamMm / 2;
  const maxDraft = mu * mu * R;
  const maxAngleDeg = (Math.atan(mu) * 180) / Math.PI;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">R = {R} mm | μ = {mu.toFixed(2)}</Badge>
        <Badge variant="info" className="font-mono">Δh_max = μ²R = {maxDraft.toFixed(2)} mm (α_max = {maxAngleDeg.toFixed(1)}°)</Badge>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 text-xs text-muted-foreground">
        <label className="flex items-center justify-between gap-2">
          <span>Friction μ ({mu.toFixed(2)}):</span>
          <input type="range" min="0.05" max="0.40" step="0.01" value={mu} onChange={(e) => setMu(Number(e.target.value))} className="w-32 accent-primary" />
        </label>
        <label className="flex items-center justify-between gap-2">
          <span>Roll Dia D ({diamMm} mm):</span>
          <input type="range" min="200" max="800" step="20" value={diamMm} onChange={(e) => setDiamMm(Number(e.target.value))} className="w-32 accent-primary" />
        </label>
      </div>
      <svg viewBox="0 0 540 175" className="w-full rounded-xl border border-border bg-muted/20">
        {/* Friction hill */}
        <line x1="110" y1="145" x2="430" y2="145" className="stroke-border" strokeWidth="1.5" />
        <polyline
          points={`150,145 150,105 280,${Math.max(25, 105 - mu * 210)} 390,105 390,145`}
          className="fill-primary/15 stroke-primary"
          strokeWidth="2.4"
        />
        <line x1="280" y1="25" x2="280" y2="145" className="stroke-amber-500" strokeDasharray="4 3" />
        <text x="280" y="162" textAnchor="middle" fontSize="10.5" className="fill-amber-500 font-bold">
          Neutral Point (v_strip = v_roll) | Friction Hill Peak
        </text>
      </svg>
    </div>
  );
}

/* 16. Interactive Constitutional Supercooling & Chvorinov Rule */
export function ChvorinovSupercoolingDiagram() {
  const [gradRatio, setGradRatio] = useState(0.6);
  const mode =
    gradRatio >= 1.0
      ? "Planar Front (No Constitutional Supercooling)"
      : gradRatio >= 0.45
        ? "Cellular Growth (Moderate Supercooling)"
        : "Dendritic Growth (Steep Constitutional Supercooling)";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">G / G_crit = {gradRatio.toFixed(2)}</Badge>
        <Badge variant={gradRatio >= 1 ? "info" : "warning"}>{mode}</Badge>
      </div>
      <label className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Thermal Gradient Ratio G / G_crit:</span>
        <input type="range" min="0.2" max="1.4" step="0.05" value={gradRatio} onChange={(e) => setGradRatio(Number(e.target.value))} className="w-44 accent-primary" />
      </label>
      <svg viewBox="0 0 540 175" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="120" y1="20" x2="120" y2="155" className="stroke-border" strokeWidth="1.5" />
        <line x1="120" y1="155" x2="480" y2="155" className="stroke-border" strokeWidth="1.5" />
        {/* Equilibrium Liquidus Te(x) rising ahead of S/L interface */}
        <path d="M 120,115 Q 240,65 440,58" fill="none" className="stroke-primary" strokeWidth="2.4" />
        {/* Actual liquid temperature TL */}
        <line
          x1="120"
          y1="115"
          x2="440"
          y2={115 - gradRatio * 68}
          className={gradRatio < 1 ? "stroke-rose-500" : "stroke-emerald-500"}
          strokeWidth="2.4"
        />
        <text x="275" y="170" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          Distance ahead of S/L interface (x) — Zone where T_actual &lt; T_L is supercooled
        </text>
      </svg>
    </div>
  );
}

/* 20. Interactive Unreacted Shrinking-Core Reduction Model */
export function ShrinkingCoreDiagram() {
  const [regime, setRegime] = useState<"film" | "ash" | "chem">("chem");
  const [tRatio, setTRatio] = useState(0.5);

  const xb = useMemo(() => {
    if (regime === "film") return tRatio;
    if (regime === "chem") return 1 - Math.pow(1 - tRatio, 3);
    // Approximate ash diffusion conversion inverse cleanly for visual preview
    let best = 0;
    for (let x = 0; x <= 1; x += 0.005) {
      const f = 1 - 3 * Math.pow(1 - x, 2 / 3) + 2 * (1 - x);
      if (f <= tRatio) best = x;
    }
    return best;
  }, [regime, tRatio]);

  const rcPx = 55 * Math.pow(Math.max(0, 1 - xb), 1 / 3);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <Button type="button" size="sm" variant={regime === "film" ? "default" : "outline"} onClick={() => setRegime("film")}>
            Gas Film (t/τ = X_B)
          </Button>
          <Button type="button" size="sm" variant={regime === "ash" ? "default" : "outline"} onClick={() => setRegime("ash")}>
            Ash Diffusion (τ ∝ R²)
          </Button>
          <Button type="button" size="sm" variant={regime === "chem" ? "default" : "outline"} onClick={() => setRegime("chem")}>
            Chemical Interface (τ ∝ R)
          </Button>
        </div>
        <Badge variant="outline" className="font-mono">X_B = {(xb * 100).toFixed(0)}%</Badge>
      </div>

      <label className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Dimensionless Time t / τ ({tRatio.toFixed(2)}):</span>
        <input type="range" min="0" max="1" step="0.02" value={tRatio} onChange={(e) => setTRatio(Number(e.target.value))} className="w-44 accent-primary" />
      </label>

      <svg viewBox="0 0 520 175" className="w-full rounded-xl border border-border bg-muted/20">
        {/* Pellet outer radius & shrinking unreacted core */}
        <circle cx="135" cy="88" r="55" className="fill-emerald-500/20 stroke-emerald-500" strokeWidth="2" />
        <circle cx="135" cy="88" r={rcPx} className="fill-amber-500/45 stroke-amber-500" strokeWidth="2" />
        <text x="135" y="160" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">
          Core r_c/R = {Math.pow(Math.max(0, 1 - xb), 1 / 3).toFixed(2)}
        </text>
        <text x="235" y="65" fontSize="11" className="fill-foreground font-semibold">
          {regime === "film" ? "External Film Control: τ ∝ R¹·⁵" : regime === "ash" ? "Porous Shell Diffusion: τ ∝ R²" : "Surface Chemical Control: τ ∝ R"}
        </text>
        <text x="235" y="88" fontSize="10" className="fill-muted-foreground font-mono">
          Porous product shell (green) grows inward over oxide core (amber)
        </text>
        <text x="235" y="110" fontSize="10" className="fill-primary font-mono">
          Halving pellet R cuts τ by {regime === "ash" ? "4×" : regime === "chem" ? "2×" : "~2.8×"}
        </text>
      </svg>
    </div>
  );
}

/* 21. Interactive Froth Flotation Selectivity Diagram */
export function FrothFlotationDiagram() {
  const [stage, setStage] = useState<"bulk" | "depress" | "activate">("depress");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <Button type="button" size="sm" variant={stage === "bulk" ? "default" : "outline"} onClick={() => setStage("bulk")}>
            Xanthate Collector Only
          </Button>
          <Button type="button" size="sm" variant={stage === "depress" ? "default" : "outline"} onClick={() => setStage("depress")}>
            + NaCN Depressant
          </Button>
          <Button type="button" size="sm" variant={stage === "activate" ? "default" : "outline"} onClick={() => setStage("activate")}>
            + CuSO₄ Activator (Zn Circuit)
          </Button>
        </div>
      </div>

      <svg viewBox="0 0 520 185" className="w-full rounded-xl border border-border bg-muted/20">
        <rect x="65" y="55" width="390" height="105" rx="8" className="fill-primary/8 stroke-border" strokeWidth="1.5" />
        <rect x="65" y="25" width="390" height="30" rx="6" className="fill-amber-500/20 stroke-amber-500/50" />
        <text x="260" y="44" textAnchor="middle" fontSize="11" className="fill-amber-600 dark:fill-amber-300 font-bold">
          {stage === "bulk"
            ? "Froth Concentrate: PbS + ZnS + FeS₂ (all hydrophobic)"
            : stage === "depress"
              ? "Froth Concentrate: PbS Floats Cleanly (Hydrophobic)"
              : "Froth Concentrate: Activated ZnS Floats Cleanly"}
        </text>
        <text x="260" y="112" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          Rising Air Bubbles + Frother (Pine oil / MIBC)
        </text>
        <text x="260" y="146" textAnchor="middle" fontSize="10.5" className="fill-foreground font-semibold">
          {stage === "bulk"
            ? "Tailings: Hydrophilic SiO₂ Gangue Sinks"
            : stage === "depress"
              ? "Tailings / Pulp: Depressed ZnS + FeS₂ + SiO₂ Sink"
              : "Tailings: Depressed FeS₂ + SiO₂ Remain"}
        </text>
      </svg>
    </div>
  );
}

/* 22. Interactive Conical Wire-Drawing Die Angle Optimization */
export function WireDrawingFldDiagram() {
  const [halfAngle, setHalfAngle] = useState(10);
  // Illustrative friction (~1/sin alpha) vs redundant shear (~tan alpha)
  const fricCost = 58 / Math.max(2, halfAngle);
  const redCost = 0.72 * halfAngle;
  const totalRelative = 18 + fricCost + redCost;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">Die half-angle α = {halfAngle}°</Badge>
        <Badge variant={halfAngle >= 7 && halfAngle <= 12 ? "info" : "warning"} className="font-mono">
          {halfAngle < 7 ? "Excess Die Friction" : halfAngle > 13 ? "High Redundant Shear / Burst Risk" : "Optimal Die Window (α*)"}
        </Badge>
      </div>

      <label className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Conical Die Half-Angle α ({halfAngle}°):</span>
        <input type="range" min="2" max="24" step="1" value={halfAngle} onChange={(e) => setHalfAngle(Number(e.target.value))} className="w-44 accent-primary" />
      </label>

      <svg viewBox="0 0 520 180" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="55" y1="20" x2="55" y2="152" className="stroke-border" strokeWidth="1.5" />
        <line x1="55" y1="152" x2="480" y2="152" className="stroke-border" strokeWidth="1.5" />
        {/* Friction falls with alpha */}
        <path d="M 75,35 Q 150,115 460,136" fill="none" className="stroke-emerald-500" strokeWidth="1.8" strokeDasharray="4 3" />
        {/* Redundant rises with alpha */}
        <line x1="75" y1="145" x2="460" y2="48" className="stroke-rose-500" strokeWidth="1.8" strokeDasharray="4 3" />
        {/* Total U-curve */}
        <path d="M 75,28 Q 200,118 460,36" fill="none" className="stroke-primary" strokeWidth="2.6" />
        {/* Current alpha marker */}
        <line
          x1={55 + (halfAngle / 25) * 410}
          y1="20"
          x2={55 + (halfAngle / 25) * 410}
          y2="152"
          className="stroke-amber-500"
          strokeWidth="2"
        />
        <text x="275" y="169" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">
          Die Half-Angle α → | Total σ_d (blue) minimizes where falling Friction = rising Redundant Work (rel {totalRelative.toFixed(0)})
        </text>
      </svg>
    </div>
  );
}
