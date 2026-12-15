import type { ExamResultSummary } from "@/types/exam";

export type GateCategory = "UR" | "OBC_EWS" | "SC_ST_PWD";

export interface GatePrediction {
  normalizedMarks: number;
  isScaledFromPartialPaper: boolean;
  sourceGradableMarks: number;
  benchmarkYearLabel: string;
  qualifyingCutoff: number;
  generalCutoff: number;
  qualified: boolean;
  marginFromCutoff: number;
  gateScore: number;
  estimatedAirLabel: string;
  estimatedPercentile: number;
  tierLabel: string;
  admissionOutlook: string;
}

interface YearBenchmark {
  label: string;
  ur: number;
  obc: number;
  scSt: number;
  topAvg: number;
}

const YEAR_BENCHMARKS: Record<number, YearBenchmark> = {
  2026: { label: "GATE MT 2026", ur: 40.0, obc: 36.0, scSt: 26.6, topAvg: 80.0 },
  2025: { label: "GATE MT 2025", ur: 40.0, obc: 36.0, scSt: 26.6, topAvg: 80.5 },
  2024: { label: "GATE MT 2024", ur: 41.0, obc: 36.9, scSt: 27.3, topAvg: 81.5 },
  2023: { label: "GATE MT 2023", ur: 47.5, obc: 42.7, scSt: 31.6, topAvg: 84.5 },
};

const DEFAULT_BENCHMARK: YearBenchmark = {
  label: "GATE MT 2025–26",
  ur: 40.0,
  obc: 36.0,
  scSt: 26.6,
  topAvg: 80.0,
};

export const CATEGORY_LABELS: Record<GateCategory, string> = {
  UR: "General (UR)",
  OBC_EWS: "OBC-NCL / EWS",
  SC_ST_PWD: "SC / ST / PwD",
};

function getBenchmark(result: ExamResultSummary): YearBenchmark {
  if (!result.paper.id.startsWith("MOCK-")) {
    return YEAR_BENCHMARKS[result.paper.year] ?? DEFAULT_BENCHMARK;
  }
  return DEFAULT_BENCHMARK;
}

function estimateRankAndPercentile(
  gateScore: number,
  normalizedMarks: number
): { air: string; percentile: number; tier: string; outlook: string } {
  if (gateScore >= 920 || normalizedMarks >= 82) {
    return {
      air: "AIR 1 – 15",
      percentile: 99.7,
      tier: "Top 0.3% · Elite",
      outlook: "Strong call range for Top Old IITs (IISc, IITB, IITM, IITK) & Maharatna PSUs",
    };
  }
  if (gateScore >= 820) {
    return {
      air: "AIR 15 – 50",
      percentile: 99.0,
      tier: "Top 1% · Old IIT / PSU",
      outlook: "Competitive for Old IIT M.Tech / Direct PhD & major PSU interviews",
    };
  }
  if (gateScore >= 720) {
    return {
      air: "AIR 50 – 130",
      percentile: 97.4,
      tier: "IIT Core / PSU Shortlist",
      outlook: "Strong chance for Old & 2nd-Gen IIT specializations and PSU shortlists",
    };
  }
  if (gateScore >= 620) {
    return {
      air: "AIR 130 – 280",
      percentile: 94.5,
      tier: "IIT / Top NIT Tier",
      outlook: "Solid range for IIT interdisciplinary branches & Top NITs (Trichy, Surathkal, Rourkela)",
    };
  }
  if (gateScore >= 520) {
    return {
      air: "AIR 280 – 520",
      percentile: 89.5,
      tier: "NIT / New IIT Tier",
      outlook: "Competitive for New IITs & leading NIT Metallurgical/Materials programs",
    };
  }
  if (gateScore >= 400) {
    return {
      air: "AIR 520 – 950",
      percentile: 81.0,
      tier: "Qualified · NIT Range",
      outlook: "Good NIT & state university admission range; boost NAT/MSQ precision to climb into Top 300",
    };
  }
  if (gateScore >= 350) {
    return {
      air: "AIR 950 – 1,400",
      percentile: 72.0,
      tier: "Qualifying Borderline",
      outlook: "Near General qualifying threshold; trimming negative marks can jump 300+ ranks",
    };
  }
  if (gateScore >= 240) {
    return {
      air: "AIR 1,400 – 2,200",
      percentile: 56.0,
      tier: "Building Momentum",
      outlook: "Focus on core Physical & Extractive PYQs plus avoiding low-confidence MCQs",
    };
  }
  return {
    air: "AIR 2,200+",
    percentile: Math.max(5, Math.min(48, Math.round((gateScore / 240) * 48))),
    tier: "Foundation Stage",
    outlook: "Use Mistake Notebook & subject-wise PYQs to build accuracy on 1-mark fundamentals",
  };
}

/**
 * Predicts official-formula GATE Score (0–1000) and calibrated AIR band
 * strictly in the browser from verified marks and historical GATE MT cutoffs.
 */
export function predictGatePerformance(
  result: ExamResultSummary,
  category: GateCategory = "UR"
): GatePrediction {
  const effectiveMax =
    result.gradableMaxMarks > 0
      ? result.gradableMaxMarks
      : Math.max(1, result.maxMarks);

  const isScaledFromPartialPaper = Math.abs(effectiveMax - 100) >= 1;
  const normalizedMarks = Number(
    ((result.marksObtained / effectiveMax) * 100).toFixed(2)
  );

  const bench = getBenchmark(result);
  const qualifyingCutoff =
    category === "OBC_EWS"
      ? bench.obc
      : category === "SC_ST_PWD"
        ? bench.scSt
        : bench.ur;

  // Official GATE single-session Score formula uses General M_q = bench.ur, S_q = 350, S_t = 900
  const rawGateScore =
    350 +
    ((900 - 350) * (normalizedMarks - bench.ur)) / (bench.topAvg - bench.ur);
  const gateScore = Math.max(0, Math.min(1000, Math.round(rawGateScore)));

  const qualified = normalizedMarks >= qualifyingCutoff;
  const marginFromCutoff = Number(
    (normalizedMarks - qualifyingCutoff).toFixed(2)
  );

  const { air, percentile, tier, outlook } = estimateRankAndPercentile(
    gateScore,
    normalizedMarks
  );

  return {
    normalizedMarks,
    isScaledFromPartialPaper,
    sourceGradableMarks: effectiveMax,
    benchmarkYearLabel: bench.label,
    qualifyingCutoff,
    generalCutoff: bench.ur,
    qualified,
    marginFromCutoff,
    gateScore,
    estimatedAirLabel: air,
    estimatedPercentile: percentile,
    tierLabel: tier,
    admissionOutlook: outlook,
  };
}
