import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const QUESTIONS_DIR = path.join(ROOT, "data", "questions");
const MOCK_POOL_PATH = path.join(ROOT, "data", "mocks", "pool.json");
const OUT_DIR = path.join(ROOT, "public", "eval-keys");
const OUT_PAPERS_DIR = path.join(OUT_DIR, "papers");

function toCompactKeyMap(items) {
  const map = {};
  if (!Array.isArray(items)) return map;
  for (const q of items) {
    if (!q || typeof q !== "object" || typeof q.id !== "string") continue;
    const entry = {
      a: q.answer ?? null,
    };
    if (q.natRange !== undefined && q.natRange !== null) {
      entry.r = q.natRange;
    }
    if (typeof q.explanation === "string" && q.explanation.trim().length > 0) {
      entry.e = q.explanation;
    }
    map[q.id] = entry;
  }
  return map;
}

fs.mkdirSync(OUT_PAPERS_DIR, { recursive: true });

let paperCount = 0;
if (fs.existsSync(QUESTIONS_DIR)) {
  const files = fs.readdirSync(QUESTIONS_DIR).filter((f) => f.endsWith(".json"));
  for (const file of files) {
    const raw = JSON.parse(fs.readFileSync(path.join(QUESTIONS_DIR, file), "utf-8"));
    const compact = toCompactKeyMap(raw);
    fs.writeFileSync(path.join(OUT_PAPERS_DIR, file), JSON.stringify(compact));
    paperCount += 1;
  }
}

let mockKeyCount = 0;
if (fs.existsSync(MOCK_POOL_PATH)) {
  const rawPool = JSON.parse(fs.readFileSync(MOCK_POOL_PATH, "utf-8"));
  const compactPool = toCompactKeyMap(rawPool);
  mockKeyCount = Object.keys(compactPool).length;
  fs.writeFileSync(
    path.join(OUT_DIR, "mocks-pool.json"),
    JSON.stringify(compactPool)
  );
}

console.log(
  `Built static eval-keys: ${paperCount} paper bundles + ${mockKeyCount} mock pool keys.`
);
