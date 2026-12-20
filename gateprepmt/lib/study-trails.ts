import { CORE_STUDY_TRAILS } from "@/lib/study-trails-core";
import { APPLIED_STUDY_TRAILS } from "@/lib/study-trails-applied";
import type { SubjectTrail, TrailNode } from "@/lib/study-trails-types";

export type {
  SubjectTrail,
  TrailCheckpointQuestion,
  TrailDiagramKey,
  TrailFormulaCard,
  TrailNode,
  TrailNodeTier,
} from "@/lib/study-trails-types";

export const STUDY_TRAILS: SubjectTrail[] = [
  ...CORE_STUDY_TRAILS,
  ...APPLIED_STUDY_TRAILS,
];

export function getTrailBySlug(slug: string): SubjectTrail | undefined {
  return STUDY_TRAILS.find((trail) => trail.slug === slug);
}

export function getAllTrailNodes(): Array<{
  trail: SubjectTrail;
  node: TrailNode;
}> {
  const out: Array<{ trail: SubjectTrail; node: TrailNode }> = [];
  for (const trail of STUDY_TRAILS) {
    for (const node of trail.nodes) {
      out.push({ trail, node });
    }
  }
  return out;
}

export function getTotalTrailXp(): number {
  let sum = 0;
  for (const trail of STUDY_TRAILS) {
    for (const node of trail.nodes) {
      sum += node.xp;
    }
  }
  return sum;
}
