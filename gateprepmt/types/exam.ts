export type QuestionType = "MCQ" | "MSQ" | "NAT";

export type VerificationStatus = "verified" | "pending" | "flagged" | "sample";

export type QuestionSection = "GA" | "MT";

export type QuestionStatus =
  | "not_visited"
  | "not_answered"
  | "answered"
  | "marked_for_review"
  | "answered_and_marked";

export interface QuestionImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface QuestionContent {
  format: "latex" | "text" | "markdown";
  text: string;
  images?: QuestionImage[];
}

export interface QuestionOption {
  id: string;
  text: string;
  image?: string;
}

export interface NatAnswerRange {
  min: number;
  max: number;
  exact?: number;
  unit?: string;
  acceptedRanges?: Array<{ min: number; max: number }>;
}

export type QuestionAnswer = string[] | NatAnswerRange | null;

export interface QuestionSource {
  pdf: string | null;
  page: number | null;
}

export interface Question {
  id: string;
  paperId: string;
  year: number;
  number: number;
  section?: QuestionSection;
  type: QuestionType;
  marks: number;
  negativeMarks?: number;
  partialCredit?: boolean;
  subject: string;
  topic: string;
  content: QuestionContent;
  options?: QuestionOption[];
  answer: QuestionAnswer;
  explanation: string | null;
  verificationStatus: VerificationStatus;
  verificationFlags?: string[];
  source?: QuestionSource;
  templateId?: string;
}

export interface PaperMarkingScheme {
  mcq1MarkNegative: number;
  mcq2MarkNegative: number;
  msqNegative: number;
  msqPartialCredit: boolean;
  natNegative: number;
}

export type PaperAvailability = "available" | "unavailable" | "sample";

export type PaperCategory = "pyq" | "mock_full" | "mock_subject" | "mock_topic";

export type MockDifficulty = "standard" | "tough" | "rank_booster";

export interface PaperMetadata {
  id: string;
  year: number;
  title: string;
  subject: string;
  durationMinutes: number;
  totalQuestions: number | null;
  totalMarks: number | null;
  verifiedKeysCount?: number | null;
  pdfUrl: string | null;
  availabilityStatus: PaperAvailability;
  category?: PaperCategory;
  mockNumber?: number;
  topicFocus?: string;
  difficulty?: MockDifficulty;
  diagramCount?: number;
  isSampleFixture?: boolean;
  sampleNotice?: string;
  markingScheme: PaperMarkingScheme;
  instructions?: string[];
}

export interface PaperWithQuestions extends PaperMetadata {
  questions: Question[];
}

/** Client-safe question payload without answer key or explanation for active CBT sessions */
export type ExamQuestionPayload = Omit<Question, "answer" | "explanation">;

export interface ExamPaperPayload extends PaperMetadata {
  questions: ExamQuestionPayload[];
}

export type UserResponseValue = string[] | string;

export interface ExamAttemptState {
  attemptId: string;
  paperId: string;
  year: number;
  startedAt: number;
  endAt: number;
  durationMinutes: number;
  currentQuestionIndex: number;
  answers: Record<string, UserResponseValue>;
  statuses: Record<string, QuestionStatus>;
  markedForReview: Record<string, boolean>;
  visited: Record<string, boolean>;
  submitted: boolean;
  submittedAt?: number;
  submissionReason?: "manual" | "auto_timeout";
  timeSpentSeconds?: Record<string, number>;
}

export interface QuestionEvaluation {
  question: Question;
  userAnswer: UserResponseValue | undefined;
  status: "correct" | "incorrect" | "partial" | "unanswered" | "unverified";
  marksAwarded: number;
  maxMarks: number;
  timeSpentSeconds?: number;
}

export interface ExamResultSummary {
  attemptId: string;
  paper: PaperMetadata;
  startedAt: number;
  submittedAt: number;
  submissionReason: "manual" | "auto_timeout";
  totalQuestions: number;
  attemptedQuestions: number;
  correctCount: number;
  incorrectCount: number;
  partialCount: number;
  unansweredCount: number;
  unverifiedCount: number;
  marksObtained: number;
  maxMarks: number;
  gradableMaxMarks: number;
  accuracyPercentage: number;
  totalTimeSpentSeconds?: number;
  evaluations: QuestionEvaluation[];
}
