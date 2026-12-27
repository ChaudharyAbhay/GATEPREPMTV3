"use client";

import React, { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/* 1. XRD Bragg Peak & Crystal Lattice Explorer */
export function XrdBraggDiagram() {
  const [lattice, setLattice] = useState<"BCC" | "FCC">("FCC");
  const [aAngstrom, setAAngstrom] = useState(3.615);
  const lambda = 1.5406; // Cu K-alpha

  const peaks = useMemo(() => {
    const planes =
      lattice === "FCC"
        ? [
            { hkl: "(111)", s: 3 },
            { hkl: "(200)", s: 4 },
            { hkl: "(220)", s: 8 },
            { hkl: "(311)", s: 11 },
            { hkl: "(222)", s: 12 },
          ]
        : [
            { hkl: "(110)", s: 2 },
            { hkl: "(200)", s: 4 },
            { hkl: "(211)", s: 6 },
            { hkl: "(220)", s: 8 },
            { hkl: "(310)", s: 10 },
          ];

    return planes
      .map((p, idx) => {
        const sinTheta = (lambda / (2 * aAngstrom)) * Math.sqrt(p.s);
        if (sinTheta > 1) return null;
        const twoTheta = (2 * Math.asin(sinTheta) * 180) / Math.PI;
        const relIntensity = [100, 52, 34, 42, 18][idx] ?? 20;
        return { ...p, twoTheta, sin2: sinTheta * sinTheta, relIntensity };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [aAngstrom, lattice]);

  const ratio =
    peaks.length >= 2 ? (peaks[1].sin2 / peaks[0].sin2).toFixed(3) : "—";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={lattice === "FCC" ? "default" : "outline"}
            onClick={() => {
              setLattice("FCC");
              setAAngstrom(3.615);
            }}
          >
            FCC (e.g. Cu, Al)
          </Button>
          <Button
            type="button"
            size="sm"
            variant={lattice === "BCC" ? "default" : "outline"}
            onClick={() => {
              setLattice("BCC");
              setAAngstrom(2.866);
            }}
          >
            BCC (e.g. α-Fe, Cr)
          </Button>
        </div>

        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>a = {aAngstrom.toFixed(3)} Å</span>
          <input
            type="range"
            min="2.5"
            max="4.5"
            step="0.005"
            value={aAngstrom}
            onChange={(e) => setAAngstrom(Number(e.target.value))}
            className="w-28 accent-primary"
          />
        </label>
      </div>

      <svg
        viewBox="0 0 540 205"
        className="w-full rounded-xl border border-border bg-muted/20"
        role="img"
        aria-label="Simulated XRD pattern"
      >
        <line x1="45" y1="168" x2="515" y2="168" className="stroke-border" strokeWidth="1.5" />
        <line x1="45" y1="22" x2="45" y2="168" className="stroke-border" strokeWidth="1.5" />
        {[20, 40, 60, 80, 100, 120].map((deg) => {
          const x = 45 + ((deg - 20) / 105) * 465;
          return (
            <g key={deg}>
              <line x1={x} y1="168" x2={x} y2="173" className="stroke-muted-foreground" />
              <text x={x} y="186" textAnchor="middle" fontSize="11" className="fill-muted-foreground font-mono">
                {deg}°
              </text>
            </g>
          );
        })}
        <text x="280" y="200" textAnchor="middle" fontSize="11" className="fill-muted-foreground">
          Diffraction Angle 2θ (Cu Kα, λ = 1.5406 Å)
        </text>
        {peaks.map((pk) => {
          const x = 45 + ((pk.twoTheta - 20) / 105) * 465;
          if (x < 45 || x > 515) return null;
          const h = (pk.relIntensity / 100) * 118;
          return (
            <g key={pk.hkl}>
              <line
                x1={x}
                y1="168"
                x2={x}
                y2={168 - h}
                className="stroke-primary"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text
                x={x}
                y={162 - h}
                textAnchor="middle"
                fontSize="10"
                className="fill-foreground font-mono font-semibold"
              >
                {pk.hkl}
              </text>
              <text
                x={x}
                y={150 - h}
                textAnchor="middle"
                fontSize="10"
                className="fill-primary font-mono"
              >
                {pk.twoTheta.toFixed(1)}°
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">
          sin²θ₂ / sin²θ₁ = {ratio} ({lattice === "FCC" ? "4/3 ≈ 1.333" : "4/2 = 2.000"})
        </Badge>
        <span className="text-muted-foreground">
          {lattice === "FCC"
            ? "Unmixed h,k,l → S = 3, 4, 8, 11, 12"
            : "h+k+l even → S = 2, 4, 6, 8, 10"}
        </span>
      </div>
    </div>
  );
}

/* 2. Crystal Packing & Interstitial Voids Diagram */
export function CrystalVoidsDiagram() {
  return (
    <div className="space-y-3">
      <svg
        viewBox="0 0 560 220"
        className="w-full rounded-xl border border-border bg-muted/20"
        role="img"
        aria-label="FCC and BCC unit cell packing and void comparison"
      >
        {/* Left: FCC */}
        <rect x="20" y="16" width="245" height="188" rx="12" className="fill-card stroke-border" />
        <text x="142" y="38" textAnchor="middle" fontSize="12" className="fill-foreground font-bold">
          FCC Unit Cell (n = 4, APF = 0.74)
        </text>
        <rect x="78" y="54" width="110" height="110" className="fill-none stroke-muted-foreground" strokeWidth="1.5" />
        <line x1="78" y1="54" x2="108" y2="38" className="stroke-muted-foreground" strokeDasharray="3 3" />
        {/* Corner & face atoms */}
        {[
          [78, 54],
          [188, 54],
          [78, 164],
          [188, 164],
          [133, 109],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="10" className="fill-primary/80 stroke-primary" strokeWidth="1.5" />
        ))}
        {/* Octahedral void at edge center & body center */}
        <circle cx="133" cy="54" r="5" className="fill-amber-500 stroke-background" strokeWidth="1.2" />
        <circle cx="78" cy="109" r="5" className="fill-amber-500 stroke-background" strokeWidth="1.2" />
        <text x="142" y="182" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          a = 2√2·R | Octahedral r/R = 0.414
        </text>
        <text x="142" y="196" textAnchor="middle" fontSize="10.5" className="fill-amber-500 font-medium">
          4 Octahedral + 8 Tetrahedral voids/cell
        </text>

        {/* Right: BCC */}
        <rect x="295" y="16" width="245" height="188" rx="12" className="fill-card stroke-border" />
        <text x="417" y="38" textAnchor="middle" fontSize="12" className="fill-foreground font-bold">
          BCC Unit Cell (n = 2, APF = 0.68)
        </text>
        <rect x="355" y="54" width="110" height="110" className="fill-none stroke-muted-foreground" strokeWidth="1.5" />
        <line x1="355" y1="54" x2="465" y2="164" className="stroke-primary/60" strokeDasharray="4 3" />
        {[
          [355, 54],
          [465, 54],
          [355, 164],
          [465, 164],
          [410, 109],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i === 4 ? "12" : "9.5"}
            className={i === 4 ? "fill-emerald-500/80 stroke-emerald-500" : "fill-primary/80 stroke-primary"}
            strokeWidth="1.5"
          />
        ))}
        <circle cx="410" cy="54" r="4.5" className="fill-amber-500" />
        <text x="417" y="182" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          a = 4R/√3 | Tetrahedral r/R = 0.291
        </text>
        <text x="417" y="196" textAnchor="middle" fontSize="10.5" className="fill-amber-500 font-medium">
          C sits in squashed Octahedral (0,0,½) site
        </text>
      </svg>
    </div>
  );
}

/* 3. Interactive Fe-Fe3C Lever Rule Diagram */
export function FeCLeverDiagram() {
  const [carbonPct, setCarbonPct] = useState(0.4);

  const calc = useMemo(() => {
    const cAlpha = 0.022;
    const cEut = 0.76;
    const cCem = 6.67;
    const totalAlpha = ((cCem - carbonPct) / (cCem - cAlpha)) * 100;
    const totalCem = 100 - totalAlpha;

    let regime = "Eutectoid Steel";
    let proName = "None";
    let proPct = 0;
    let pearlitePct = 100;

    if (carbonPct < cEut - 0.01) {
      regime = "Hypoeutectoid Steel";
      proName = "Proeutectoid Ferrite (α)";
      proPct = ((cEut - carbonPct) / (cEut - cAlpha)) * 100;
      pearlitePct = 100 - proPct;
    } else if (carbonPct > cEut + 0.01) {
      regime = "Hypereutectoid / Cast Iron";
      proName = "Proeutectoid Cementite (Fe₃C)";
      proPct = ((carbonPct - cEut) / (cCem - cEut)) * 100;
      pearlitePct = 100 - proPct;
    }
    return { totalAlpha, totalCem, regime, proName, proPct, pearlitePct };
  }, [carbonPct]);

  const mapX = (c: number) => 46 + (c / 6.67) * 440;
  const mapY = (t: number) => 225 - ((t - 400) / 1200) * 195;
  const cx = mapX(carbonPct);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono">
            C₀ = {carbonPct.toFixed(2)} wt% C
          </Badge>
          <Badge variant="secondary">{calc.regime}</Badge>
        </div>
        <div className="flex items-center gap-2">
          {[0.2, 0.4, 0.76, 1.2].map((preset) => (
            <Button
              key={preset}
              type="button"
              size="sm"
              variant={Math.abs(carbonPct - preset) < 0.02 ? "default" : "outline"}
              onClick={() => setCarbonPct(preset)}
              className="h-7 px-2 font-mono text-xs"
            >
              {preset}%
            </Button>
          ))}
        </div>
      </div>

      <input
        type="range"
        min="0.05"
        max="2.11"
        step="0.01"
        value={carbonPct}
        onChange={(e) => setCarbonPct(Number(e.target.value))}
        className="w-full accent-primary"
        aria-label="Carbon composition in wt%"
      />

      <svg viewBox="0 0 520 250" className="w-full rounded-xl border border-border bg-muted/20">
        {/* Axes */}
        <line x1="46" y1="225" x2="495" y2="225" className="stroke-border" strokeWidth="1.5" />
        <line x1="46" y1="25" x2="46" y2="225" className="stroke-border" strokeWidth="1.5" />
        {/* Eutectoid & Eutectic lines */}
        <line x1="47.5" y1={mapY(727)} x2="486" y2={mapY(727)} className="stroke-amber-500" strokeWidth="1.8" />
        <line x1={mapX(2.11)} y1={mapY(1147)} x2="486" y2={mapY(1147)} className="stroke-primary" strokeWidth="1.8" />
        {/* Austenite field boundaries */}
        <polyline
          points={`${mapX(0)},${mapY(912)} ${mapX(0.76)},${mapY(727)} ${mapX(2.11)},${mapY(1147)} ${mapX(0.16)},${mapY(1493)} ${mapX(0)},${mapY(1394)}`}
          className="fill-primary/10 stroke-primary"
          strokeWidth="1.8"
        />
        {/* Ferrite corner */}
        <polyline
          points={`${mapX(0)},${mapY(912)} ${mapX(0.022)},${mapY(727)} ${mapX(0.008)},${mapY(400)}`}
          className="fill-none stroke-emerald-500"
          strokeWidth="1.8"
        />
        {/* Liquidus */}
        <polyline
          points={`${mapX(0)},${mapY(1538)} ${mapX(0.53)},${mapY(1493)} ${mapX(4.3)},${mapY(1147)} ${mapX(6.67)},${mapY(1252)}`}
          className="fill-none stroke-rose-500"
          strokeWidth="1.8"
        />
        {/* Active vertical composition cursor */}
        <line x1={cx} y1="30" x2={cx} y2="225" className="stroke-foreground" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx={cx} cy={mapY(727)} r="4.5" className="fill-amber-500" />
        {/* Labels */}
        <text x={mapX(0.76)} y={mapY(727) + 15} textAnchor="middle" fontSize="10" className="fill-amber-500 font-mono font-bold">
          0.76% (727°C)
        </text>
        <text x={mapX(4.3)} y={mapY(1147) - 8} textAnchor="middle" fontSize="10" className="fill-primary font-mono font-bold">
          4.3% (1147°C)
        </text>
        <text x={mapX(1.0)} y={mapY(1050)} fontSize="11" className="fill-primary font-bold">
          γ (Austenite)
        </text>
        <text x={mapX(2.4)} y={mapY(600)} fontSize="11" className="fill-foreground font-semibold">
          α + Fe₃C
        </text>
        <text x="486" y="242" textAnchor="end" fontSize="10.5" className="fill-muted-foreground font-mono">
          6.67 wt% C (Fe₃C)
        </text>
      </svg>

      <div className="grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
        <div className="rounded-lg border border-border bg-muted/30 p-2.5">
          <div className="text-muted-foreground">Total Ferrite (α)</div>
          <div className="font-mono text-sm font-bold text-foreground">{calc.totalAlpha.toFixed(1)}%</div>
        </div>
        <div className="rounded-lg border border-border bg-muted/30 p-2.5">
          <div className="text-muted-foreground">Total Fe₃C</div>
          <div className="font-mono text-sm font-bold text-foreground">{calc.totalCem.toFixed(1)}%</div>
        </div>
        <div className="rounded-lg border border-border bg-muted/30 p-2.5">
          <div className="truncate text-muted-foreground">{calc.proName}</div>
          <div className="font-mono text-sm font-bold text-primary">{calc.proPct.toFixed(1)}%</div>
        </div>
        <div className="rounded-lg border border-border bg-muted/30 p-2.5">
          <div className="text-muted-foreground">Pearlite</div>
          <div className="font-mono text-sm font-bold text-amber-500">{calc.pearlitePct.toFixed(1)}%</div>
        </div>
      </div>
    </div>
  );
}

/* 4. Interactive TTT / Cooling Path Explorer */
export function TttCctDiagram() {
  const [pathId, setPathId] = useState<"anneal" | "austemper" | "martemper" | "quench">("quench");

  const meta = {
    anneal: {
      label: "Furnace Cool (Anneal)",
      points: "70,40 160,65 280,105 390,122 470,130",
      product: "Coarse Pearlite (~15–20 HRC)",
      note: "High transformation T → slow nucleation, thick cementite lamellae, soft & ductile.",
    },
    austemper: {
      label: "Austemper (350°C Hold)",
      points: "70,40 140,145 360,145 450,205",
      product: "100% Lower Bainite (~45–52 HRC)",
      note: "Avoids pearlite nose, holds isothermally in bainite bay—high toughness without tempering.",
    },
    martemper: {
      label: "Martemper + Temper",
      points: "70,40 135,165 260,165 320,210",
      product: "Tempered Martensite (low distortion)",
      note: "Equalizes surface & core just above Ms before slow cooling through Ms–Mf.",
    },
    quench: {
      label: "Water Quench",
      points: "70,40 110,160 155,212",
      product: "Untempered Martensite (64 HRC, BCT)",
      note: "Cooling rate exceeds critical cooling rate; diffusionless shear below Ms.",
    },
  }[pathId];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(["anneal", "austemper", "martemper", "quench"] as const).map((k) => (
          <Button
            key={k}
            type="button"
            size="sm"
            variant={pathId === k ? "default" : "outline"}
            onClick={() => setPathId(k)}
          >
            {k === "anneal"
              ? "Furnace Cool"
              : k === "austemper"
                ? "Austemper"
                : k === "martemper"
                  ? "Martemper"
                  : "Water Quench"}
          </Button>
        ))}
      </div>

      <svg viewBox="0 0 520 230" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="50" y1="205" x2="495" y2="205" className="stroke-border" strokeWidth="1.5" />
        <line x1="50" y1="20" x2="50" y2="205" className="stroke-border" strokeWidth="1.5" />
        {/* A1 = 727C */}
        <line x1="50" y1="45" x2="490" y2="45" className="stroke-muted-foreground" strokeDasharray="4 4" />
        <text x="56" y="40" fontSize="10" className="fill-muted-foreground font-mono">A₁ = 727°C</text>
        {/* TTT C-curves (Start & Finish) */}
        <path d="M 320,52 Q 155,105 265,168" fill="none" className="stroke-amber-500" strokeWidth="2.2" />
        <path d="M 410,55 Q 235,105 345,168" fill="none" className="stroke-amber-500/70" strokeWidth="2" strokeDasharray="5 3" />
        {/* Ms & Mf */}
        <line x1="50" y1="172" x2="490" y2="172" className="stroke-rose-500" strokeWidth="1.5" />
        <text x="485" y="167" textAnchor="end" fontSize="10" className="fill-rose-500 font-mono">Ms (~220°C)</text>
        <line x1="50" y1="195" x2="490" y2="195" className="stroke-rose-500/60" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="485" y="191" textAnchor="end" fontSize="10" className="fill-rose-500/80 font-mono">Mf</text>
        <text x="155" y="96" fontSize="10.5" className="fill-amber-500 font-bold">Pearlite</text>
        <text x="190" y="148" fontSize="10.5" className="fill-amber-500 font-bold">Bainite</text>
        {/* Cooling trajectory */}
        <polyline points={meta.points} fill="none" className="stroke-primary" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="275" y="222" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          Time (log s): 1s → 10s → 10²s → 10³s → 10⁴s
        </text>
      </svg>

      <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs space-y-1">
        <div className="font-semibold text-foreground">{meta.label} → {meta.product}</div>
        <div className="text-muted-foreground">{meta.note}</div>
      </div>
    </div>
  );
}

/* 5. Interactive Ellingham ΔG°–T Diagram */
export function EllinghamDiagram() {
  const [tempK, setTempK] = useState(1400);

  const lines = useMemo(() => {
    const t = tempK;
    // Approximate linear ΔG° (kJ/mol O2)
    return [
      { label: "2Mg + O₂ → 2MgO", dg: -1202 + 0.215 * t, color: "stroke-emerald-500" },
      { label: "4/3Al + O₂ → 2/3Al₂O₃", dg: -1118 + 0.212 * t, color: "stroke-blue-500" },
      { label: "2Fe + O₂ → 2FeO", dg: -528 + 0.13 * t, color: "stroke-rose-500" },
      { label: "C + O₂ → CO₂", dg: -394 - 0.001 * t, color: "stroke-muted-foreground" },
      { label: "2C + O₂ → 2CO", dg: -222 - 0.178 * t, color: "stroke-amber-500" },
    ];
  }, [tempK]);

  const mapX = (t: number) => 55 + ((t - 300) / 1900) * 430;
  const yFromG = (g: number) => 24 + ((0 - g) / 1250) * 180;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Badge variant="outline" className="font-mono">T = {tempK} K ({tempK - 273}°C)</Badge>
        <input
          type="range"
          min="400"
          max="2100"
          step="25"
          value={tempK}
          onChange={(e) => setTempK(Number(e.target.value))}
          className="w-48 accent-primary"
          aria-label="Temperature in Kelvin"
        />
      </div>

      <svg viewBox="0 0 520 225" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="55" y1="24" x2="55" y2="205" className="stroke-border" strokeWidth="1.5" />
        <line x1="55" y1="205" x2="495" y2="205" className="stroke-border" strokeWidth="1.5" />
        {/* Reference lines */}
        <line x1={mapX(300)} y1={yFromG(-1202 + 0.215 * 300)} x2={mapX(1363)} y2={yFromG(-1202 + 0.215 * 1363)} className="stroke-emerald-500" strokeWidth="2" />
        <line x1={mapX(1363)} y1={yFromG(-1202 + 0.215 * 1363)} x2={mapX(2100)} y2={yFromG(-1360 + 0.33 * 2100)} className="stroke-emerald-500" strokeWidth="2" />
        <line x1={mapX(300)} y1={yFromG(-528 + 0.13 * 300)} x2={mapX(2100)} y2={yFromG(-528 + 0.13 * 2100)} className="stroke-rose-500" strokeWidth="2" />
        <line x1={mapX(300)} y1={yFromG(-394)} x2={mapX(2100)} y2={yFromG(-396)} className="stroke-muted-foreground" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1={mapX(300)} y1={yFromG(-222 - 0.178 * 300)} x2={mapX(2100)} y2={yFromG(-222 - 0.178 * 2100)} className="stroke-amber-500" strokeWidth="2.4" />
        {/* Temp vertical cursor */}
        <line x1={mapX(tempK)} y1="24" x2={mapX(tempK)} y2="205" className="stroke-foreground" strokeDasharray="4 4" />
        <text x={mapX(300) + 6} y={yFromG(-528 + 0.13 * 300) - 6} fontSize="10" className="fill-rose-500 font-semibold">2Fe + O₂ → 2FeO</text>
        <text x={mapX(1900)} y={yFromG(-222 - 0.178 * 1900) - 8} textAnchor="end" fontSize="10" className="fill-amber-500 font-bold">2C + O₂ → 2CO</text>
        <text x={mapX(300) + 6} y={yFromG(-1140)} fontSize="10" className="fill-emerald-500 font-semibold">2Mg + O₂ → 2MgO (kink @ Tb)</text>
        <text x="275" y="219" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
          Temperature (300 K → 2100 K) | Lower ΔG° = More Stable Oxide
        </text>
      </svg>

      <div className="grid gap-1.5 text-xs sm:grid-cols-3">
        {lines.slice(0, 3).map((ln) => {
          const carbonLine = lines[4].dg;
          const canReduce = carbonLine < ln.dg;
          return (
            <div key={ln.label} className="rounded-lg border border-border bg-muted/25 p-2">
              <div className="font-medium text-foreground">{ln.label}</div>
              <div className="font-mono text-muted-foreground">ΔG° ≈ {ln.dg.toFixed(0)} kJ</div>
              <div className={canReduce ? "font-semibold text-emerald-500" : "text-muted-foreground"}>
                {canReduce ? "C reduces via CO" : "Below C/CO crossover"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 6. Pourbaix E-pH & Evans Polarization Schematic */
export function PourbaixEvansDiagram() {
  return (
    <svg viewBox="0 0 560 220" className="w-full rounded-xl border border-border bg-muted/20" role="img" aria-label="Pourbaix and Evans diagrams">
      {/* Left: Pourbaix */}
      <rect x="16" y="14" width="254" height="192" rx="10" className="fill-card stroke-border" />
      <text x="143" y="34" textAnchor="middle" fontSize="11.5" className="fill-foreground font-bold">
        Pourbaix Diagram (Fe–H₂O, 298 K)
      </text>
      <line x1="48" y1="180" x2="250" y2="180" className="stroke-border" />
      <line x1="48" y1="44" x2="48" y2="180" className="stroke-border" />
      {/* Passivity, Corrosion, Immunity boundaries */}
      <line x1="48" y1="145" x2="150" y2="145" className="stroke-primary" strokeWidth="1.8" />
      <line x1="150" y1="145" x2="240" y2="165" className="stroke-primary" strokeWidth="1.8" />
      <line x1="150" y1="48" x2="150" y2="145" className="stroke-amber-500" strokeWidth="1.8" />
      <line x1="48" y1="100" x2="240" y2="132" className="stroke-muted-foreground" strokeDasharray="3 3" />
      <text x="95" y="166" fontSize="10" className="fill-emerald-500 font-semibold">Immunity (Fe)</text>
      <text x="72" y="88" fontSize="10" className="fill-rose-500 font-semibold">Corrosion (Fe²⁺)</text>
      <text x="166" y="88" fontSize="10" className="fill-primary font-semibold">Passivity (Fe₂O₃)</text>
      <text x="150" y="196" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">pH 0 → 14 | Vertical = no e⁻</text>

      {/* Right: Evans */}
      <rect x="290" y="14" width="254" height="192" rx="10" className="fill-card stroke-border" />
      <text x="417" y="34" textAnchor="middle" fontSize="11.5" className="fill-foreground font-bold">
        Evans Mixed-Potential Diagram
      </text>
      <line x1="322" y1="180" x2="524" y2="180" className="stroke-border" />
      <line x1="322" y1="44" x2="322" y2="180" className="stroke-border" />
      {/* Anodic & Cathodic Tafel lines */}
      <line x1="340" y1="162" x2="495" y2="75" className="stroke-rose-500" strokeWidth="2" />
      <line x1="340" y1="62" x2="495" y2="158" className="stroke-primary" strokeWidth="2" />
      <circle cx="415" cy="111" r="4.5" className="fill-amber-500" />
      <text x="424" y="109" fontSize="10" className="fill-amber-500 font-bold">(i_corr, E_corr)</text>
      <text x="417" y="196" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">log(i) | I_anodic = |I_cathodic|</text>
    </svg>
  );
}

/* 7. Interactive Regular Solution G_mix & Spinodal Explorer */
export function RegularSolutionDiagram() {
  const [omegaKJ, setOmegaKJ] = useState(20);
  const [tempK, setTempK] = useState(900);
  const R = 8.314;

  const tc = useMemo(() => (omegaKJ * 1000) / (2 * R), [omegaKJ]);

  const points = useMemo(() => {
    const pts: Array<{ x: number; g: number }> = [];
    for (let i = 1; i <= 39; i++) {
      const x = i / 40;
      const g =
        omegaKJ * 1000 * x * (1 - x) +
        R * tempK * (x * Math.log(x) + (1 - x) * Math.log(1 - x));
      pts.push({ x, g: g / 1000 }); // kJ/mol
    }
    return pts;
  }, [omegaKJ, tempK]);

  const poly = points
    .map((p) => {
      const sx = 55 + p.x * 410;
      const sy = 105 - p.g * 14;
      return `${sx.toFixed(1)},${Math.max(22, Math.min(200, sy)).toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono">Ω = {omegaKJ} kJ/mol</Badge>
          <Badge variant="outline" className="font-mono">T = {tempK} K</Badge>
          <Badge variant={tempK < tc ? "warning" : "secondary"} className="font-mono">
            Tc = Ω/2R = {tc.toFixed(0)} K ({tempK < tc ? "Miscibility Gap" : "Single Solution"})
          </Badge>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-xs text-muted-foreground">
        <label className="flex items-center justify-between gap-2">
          <span>Ω ({omegaKJ} kJ/mol):</span>
          <input type="range" min="-15" max="35" step="1" value={omegaKJ} onChange={(e) => setOmegaKJ(Number(e.target.value))} className="w-36 accent-primary" />
        </label>
        <label className="flex items-center justify-between gap-2">
          <span>T ({tempK} K):</span>
          <input type="range" min="300" max="1800" step="25" value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-36 accent-primary" />
        </label>
      </div>

      <svg viewBox="0 0 520 215" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="55" y1="105" x2="465" y2="105" className="stroke-border" strokeDasharray="4 4" />
        <line x1="55" y1="20" x2="55" y2="200" className="stroke-border" />
        <line x1="465" y1="20" x2="465" y2="200" className="stroke-border" />
        <polyline points={poly} fill="none" className="stroke-primary" strokeWidth="2.5" />
        <text x="55" y="212" fontSize="10.5" className="fill-muted-foreground font-mono">X_B = 0</text>
        <text x="260" y="212" textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">ΔG_mix(X_B) at T = {tempK} K</text>
        <text x="465" y="212" textAnchor="end" fontSize="10.5" className="fill-muted-foreground font-mono">X_B = 1</text>
      </svg>
    </div>
  );
}

/* 17. Interactive Interatomic Potential Well E(r) */
export function BondingEnergyWellDiagram() {
  const [bondDepth, setBondDepth] = useState<"deep" | "shallow">("deep");
  const isDeep = bondDepth === "deep";

  const pts = useMemo(() => {
    const arr: string[] = [];
    const scale = isDeep ? 1.0 : 0.45;
    for (let i = 0; i <= 40; i++) {
      const r = 0.72 + i * 0.045;
      // Normalized Mie well: E_0 = 1 at r = 1
      const e = scale * (-2 / Math.pow(r, 3) + 1 / Math.pow(r, 6));
      const x = 55 + ((r - 0.72) / 1.8) * 425;
      const y = 78 - Math.max(-1.15, Math.min(0.65, e)) * 95;
      arr.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return arr.join(" ");
  }, [isDeep]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <Button
            type="button"
            size="sm"
            variant={isDeep ? "default" : "outline"}
            onClick={() => setBondDepth("deep")}
          >
            Deep Well (High Tm, High E — e.g. W, Al2O3)
          </Button>
          <Button
            type="button"
            size="sm"
            variant={!isDeep ? "default" : "outline"}
            onClick={() => setBondDepth("shallow")}
          >
            Shallow Asymmetric (Low Tm, High α — e.g. Pb, Al)
          </Button>
        </div>
        <Badge variant="outline" className="font-mono">
          {isDeep ? "High d²E/dr² → Stiff" : "Wide skew → High thermal exp. α"}
        </Badge>
      </div>

      <svg viewBox="0 0 520 215" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="55" y1="78" x2="485" y2="78" className="stroke-border" strokeDasharray="4 4" />
        <line x1="55" y1="15" x2="55" y2="200" className="stroke-border" strokeWidth="1.5" />
        <polyline points={pts} fill="none" className="stroke-primary" strokeWidth="2.6" />
        {/* r0 marker */}
        <line x1="121" y1="78" x2="121" y2={isDeep ? 173 : 121} className="stroke-amber-500" strokeDasharray="3 3" strokeWidth="1.5" />
        <circle cx="121" cy={isDeep ? 173 : 121} r="4.5" className="fill-amber-500" />
        <text x="121" y="70" textAnchor="middle" fontSize="10.5" className="fill-amber-500 font-bold">r₀ (F=0)</text>
        <text x="275" y="198" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">
          Interatomic Spacing r → | Depth E₀ sets Tm; Bottom Curvature sets Modulus E
        </text>
      </svg>
    </div>
  );
}

/* 18. Unitary P-T Phase Diagram & Clapeyron Slope */
export function CarnotClausiusPtDiagram() {
  const [meltSign, setMeltSign] = useState<"positive" | "negative">("positive");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <Button
            type="button"
            size="sm"
            variant={meltSign === "positive" ? "default" : "outline"}
            onClick={() => setMeltSign("positive")}
          >
            Normal Metals (ΔV &gt; 0, dP/dT &gt; 0)
          </Button>
          <Button
            type="button"
            size="sm"
            variant={meltSign === "negative" ? "default" : "outline"}
            onClick={() => setMeltSign("negative")}
          >
            Bi / Si / H2O (ΔV &lt; 0, dP/dT &lt; 0)
          </Button>
        </div>
        <Badge variant="outline" className="font-mono">
          {meltSign === "positive" ? "Pressure raises Tm" : "Pressure lowers Tm"}
        </Badge>
      </div>

      <svg viewBox="0 0 520 205" className="w-full rounded-xl border border-border bg-muted/20">
        <line x1="60" y1="20" x2="60" y2="175" className="stroke-border" strokeWidth="1.5" />
        <line x1="60" y1="175" x2="480" y2="175" className="stroke-border" strokeWidth="1.5" />
        {/* Sublimation curve */}
        <path d="M 80,170 Q 155,155 215,120" fill="none" className="stroke-primary" strokeWidth="2.4" />
        {/* Vaporization curve to Critical Point */}
        <path d="M 215,120 Q 320,98 405,46" fill="none" className="stroke-emerald-500" strokeWidth="2.4" />
        {/* Melting curve */}
        <line
          x1="215"
          y1="120"
          x2={meltSign === "positive" ? 255 : 175}
          y2="25"
          className="stroke-amber-500"
          strokeWidth="2.5"
        />
        <circle cx="215" cy="120" r="4.5" className="fill-primary" />
        <circle cx="405" cy="46" r="4.5" className="fill-emerald-500" />
        <text x="130" y="80" fontSize="12" className="fill-foreground font-semibold">SOLID</text>
        <text x="290" y="72" fontSize="12" className="fill-foreground font-semibold">LIQUID</text>
        <text x="345" y="148" fontSize="12" className="fill-foreground font-semibold">VAPOR</text>
        <text x="223" y="133" fontSize="10" className="fill-primary font-mono">Triple Pt (F=0)</text>
        <text x="413" y="45" fontSize="10" className="fill-emerald-500 font-mono">Critical Pt</text>
        <text x="270" y="194" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">
          Temperature T → | Clapeyron: dP/dT = ΔH / (T·ΔV)
        </text>
      </svg>
    </div>
  );
}

/* 19. Schmid's Law Single-Crystal Slip Geometry */
export function SchmidSlipTwinDiagram() {
  const [phiDeg, setPhiDeg] = useState(45);
  const lambdaDeg = 90 - phiDeg; // Coplanar max Schmid geometry
  const schmid = Math.cos((phiDeg * Math.PI) / 180) * Math.cos((lambdaDeg * Math.PI) / 180);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="font-mono">φ = {phiDeg}°</Badge>
          <Badge variant="outline" className="font-mono">λ = {lambdaDeg}°</Badge>
          <Badge variant={schmid >= 0.4 ? "info" : "secondary"} className="font-mono">
            Schmid Factor = {schmid.toFixed(3)}
          </Badge>
        </div>
        <span className="font-mono text-muted-foreground">
          σ_y / τ_crss = {schmid > 0.01 ? (1 / schmid).toFixed(2) : "∞"}×
        </span>
      </div>

      <label className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Slip Plane Normal Angle φ ({phiDeg}°):</span>
        <input
          type="range"
          min="5"
          max="85"
          step="1"
          value={phiDeg}
          onChange={(e) => setPhiDeg(Number(e.target.value))}
          className="w-44 accent-primary"
        />
      </label>

      <svg viewBox="0 0 520 180" className="w-full rounded-xl border border-border bg-muted/20">
        {/* Crystal cylinder outline */}
        <rect x="210" y="30" width="90" height="120" rx="4" className="fill-primary/10 stroke-foreground" strokeWidth="1.5" />
        {/* Tensile load arrows */}
        <line x1="255" y1="8" x2="255" y2="30" className="stroke-rose-500" strokeWidth="2.2" />
        <line x1="255" y1="150" x2="255" y2="172" className="stroke-rose-500" strokeWidth="2.2" />
        <text x="266" y="20" fontSize="10.5" className="fill-rose-500 font-bold">σ (Tensile Axis)</text>
        {/* Slip plane inside crystal */}
        <ellipse
          cx="255"
          cy="90"
          rx="45"
          ry={Math.max(4, Math.abs(Math.sin((phiDeg * Math.PI) / 180)) * 24)}
          transform={`rotate(${90 - phiDeg} 255 90)`}
          className="fill-amber-500/25 stroke-amber-500"
          strokeWidth="2"
        />
        <text x="330" y="88" fontSize="10.5" className="fill-foreground font-mono">τ_R = σ cos φ cos λ</text>
        <text x="330" y="106" fontSize="10" className="fill-muted-foreground font-mono">
          {phiDeg === 45 ? "Peak Schmid = 0.500 (Easy slip!)" : "Rotate toward 45° for lowest σ_y"}
        </text>
      </svg>
    </div>
  );
}
