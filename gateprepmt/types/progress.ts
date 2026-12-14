export type QuestionAttemptOutcome =
  | "correct"
  | "incorrect"
  | "attempted"
  | "completed";

export interface QuestionProgressRecord {
  questionId: string;
  year: number;
  subject: string;
  topic: string;
  outcome: QuestionAttemptOutcome;
  userResponse?: string[] | string;
  updatedAt: number;
}

export type ProgressMap = Record<string, QuestionProgressRecord>;

export interface SubjectProgressStats {
  subject: string;
  total: number;
  attempted: number;
  correct: number;
  incorrect: number;
  percentage: number;
}

export interface OverallProgressStats {
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  completionPercentage: number;
  accuracyPercentage: number | null;
  bySubject: Record<string, SubjectProgressStats>;
}

/**
 * Storage adapter interface designed to swap localStorage for Supabase
 * (email/Google auth + `question_progress` table keyed by `user_id`) later
 * without changing UI components.
 */
export interface ProgressStorageAdapter {
  getAll(userId?: string): Promise<ProgressMap>;
  upsert(record: QuestionProgressRecord, userId?: string): Promise<ProgressMap>;
  remove(questionId: string, userId?: string): Promise<ProgressMap>;
  clearSubject(subject: string, userId?: string): Promise<ProgressMap>;
  clearAll(userId?: string): Promise<ProgressMap>;
}
