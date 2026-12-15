import {
  CATEGORY_LABELS,
  predictGatePerformance,
  type GateCategory,
} from "@/lib/gate-predictor";
import { formatMarks } from "@/lib/utils";
import type { ExamResultSummary, QuestionType } from "@/types/exam";

const PAGE_W = 595;
const PAGE_H = 842;
const MARGIN_X = 36;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

function toPdfAscii(input: string): string {
  return input
    .replaceAll("—", "-")
    .replaceAll("–", "-")
    .replaceAll("·", " | ")
    .replaceAll("✓", "OK")
    .replaceAll("✗", "X")
    .replaceAll("•", "-")
    .replace(/[^\x20-\x7E]/g, " ")
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)");
}

function fmtSec(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${rem}s`;
  return `${rem}s`;
}

function truncateText(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, Math.max(1, maxChars - 3))}...`;
}

class PdfCanvas {
  private ops: string[] = [];

  rect(
    x: number,
    y: number,
    w: number,
    h: number,
    fillRgb?: [number, number, number],
    strokeRgb?: [number, number, number],
    lineWidth = 0.75
  ) {
    this.ops.push("q");
    if (fillRgb) {
      this.ops.push(`${fillRgb[0]} ${fillRgb[1]} ${fillRgb[2]} rg`);
    }
    if (strokeRgb) {
      this.ops.push(`${lineWidth} w`);
      this.ops.push(`${strokeRgb[0]} ${strokeRgb[1]} ${strokeRgb[2]} RG`);
    }
    const op = fillRgb && strokeRgb ? "B" : fillRgb ? "f" : "S";
    this.ops.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${op}`);
    this.ops.push("Q");
  }

  line(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    rgb: [number, number, number],
    lineWidth = 0.75
  ) {
    this.ops.push("q");
    this.ops.push(`${lineWidth} w ${rgb[0]} ${rgb[1]} ${rgb[2]} RG`);
    this.ops.push(`${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`);
    this.ops.push("Q");
  }

  text(
    str: string,
    x: number,
    y: number,
    size = 10,
    font: "F1" | "F2" | "F3" = "F1",
    rgb: [number, number, number] = [0.06, 0.09, 0.16]
  ) {
    const safe = toPdfAscii(str);
    this.ops.push("BT");
    this.ops.push(`/${font} ${size} Tf`);
    this.ops.push(`${rgb[0]} ${rgb[1]} ${rgb[2]} rg`);
    this.ops.push(`1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm`);
    this.ops.push(`(${safe}) Tj`);
    this.ops.push("ET");
  }

  toStream(): string {
    return this.ops.join("\n");
  }
}

export interface ScorecardPdfOptions {
  candidateName?: string | null;
  category?: GateCategory;
}

/**
 * Generates an executive A4 PDF Scorecard strictly in browser memory (0 server calls).
 */
export function buildScorecardPdfBytes(
  result: ExamResultSummary,
  options: ScorecardPdfOptions = {}
): Uint8Array {
  const category = options.category ?? "UR";
  const prediction = predictGatePerformance(result, category);
  const effectiveMax =
    result.gradableMaxMarks > 0 ? result.gradableMaxMarks : result.maxMarks;
  const scorePct =
    effectiveMax > 0
      ? Math.max(0, Math.min(100, (result.marksObtained / effectiveMax) * 100))
      : 0;

  let negativeLost = 0;
  let totalTimeSec = 0;
  let hasTime = false;

  const byType: Record<
    QuestionType,
    { total: number; correct: number; incorrect: number; marks: number; maxMarks: number }
  > = {
    MCQ: { total: 0, correct: 0, incorrect: 0, marks: 0, maxMarks: 0 },
    MSQ: { total: 0, correct: 0, incorrect: 0, marks: 0, maxMarks: 0 },
    NAT: { total: 0, correct: 0, incorrect: 0, marks: 0, maxMarks: 0 },
  };

  const bySection = {
    GA: { label: "General Aptitude (GA)", total: 0, correct: 0, marks: 0, maxMarks: 0 },
    MT: { label: "Metallurgical Engg. (MT)", total: 0, correct: 0, marks: 0, maxMarks: 0 },
  };

  const subjectMap = new Map<
    string,
    {
      subject: string;
      total: number;
      correct: number;
      incorrect: number;
      marks: number;
      maxMarks: number;
      timeSec: number;
    }
  >();

  for (const ev of result.evaluations) {
    const t = byType[ev.question.type];
    t.total += 1;
    t.maxMarks += ev.maxMarks;
    t.marks += ev.marksAwarded;
    if (ev.status === "correct" || ev.status === "partial") t.correct += 1;
    if (ev.status === "incorrect") t.incorrect += 1;
    if (ev.marksAwarded < 0) negativeLost += Math.abs(ev.marksAwarded);

    if (typeof ev.timeSpentSeconds === "number") {
      hasTime = true;
      totalTimeSec += ev.timeSpentSeconds;
    }

    const secKey =
      ev.question.section === "GA"
        ? "GA"
        : ev.question.section === "MT"
          ? "MT"
          : ev.question.number <= 10
            ? "GA"
            : "MT";
    const sec = bySection[secKey];
    sec.total += 1;
    sec.maxMarks += ev.maxMarks;
    sec.marks += ev.marksAwarded;
    if (ev.status === "correct" || ev.status === "partial") sec.correct += 1;

    const subj = ev.question.subject || "General";
    const sRow = subjectMap.get(subj) ?? {
      subject: subj,
      total: 0,
      correct: 0,
      incorrect: 0,
      marks: 0,
      maxMarks: 0,
      timeSec: 0,
    };
    sRow.total += 1;
    sRow.maxMarks += ev.maxMarks;
    sRow.marks += ev.marksAwarded;
    if (ev.status === "correct" || ev.status === "partial") sRow.correct += 1;
    if (ev.status === "incorrect") sRow.incorrect += 1;
    if (typeof ev.timeSpentSeconds === "number") sRow.timeSec += ev.timeSpentSeconds;
    subjectMap.set(subj, sRow);
  }

  const subjects = Array.from(subjectMap.values()).sort(
    (a, b) => b.maxMarks - a.maxMarks
  );

  const c = new PdfCanvas();
  const navy: [number, number, number] = [0.06, 0.09, 0.16];
  const primaryBlue: [number, number, number] = [0.11, 0.31, 0.85];
  const copper: [number, number, number] = [0.85, 0.47, 0.02];
  const slate: [number, number, number] = [0.39, 0.45, 0.55];
  const lightCard: [number, number, number] = [0.97, 0.98, 0.99];
  const borderCol: [number, number, number] = [0.86, 0.88, 0.91];
  const white: [number, number, number] = [1, 1, 1];
  const emerald: [number, number, number] = [0.04, 0.53, 0.34];
  const crimson: [number, number, number] = [0.78, 0.14, 0.14];

  // Top Header Banner
  c.rect(0, PAGE_H - 96, PAGE_W, 96, navy);
  c.rect(0, PAGE_H - 99, PAGE_W, 3, copper);

  c.text("GATEPrepMT", MARGIN_X, PAGE_H - 42, 20, "F2", white);
  c.text("OFFICIAL-FORMAT EXAMINATION SCORECARD", MARGIN_X, PAGE_H - 60, 8.5, "F2", [
    0.68,
    0.76,
    0.9,
  ]);
  const submittedStr = new Date(result.submittedAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  c.text(`Submitted: ${submittedStr}`, PAGE_W - MARGIN_X - 180, PAGE_H - 42, 9, "F1", [
    0.85,
    0.89,
    0.96,
  ]);
  c.text(
    `Attempt: ${truncateText(result.attemptId, 24)}`,
    PAGE_W - MARGIN_X - 180,
    PAGE_H - 58,
    8,
    "F3",
    [0.68, 0.76, 0.9]
  );

  // Paper + Candidate Strip
  let y = PAGE_H - 152;
  c.rect(MARGIN_X, y, CONTENT_W, 42, lightCard, borderCol);
  c.text(truncateText(result.paper.title, 64), MARGIN_X + 12, y + 25, 11.5, "F2", navy);
  const candidatePart = options.candidateName?.trim()
    ? `Candidate: ${truncateText(options.candidateName.trim(), 24)}`
    : "Candidate: Guest / Practice Mode";
  const timePart = hasTime ? `Active Time: ${fmtSec(totalTimeSec)}` : `Duration: ${result.paper.durationMinutes}m`;
  c.text(
    `${candidatePart}   |   Category: ${CATEGORY_LABELS[category]}   |   ${timePart}`,
    MARGIN_X + 12,
    y + 10,
    8.5,
    "F1",
    slate
  );

  // 3 Hero Executive Boxes
  y -= 100;
  const boxGap = 10;
  const boxW = (CONTENT_W - boxGap * 2) / 3;

  // Box 1: Marks & Accuracy
  c.rect(MARGIN_X, y, boxW, 88, white, borderCol);
  c.rect(MARGIN_X, y + 85, boxW, 3, primaryBlue);
  c.text("NET MARKS OBTAINED", MARGIN_X + 12, y + 70, 7.5, "F2", slate);
  c.text(
    `${formatMarks(result.marksObtained)} / ${result.maxMarks}`,
    MARGIN_X + 12,
    y + 44,
    17,
    "F2",
    navy
  );
  c.text(
    `Score: ${scorePct.toFixed(1)}%   |   Accuracy: ${result.accuracyPercentage}%`,
    MARGIN_X + 12,
    y + 24,
    8.5,
    "F1",
    slate
  );
  c.text(
    `Negative Lost: -${formatMarks(negativeLost)} marks`,
    MARGIN_X + 12,
    y + 11,
    8,
    "F1",
    negativeLost > 0 ? crimson : slate
  );

  // Box 2: Estimated GATE Score
  const x2 = MARGIN_X + boxW + boxGap;
  c.rect(x2, y, boxW, 88, white, borderCol);
  c.rect(x2, y + 85, boxW, 3, copper);
  c.text("ESTIMATED GATE SCORE", x2 + 12, y + 70, 7.5, "F2", slate);
  c.text(`${prediction.gateScore} / 1000`, x2 + 12, y + 44, 17, "F2", navy);
  c.text(
    prediction.qualified
      ? `QUALIFIED (+${formatMarks(prediction.marginFromCutoff)} vs ${prediction.qualifyingCutoff})`
      : `BELOW CUTOFF (${formatMarks(prediction.marginFromCutoff)} vs ${prediction.qualifyingCutoff})`,
    x2 + 12,
    y + 24,
    8,
    "F2",
    prediction.qualified ? emerald : crimson
  );
  c.text(
    prediction.isScaledFromPartialPaper
      ? `Scaled from ${prediction.sourceGradableMarks} marks (${prediction.benchmarkYearLabel})`
      : `Basis: ${prediction.benchmarkYearLabel}`,
    x2 + 12,
    y + 11,
    7.5,
    "F1",
    slate
  );

  // Box 3: Estimated AIR & Tier
  const x3 = x2 + boxW + boxGap;
  c.rect(x3, y, boxW, 88, white, borderCol);
  c.rect(x3, y + 85, boxW, 3, emerald);
  c.text("ESTIMATED AIR BAND", x3 + 12, y + 70, 7.5, "F2", slate);
  c.text(prediction.estimatedAirLabel, x3 + 12, y + 44, 15.5, "F2", navy);
  c.text(
    `Percentile: ~${prediction.estimatedPercentile}%ile`,
    x3 + 12,
    y + 24,
    8.5,
    "F1",
    slate
  );
  c.text(truncateText(prediction.tierLabel, 30), x3 + 12, y + 11, 8, "F2", emerald);

  // Question Outcomes Strip
  y -= 42;
  c.rect(MARGIN_X, y, CONTENT_W, 30, lightCard, borderCol);
  c.text(
    `Questions: ${result.totalQuestions}   |   Attempted: ${result.attemptedQuestions}   |   Correct: ${result.correctCount}   |   Incorrect: ${result.incorrectCount}   |   Unanswered: ${result.unansweredCount}`,
    MARGIN_X + 12,
    y + 11,
    9,
    "F2",
    navy
  );

  // Section & Type Breakdown Side by Side
  y -= 104;
  const halfW = (CONTENT_W - 12) / 2;

  c.rect(MARGIN_X, y, halfW, 92, white, borderCol);
  c.text("BREAKDOWN BY QUESTION TYPE", MARGIN_X + 12, y + 76, 8, "F2", slate);
  c.line(MARGIN_X + 12, y + 70, MARGIN_X + halfW - 12, y + 70, borderCol, 0.6);
  let rowY = y + 54;
  for (const qt of ["MCQ", "MSQ", "NAT"] as const) {
    const row = byType[qt];
    if (row.total === 0) continue;
    c.text(`${qt} (${row.total} Qs)`, MARGIN_X + 12, rowY, 9, "F2", navy);
    c.text(
      `${formatMarks(row.marks)} / ${row.maxMarks}   (${row.correct} OK, ${row.incorrect} X)`,
      MARGIN_X + 86,
      rowY,
      8.5,
      "F1",
      slate
    );
    rowY -= 17;
  }

  const rx = MARGIN_X + halfW + 12;
  c.rect(rx, y, halfW, 92, white, borderCol);
  c.text("BREAKDOWN BY SECTION", rx + 12, y + 76, 8, "F2", slate);
  c.line(rx + 12, y + 70, rx + halfW - 12, y + 70, borderCol, 0.6);
  rowY = y + 54;
  for (const sk of ["GA", "MT"] as const) {
    const sec = bySection[sk];
    if (sec.total === 0) continue;
    const pct = sec.maxMarks > 0 ? Math.round((sec.marks / sec.maxMarks) * 100) : 0;
    c.text(truncateText(sec.label, 26), rx + 12, rowY, 9, "F2", navy);
    c.text(
      `${formatMarks(sec.marks)}/${sec.maxMarks} (${pct}%)`,
      rx + 152,
      rowY,
      8.5,
      "F1",
      slate
    );
    rowY -= 20;
  }

  // Subject-Wise Performance Table
  y -= 26;
  c.text("SUBJECT-WISE PERFORMANCE BREAKDOWN", MARGIN_X, y, 8.5, "F2", navy);
  y -= 10;

  const rowH = 21;
  const headerH = 22;
  const maxRows = Math.min(subjects.length, 10);
  const tableH = headerH + maxRows * rowH;

  c.rect(MARGIN_X, y - tableH, CONTENT_W, tableH, white, borderCol);
  c.rect(MARGIN_X, y - headerH, CONTENT_W, headerH, navy);
  c.text("Subject", MARGIN_X + 10, y - 15, 8.5, "F2", white);
  c.text("Qs", MARGIN_X + 215, y - 15, 8.5, "F2", white);
  c.text("Correct", MARGIN_X + 252, y - 15, 8.5, "F2", white);
  c.text("Wrong", MARGIN_X + 305, y - 15, 8.5, "F2", white);
  c.text("Marks", MARGIN_X + 356, y - 15, 8.5, "F2", white);
  c.text("Accuracy", MARGIN_X + 426, y - 15, 8.5, "F2", white);
  if (hasTime) {
    c.text("Time", MARGIN_X + 480, y - 15, 8.5, "F2", white);
  }

  let curY = y - headerH;
  for (let i = 0; i < maxRows; i++) {
    const s = subjects[i];
    const nextY = curY - rowH;
    if (i % 2 === 1) {
      c.rect(MARGIN_X + 0.5, nextY, CONTENT_W - 1, rowH, lightCard);
    }
    const graded = s.correct + s.incorrect;
    const acc = graded > 0 ? `${Math.round((s.correct / graded) * 100)}%` : "--";
    const textY = nextY + 7;

    c.text(truncateText(s.subject, 32), MARGIN_X + 10, textY, 8.5, "F1", navy);
    c.text(String(s.total), MARGIN_X + 217, textY, 8.5, "F3", slate);
    c.text(String(s.correct), MARGIN_X + 260, textY, 8.5, "F3", emerald);
    c.text(
      String(s.incorrect),
      MARGIN_X + 312,
      textY,
      8.5,
      "F3",
      s.incorrect > 0 ? crimson : slate
    );
    c.text(`${formatMarks(s.marks)}/${s.maxMarks}`, MARGIN_X + 356, textY, 8.5, "F3", navy);
    c.text(acc, MARGIN_X + 430, textY, 8.5, "F3", slate);
    if (hasTime) {
      c.text(fmtSec(s.timeSec), MARGIN_X + 480, textY, 8.5, "F3", slate);
    }
    curY = nextY;
  }

  // Admission Outlook & Disclaimer Box
  const footerBoxY = Math.max(62, curY - 54);
  if (footerBoxY >= 62) {
    c.rect(MARGIN_X, footerBoxY, CONTENT_W, 38, lightCard, borderCol);
    c.text("OUTLOOK & CALIBRATION NOTE", MARGIN_X + 12, footerBoxY + 24, 7.5, "F2", primaryBlue);
    c.text(truncateText(prediction.admissionOutlook, 95), MARGIN_X + 12, footerBoxY + 11, 8, "F1", navy);
  }

  // Bottom Footer (two clean non-overlapping lines)
  c.line(MARGIN_X, 46, PAGE_W - MARGIN_X, 46, borderCol, 0.75);
  c.text(
    "Generated locally in browser by GATEPrepMT | Creator: Abhay Singh | Contributor: Arpit Mishra",
    MARGIN_X,
    31,
    8,
    "F1",
    slate
  );
  c.text(
    "Note: Indicative estimate based on 2023-2026 GATE MT benchmarks; official GATE Score depends on final IIT cohort statistics.",
    MARGIN_X,
    18,
    7.5,
    "F1",
    slate
  );

  // Assemble PDF 1.4 binary with accurate UTF-8/ASCII byte offsets
  const encoder = new TextEncoder();
  const contentStream = c.toStream();
  const contentBytesLen = encoder.encode(contentStream).length;

  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>\nendobj\n`,
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n",
    `7 0 obj\n<< /Length ${contentBytesLen} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  const chunks: Uint8Array[] = [];
  const headerBytes = encoder.encode("%PDF-1.4\n%GATEPrepMT\n");
  chunks.push(headerBytes);

  let offset = headerBytes.length;
  const offsets: number[] = [0];

  for (const objStr of objects) {
    offsets.push(offset);
    const bytes = encoder.encode(objStr);
    chunks.push(bytes);
    offset += bytes.length;
  }

  const xrefStart = offset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  chunks.push(encoder.encode(xref + trailer));

  const totalLen = chunks.reduce((acc, ch) => acc + ch.length, 0);
  const out = new Uint8Array(totalLen);
  let pos = 0;
  for (const ch of chunks) {
    out.set(ch, pos);
    pos += ch.length;
  }
  return out;
}

export function downloadScorecardPdf(
  result: ExamResultSummary,
  options: ScorecardPdfOptions = {}
): void {
  const bytes = buildScorecardPdfBytes(result, options);
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const safeId = result.paper.id.replace(/[^A-Za-z0-9_-]/g, "-");
  const a = document.createElement("a");
  a.href = url;
  a.download = `GATEPrepMT-Scorecard-${safeId}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}
