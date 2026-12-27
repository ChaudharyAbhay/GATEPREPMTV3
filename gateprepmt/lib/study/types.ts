export interface StudySectionTable {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export type TextbookDiagramId =
  | "xrd-bragg"
  | "crystal-voids"
  | "fe-c-lever"
  | "ttt-cct"
  | "ellingham-explorer"
  | "pourbaix-evans"
  | "regular-solution"
  | "pipe-boundary-transport"
  | "biot-lumped-heat"
  | "blast-furnace-rist"
  | "steelmaking-refining"
  | "mohr-yield"
  | "dislocation-hall-petch"
  | "fracture-paris-creep"
  | "rolling-forging"
  | "chvorinov-supercooling"
  | "bonding-energy-well"
  | "schmid-slip-twin"
  | "carnot-clausius-pt"
  | "shrinking-core"
  | "froth-flotation"
  | "wire-drawing-fld";

export interface StudySection {
  id: string;
  heading: string;
  body: string[];
  note?: {
    title: string;
    text: string;
  };
  table?: StudySectionTable;
  diagram?: {
    id: TextbookDiagramId;
    title: string;
    caption: string;
    source?: string;
  };
}

export interface StudyWorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface StudyCheckpoint {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudyChapter {
  id: string;
  number: number;
  partLabel?: string;
  title: string;
  subtitle: string;
  sourceRefs: string[];
  estimatedMins: number;
  sections: StudySection[];
  workedExamples: StudyWorkedExample[];
  checkpoints: StudyCheckpoint[];
  practiceSubject: string;
  practiceQuery: string;
}

export type StudyVolumeSlug =
  | "physical-metallurgy"
  | "phase-transformations"
  | "thermodynamics"
  | "transport-phenomena"
  | "extractive-metallurgy"
  | "mechanical-metallurgy";

export interface StudyChapterMeta {
  id: string;
  number: number;
  partLabel?: string;
  title: string;
  bookRef: string;
}

export interface StudyVolumeMeta {
  slug: StudyVolumeSlug;
  volumeNumber: number;
  title: string;
  shortTitle: string;
  subjectKey: string;
  primarySources: string[];
  overview: string;
  chapterTitles: StudyChapterMeta[];
  totalEstimatedMins: number;
}
