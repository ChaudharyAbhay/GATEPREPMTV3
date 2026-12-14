import fs from "node:fs";
import path from "node:path";
import type { PaperMetadata, PaperWithQuestions, Question } from "@/types/exam";
import { validatePaperMetadata, validateQuestion } from "@/lib/validation";

const MOCKS_DIR = path.join(process.cwd(), "data", "mocks");
const CATALOG_PATH = path.join(MOCKS_DIR, "catalog.json");
const POOL_PATH = path.join(MOCKS_DIR, "pool.json");

export interface MockManifest extends PaperMetadata {
  questionIds: string[];
}

let cachedCatalog: MockManifest[] | null = null;
let cachedPoolMap: Map<string, Question> | null = null;

function readJsonFile(filePath: string): unknown | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return null;
  }
}

function loadManifests(): MockManifest[] {
  if (cachedCatalog) return cachedCatalog;
  const raw = readJsonFile(CATALOG_PATH);
  if (!Array.isArray(raw)) return [];

  const manifests: MockManifest[] = [];
  for (const item of raw) {
    const meta = validatePaperMetadata(item);
    if (!meta || !Array.isArray((item as { questionIds?: unknown }).questionIds)) {
      continue;
    }
    const qIds = (item as { questionIds: unknown[] }).questionIds.filter(
      (id): id is string => typeof id === "string"
    );
    manifests.push({
      ...meta,
      questionIds: qIds,
    });
  }
  cachedCatalog = manifests;
  return manifests;
}

function loadPoolMap(): Map<string, Question> {
  if (cachedPoolMap) return cachedPoolMap;
  const raw = readJsonFile(POOL_PATH);
  const map = new Map<string, Question>();
  if (Array.isArray(raw)) {
    for (const item of raw) {
      const q = validateQuestion(item);
      if (q) map.set(q.id, q);
    }
  }
  cachedPoolMap = map;
  return map;
}

export function getMockCatalog(): PaperMetadata[] {
  return loadManifests().map((manifest) => {
    const meta = { ...manifest };
    delete (meta as { questionIds?: string[] }).questionIds;
    return meta;
  });
}

export function getMockCounts() {
  const catalog = loadManifests();
  return {
    total: catalog.length,
    fullLength: catalog.filter((m) => m.category === "mock_full").length,
    subjectWise: catalog.filter((m) => m.category === "mock_subject").length,
    topicMini: catalog.filter((m) => m.category === "mock_topic").length,
  };
}

export function getMockPaperById(mockId: string): PaperWithQuestions | null {
  const manifests = loadManifests();
  const manifest = manifests.find((m) => m.id === mockId);
  if (!manifest) return null;

  const pool = loadPoolMap();
  const questions: Question[] = [];

  for (let i = 0; i < manifest.questionIds.length; i++) {
    const q = pool.get(manifest.questionIds[i]);
    if (!q) continue;
    questions.push({
      ...q,
      paperId: manifest.id,
      number: i + 1,
    });
  }

  const meta = { ...manifest };
  delete (meta as { questionIds?: string[] }).questionIds;
  return {
    ...meta,
    totalQuestions: questions.length,
    totalMarks: questions.reduce((sum, q) => sum + q.marks, 0),
    verifiedKeysCount: questions.filter((q) => q.answer !== null).length,
    questions,
  };
}

export function getMockPaperForEvaluation(mockId: string): PaperWithQuestions | null {
  return getMockPaperById(mockId);
}
