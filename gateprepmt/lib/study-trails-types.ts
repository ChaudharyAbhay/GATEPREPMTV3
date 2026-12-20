export type TrailNodeTier =
  | "Foundation"
  | "Core"
  | "Interactive Lab"
  | "Trap Drill"
  | "Summit Boss";

export type TrailDiagramKey = "fec" | "ellingham" | "ttt" | "mohr" | "xrd";

export interface TrailFormulaCard {
  label: string;
  latex: string;
  note: string;
}

export interface TrailCheckpointQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TrailNode {
  id: string;
  order: number;
  tier: TrailNodeTier;
  xp: number;
  elevationLabel: string;
  estimatedMins: number;
  title: string;
  subtitle: string;
  concepts: string[];
  keyFormulas: TrailFormulaCard[];
  natTrap: string;
  diagramKey?: TrailDiagramKey;
  diagramTitle?: string;
  checkpoints: TrailCheckpointQuestion[];
  practiceSubject: string;
}

export interface SubjectTrail {
  slug:
    | "physical-metallurgy"
    | "thermodynamics"
    | "extractive-metallurgy"
    | "mechanical-metallurgy"
    | "manufacturing-processes"
    | "math-aptitude";
  title: string;
  shortTitle: string;
  codename: string;
  subjectKey: string;
  gateMarks: string;
  summitName: string;
  tagline: string;
  nodes: TrailNode[];
}
