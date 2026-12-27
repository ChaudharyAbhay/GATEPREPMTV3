import type { StudyChapter, StudyVolumeSlug } from "@/lib/study/types";

type ChapterImporter = () => Promise<StudyChapter>;

const CHAPTER_LOADERS: Record<string, ChapterImporter> = {
  // Volume 1: Physical Metallurgy & Materials Science (14 Chapters)
  "physical-metallurgy:pm-01": () => import("@/lib/study/volumes/vol-1/ch-01").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-02": () => import("@/lib/study/volumes/vol-1/ch-02").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-03": () => import("@/lib/study/volumes/vol-1/ch-03").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-04": () => import("@/lib/study/volumes/vol-1/ch-04").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-05": () => import("@/lib/study/volumes/vol-1/ch-05").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-06": () => import("@/lib/study/volumes/vol-1/ch-06").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-07": () => import("@/lib/study/volumes/vol-1/ch-07").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-08": () => import("@/lib/study/volumes/vol-1/ch-08").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-09": () => import("@/lib/study/volumes/vol-1/ch-09").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-10": () => import("@/lib/study/volumes/vol-1/ch-10").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-11": () => import("@/lib/study/volumes/vol-1/ch-11").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-12": () => import("@/lib/study/volumes/vol-1/ch-12").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-13": () => import("@/lib/study/volumes/vol-1/ch-13").then((m) => m.CHAPTER),
  "physical-metallurgy:pm-14": () => import("@/lib/study/volumes/vol-1/ch-14").then((m) => m.CHAPTER),

  // Volume 2: Phase Transformations in Metals & Alloys (6 Chapters)
  "phase-transformations:pt-01": () => import("@/lib/study/volumes/vol-2/ch-01").then((m) => m.CHAPTER),
  "phase-transformations:pt-02": () => import("@/lib/study/volumes/vol-2/ch-02").then((m) => m.CHAPTER),
  "phase-transformations:pt-03": () => import("@/lib/study/volumes/vol-2/ch-03").then((m) => m.CHAPTER),
  "phase-transformations:pt-04": () => import("@/lib/study/volumes/vol-2/ch-04").then((m) => m.CHAPTER),
  "phase-transformations:pt-05": () => import("@/lib/study/volumes/vol-2/ch-05").then((m) => m.CHAPTER),
  "phase-transformations:pt-06": () => import("@/lib/study/volumes/vol-2/ch-06").then((m) => m.CHAPTER),

  // Volume 3: Metallurgical Thermodynamics & Thermal Physics (15 Chapters)
  "thermodynamics:th-01": () => import("@/lib/study/volumes/vol-3/ch-01").then((m) => m.CHAPTER),
  "thermodynamics:th-02": () => import("@/lib/study/volumes/vol-3/ch-02").then((m) => m.CHAPTER),
  "thermodynamics:th-03": () => import("@/lib/study/volumes/vol-3/ch-03").then((m) => m.CHAPTER),
  "thermodynamics:th-04": () => import("@/lib/study/volumes/vol-3/ch-04").then((m) => m.CHAPTER),
  "thermodynamics:th-05": () => import("@/lib/study/volumes/vol-3/ch-05").then((m) => m.CHAPTER),
  "thermodynamics:th-06": () => import("@/lib/study/volumes/vol-3/ch-06").then((m) => m.CHAPTER),
  "thermodynamics:th-07": () => import("@/lib/study/volumes/vol-3/ch-07").then((m) => m.CHAPTER),
  "thermodynamics:th-08": () => import("@/lib/study/volumes/vol-3/ch-08").then((m) => m.CHAPTER),
  "thermodynamics:th-09": () => import("@/lib/study/volumes/vol-3/ch-09").then((m) => m.CHAPTER),
  "thermodynamics:th-10": () => import("@/lib/study/volumes/vol-3/ch-10").then((m) => m.CHAPTER),
  "thermodynamics:th-11": () => import("@/lib/study/volumes/vol-3/ch-11").then((m) => m.CHAPTER),
  "thermodynamics:th-12": () => import("@/lib/study/volumes/vol-3/ch-12").then((m) => m.CHAPTER),
  "thermodynamics:th-13": () => import("@/lib/study/volumes/vol-3/ch-13").then((m) => m.CHAPTER),
  "thermodynamics:th-14": () => import("@/lib/study/volumes/vol-3/ch-14").then((m) => m.CHAPTER),
  "thermodynamics:th-15": () => import("@/lib/study/volumes/vol-3/ch-15").then((m) => m.CHAPTER),

  // Volume 4: Transport Phenomena (13 Chapters)
  "transport-phenomena:tp-00": () => import("@/lib/study/volumes/vol-4/ch-00").then((m) => m.CHAPTER),
  "transport-phenomena:tp-01": () => import("@/lib/study/volumes/vol-4/ch-01").then((m) => m.CHAPTER),
  "transport-phenomena:tp-02": () => import("@/lib/study/volumes/vol-4/ch-02").then((m) => m.CHAPTER),
  "transport-phenomena:tp-03": () => import("@/lib/study/volumes/vol-4/ch-03").then((m) => m.CHAPTER),
  "transport-phenomena:tp-04": () => import("@/lib/study/volumes/vol-4/ch-04").then((m) => m.CHAPTER),
  "transport-phenomena:tp-05": () => import("@/lib/study/volumes/vol-4/ch-05").then((m) => m.CHAPTER),
  "transport-phenomena:tp-06": () => import("@/lib/study/volumes/vol-4/ch-06").then((m) => m.CHAPTER),
  "transport-phenomena:tp-07": () => import("@/lib/study/volumes/vol-4/ch-07").then((m) => m.CHAPTER),
  "transport-phenomena:tp-08": () => import("@/lib/study/volumes/vol-4/ch-08").then((m) => m.CHAPTER),
  "transport-phenomena:tp-09": () => import("@/lib/study/volumes/vol-4/ch-09").then((m) => m.CHAPTER),
  "transport-phenomena:tp-10": () => import("@/lib/study/volumes/vol-4/ch-10").then((m) => m.CHAPTER),
  "transport-phenomena:tp-11": () => import("@/lib/study/volumes/vol-4/ch-11").then((m) => m.CHAPTER),
  "transport-phenomena:tp-12": () => import("@/lib/study/volumes/vol-4/ch-12").then((m) => m.CHAPTER),

  // Volume 5: Extractive Metallurgy, Ironmaking & Steelmaking (12 Chapters)
  "extractive-metallurgy:ex-01": () => import("@/lib/study/volumes/vol-5/ch-01").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-02": () => import("@/lib/study/volumes/vol-5/ch-02").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-03": () => import("@/lib/study/volumes/vol-5/ch-03").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-04": () => import("@/lib/study/volumes/vol-5/ch-04").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-05": () => import("@/lib/study/volumes/vol-5/ch-05").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-06": () => import("@/lib/study/volumes/vol-5/ch-06").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-07": () => import("@/lib/study/volumes/vol-5/ch-07").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-08": () => import("@/lib/study/volumes/vol-5/ch-08").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-09": () => import("@/lib/study/volumes/vol-5/ch-09").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-10": () => import("@/lib/study/volumes/vol-5/ch-10").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-11": () => import("@/lib/study/volumes/vol-5/ch-11").then((m) => m.CHAPTER),
  "extractive-metallurgy:ex-12": () => import("@/lib/study/volumes/vol-5/ch-12").then((m) => m.CHAPTER),

  // Volume 6: Mechanical Metallurgy, Testing & Metal Forming (16 Chapters)
  "mechanical-metallurgy:me-01": () => import("@/lib/study/volumes/vol-6/ch-01").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-02": () => import("@/lib/study/volumes/vol-6/ch-02").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-03": () => import("@/lib/study/volumes/vol-6/ch-03").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-04": () => import("@/lib/study/volumes/vol-6/ch-04").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-05": () => import("@/lib/study/volumes/vol-6/ch-05").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-06": () => import("@/lib/study/volumes/vol-6/ch-06").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-07": () => import("@/lib/study/volumes/vol-6/ch-07").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-08": () => import("@/lib/study/volumes/vol-6/ch-08").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-09": () => import("@/lib/study/volumes/vol-6/ch-09").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-10": () => import("@/lib/study/volumes/vol-6/ch-10").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-11": () => import("@/lib/study/volumes/vol-6/ch-11").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-12": () => import("@/lib/study/volumes/vol-6/ch-12").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-13": () => import("@/lib/study/volumes/vol-6/ch-13").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-14": () => import("@/lib/study/volumes/vol-6/ch-14").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-15": () => import("@/lib/study/volumes/vol-6/ch-15").then((m) => m.CHAPTER),
  "mechanical-metallurgy:me-16": () => import("@/lib/study/volumes/vol-6/ch-16").then((m) => m.CHAPTER),
};

const chapterCache = new Map<string, StudyChapter>();

export async function loadStudyChapter(
  volumeSlug: StudyVolumeSlug,
  chapterId: string
): Promise<StudyChapter | null> {
  const key = `${volumeSlug}:${chapterId}`;
  const cached = chapterCache.get(key);
  if (cached) return cached;

  const importer = CHAPTER_LOADERS[key];
  if (!importer) return null;

  const chapter = await importer();
  chapterCache.set(key, chapter);
  return chapter;
}
