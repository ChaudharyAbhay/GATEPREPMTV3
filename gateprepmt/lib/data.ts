import fs from "node:fs";
import path from "node:path";
import type {
  ExamPaperPayload,
  PaperMetadata,
  PaperWithQuestions,
  Question,
} from "@/types/exam";
import { validatePaperMetadata, validateQuestion } from "@/lib/validation";

const MIN_YEAR = 2007;
const MAX_YEAR = 2026;

const DATA_ROOT = path.join(process.cwd(), "data");
const PAPERS_DIR = path.join(DATA_ROOT, "papers");
const QUESTIONS_DIR = path.join(DATA_ROOT, "questions");
const PUBLIC_PAPERS_DIR = path.join(process.cwd(), "public", "papers");

const DEFAULT_MARKING_SCHEME = {
  mcq1MarkNegative: 1 / 3,
  mcq2MarkNegative: 2 / 3,
  msqNegative: 0,
  msqPartialCredit: false,
  natNegative: 0,
};

function readJsonSafe(filePath: string): unknown | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const DEFAULT_VERCEL_PDF_CDN_BASE =
  "https://cdn.jsdelivr.net/gh/ChaudharyAbhay/GATEPREPMTV3@main/gateprepmt/public/papers";

function getPdfCdnBase(): string | null {
  const configured = process.env.NEXT_PUBLIC_PDF_CDN_BASE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (process.env.VERCEL === "1") {
    return DEFAULT_VERCEL_PDF_CDN_BASE;
  }
  return null;
}

function toServingPdfUrl(localPdfUrl: string | null): string | null {
  if (!localPdfUrl) return null;
  const cdnBase = getPdfCdnBase();
  if (!cdnBase) return localPdfUrl;
  const match = /^\/papers\/(.+\.pdf)$/i.exec(localPdfUrl);
  return match ? `${cdnBase}/${match[1]}` : localPdfUrl;
}

function resolvePdfUrlForYear(year: number): string | null {
  const candidate = path.join(PUBLIC_PAPERS_DIR, `${year}.pdf`);
  return fs.existsSync(candidate) ? toServingPdfUrl(`/papers/${year}.pdf`) : null;
}

export function getQuestionsForYear(year: number): Question[] {
  const filePath = path.join(QUESTIONS_DIR, `${year}.json`);
  const raw = readJsonSafe(filePath);
  if (!Array.isArray(raw)) return [];

  const validated: Question[] = [];
  for (const item of raw) {
    const q = validateQuestion(item);
    if (q) validated.push(q);
  }
  return validated.sort((a, b) => a.number - b.number);
}

export function getPaperCatalog(): PaperMetadata[] {
  const catalog: PaperMetadata[] = [];

  for (let year = MAX_YEAR; year >= MIN_YEAR; year--) {
    const paperPath = path.join(PAPERS_DIR, `${year}.json`);
    const rawMeta = readJsonSafe(paperPath);
    const pdfUrl = resolvePdfUrlForYear(year);

    if (rawMeta) {
      const meta = validatePaperMetadata(rawMeta);
      if (meta) {
        const questions = getQuestionsForYear(year);
        const verifiedKeysCount =
          questions.length > 0
            ? questions.filter((q) => q.answer !== null).length
            : null;
        catalog.push({
          ...meta,
          verifiedKeysCount,
          pdfUrl: toServingPdfUrl(meta.pdfUrl ?? pdfUrl),
        });
        continue;
      }
    }

    catalog.push({
      id: `GATE-MT-${year}`,
      year,
      title: `GATE Metallurgical Engineering (MT) ${year}`,
      subject: "Metallurgical Engineering",
      durationMinutes: 180,
      totalQuestions: null,
      totalMarks: null,
      verifiedKeysCount: null,
      pdfUrl,
      availabilityStatus: "unavailable",
      markingScheme: DEFAULT_MARKING_SCHEME,
    });
  }

  return catalog;
}

export function getPaperForEvaluation(year: number): PaperWithQuestions | null {
  if (!Number.isInteger(year) || year < MIN_YEAR || year > MAX_YEAR) {
    return null;
  }
  const paperPath = path.join(PAPERS_DIR, `${year}.json`);
  const rawMeta = readJsonSafe(paperPath);
  const meta = rawMeta ? validatePaperMetadata(rawMeta) : null;
  const questions = getQuestionsForYear(year);

  if (!meta && questions.length === 0) {
    return null;
  }

  const resolvedBaseMeta = meta ?? {
    id: `GATE-MT-${year}`,
    year,
    title: `GATE Metallurgical Engineering (MT) ${year}`,
    subject: "Metallurgical Engineering",
    durationMinutes: 180,
    totalQuestions: questions.length,
    totalMarks: questions.reduce((sum, q) => sum + q.marks, 0),
    pdfUrl: `/papers/${year}.pdf`,
    availabilityStatus: "available" as const,
    markingScheme: DEFAULT_MARKING_SCHEME,
  };

  return {
    ...resolvedBaseMeta,
    pdfUrl: toServingPdfUrl(resolvedBaseMeta.pdfUrl),
    questions,
  };
}

export function getPaperByYear(year: number): PaperWithQuestions | null {
  if (!Number.isInteger(year) || year < MIN_YEAR || year > MAX_YEAR) {
    return null;
  }
  const catalog = getPaperCatalog();
  const meta = catalog.find((p) => p.year === year);
  if (!meta) return null;

  const questions = getQuestionsForYear(year);
  return {
    ...meta,
    questions,
  };
}

export function toExamPaperPayload(paper: PaperWithQuestions): ExamPaperPayload {
  return {
    id: paper.id,
    year: paper.year,
    title: paper.title,
    subject: paper.subject,
    durationMinutes: paper.durationMinutes,
    totalQuestions: paper.totalQuestions,
    totalMarks: paper.totalMarks,
    pdfUrl: paper.pdfUrl,
    availabilityStatus: paper.availabilityStatus,
    isSampleFixture: paper.isSampleFixture,
    sampleNotice: paper.sampleNotice,
    markingScheme: paper.markingScheme,
    instructions: paper.instructions,
    questions: paper.questions.map((q) => ({
      id: q.id,
      paperId: q.paperId,
      year: q.year,
      number: q.number,
      section: q.section,
      type: q.type,
      marks: q.marks,
      negativeMarks: q.negativeMarks,
      partialCredit: q.partialCredit,
      subject: q.subject,
      topic: q.topic,
      content: q.content,
      ...(q.options ? { options: q.options } : {}),
      verificationStatus: q.verificationStatus,
      ...(q.verificationFlags ? { verificationFlags: q.verificationFlags } : {}),
      ...(q.source ? { source: q.source } : {}),
    })),
  };
}

export function getAllImportedQuestions(): Question[] {
  if (!fs.existsSync(QUESTIONS_DIR)) return [];
  const files = fs
    .readdirSync(QUESTIONS_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .reverse();

  const all: Question[] = [];
  for (const file of files) {
    const raw = readJsonSafe(path.join(QUESTIONS_DIR, file));
    if (!Array.isArray(raw)) continue;
    for (const item of raw) {
      const q = validateQuestion(item);
      if (q) all.push(q);
    }
  }

  return all.sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return a.number - b.number;
  });
}

export function getPlatformStats() {
  const catalog = getPaperCatalog();
  const questions = getAllImportedQuestions();
  const cbtReadyPapers = catalog.filter(
    (p) => p.availabilityStatus === "available" || p.availabilityStatus === "sample"
  );
  const pdfAvailablePapers = catalog.filter((p) => p.pdfUrl !== null);

  return {
    totalCatalogYears: catalog.length,
    yearRange: `${MIN_YEAR}–${MAX_YEAR}`,
    cbtAvailableCount: cbtReadyPapers.length,
    pdfAvailableCount: pdfAvailablePapers.length,
    totalQuestions: questions.length,
    verifiedQuestions: questions.filter((q) => q.verificationStatus === "verified")
      .length,
  };
}
