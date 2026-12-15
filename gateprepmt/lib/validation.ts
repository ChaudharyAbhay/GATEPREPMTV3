import type {
  MockDifficulty,
  NatAnswerRange,
  PaperCategory,
  PaperMarkingScheme,
  PaperMetadata,
  Question,
  QuestionOption,
  QuestionType,
  VerificationStatus,
} from "@/types/exam";

const VALID_TYPES = new Set<QuestionType>(["MCQ", "MSQ", "NAT"]);
const VALID_STATUSES = new Set<VerificationStatus>([
  "verified",
  "pending",
  "flagged",
  "sample",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidNatRange(value: unknown): value is NatAnswerRange {
  if (!isRecord(value)) return false;
  const baseValid =
    typeof value.min === "number" &&
    Number.isFinite(value.min) &&
    typeof value.max === "number" &&
    Number.isFinite(value.max);
  if (!baseValid) return false;
  if (value.acceptedRanges !== undefined) {
    if (!Array.isArray(value.acceptedRanges)) return false;
    return value.acceptedRanges.every(
      (r) =>
        isRecord(r) &&
        typeof r.min === "number" &&
        Number.isFinite(r.min) &&
        typeof r.max === "number" &&
        Number.isFinite(r.max)
    );
  }
  return true;
}

function isValidOptions(value: unknown): value is QuestionOption[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (opt) =>
      isRecord(opt) &&
      typeof opt.id === "string" &&
      typeof opt.text === "string"
  );
}

export function validateQuestion(raw: unknown): Question | null {
  if (!isRecord(raw)) return null;
  if (
    typeof raw.id !== "string" ||
    typeof raw.year !== "number" ||
    typeof raw.number !== "number" ||
    typeof raw.type !== "string" ||
    !VALID_TYPES.has(raw.type as QuestionType) ||
    typeof raw.marks !== "number" ||
    typeof raw.subject !== "string" ||
    typeof raw.topic !== "string" ||
    !isRecord(raw.content) ||
    typeof raw.content.text !== "string"
  ) {
    return null;
  }

  const qType = raw.type as QuestionType;
  const options = raw.options !== undefined ? raw.options : undefined;
  if (options !== undefined && !isValidOptions(options)) {
    return null;
  }

  let validAnswer: Question["answer"] = null;
  if (raw.answer === null || raw.answer === undefined) {
    validAnswer = null;
  } else if (Array.isArray(raw.answer)) {
    if (raw.answer.every((item) => typeof item === "string")) {
      validAnswer = raw.answer;
    } else {
      return null;
    }
  } else if (isValidNatRange(raw.answer)) {
    validAnswer = raw.answer;
  } else {
    return null;
  }

  const verificationStatus: VerificationStatus =
    typeof raw.verificationStatus === "string" &&
    VALID_STATUSES.has(raw.verificationStatus as VerificationStatus)
      ? (raw.verificationStatus as VerificationStatus)
      : "pending";

  const images = Array.isArray(raw.content.images)
    ? raw.content.images.filter(
        (img): img is NonNullable<Question["content"]["images"]>[number] =>
          isRecord(img) && typeof img.src === "string" && typeof img.alt === "string"
      )
    : undefined;

  return {
    id: raw.id,
    paperId:
      typeof raw.paperId === "string" ? raw.paperId : `GATE-MT-${raw.year}`,
    year: raw.year,
    number: raw.number,
    section:
      raw.section === "GA" || raw.section === "MT" ? raw.section : undefined,
    type: qType,
    marks: raw.marks,
    negativeMarks:
      typeof raw.negativeMarks === "number" ? raw.negativeMarks : undefined,
    partialCredit:
      typeof raw.partialCredit === "boolean" ? raw.partialCredit : undefined,
    subject: raw.subject,
    topic: raw.topic,
    content: {
      format:
        raw.content.format === "latex" ||
        raw.content.format === "text" ||
        raw.content.format === "markdown"
          ? raw.content.format
          : "latex",
      text: raw.content.text,
      ...(images && images.length > 0 ? { images } : {}),
    },
    ...(options ? { options } : {}),
    answer: validAnswer,
    explanation: typeof raw.explanation === "string" ? raw.explanation : null,
    verificationStatus,
    verificationFlags: Array.isArray(raw.verificationFlags)
      ? raw.verificationFlags.filter((f): f is string => typeof f === "string")
      : undefined,
    source: isRecord(raw.source)
      ? {
          pdf: typeof raw.source.pdf === "string" ? raw.source.pdf : null,
          page: typeof raw.source.page === "number" ? raw.source.page : null,
        }
      : undefined,
    ...(typeof raw.templateId === "string" ? { templateId: raw.templateId } : {}),
  };
}

export function validatePaperMetadata(raw: unknown): PaperMetadata | null {
  if (!isRecord(raw)) return null;
  if (
    typeof raw.id !== "string" ||
    typeof raw.year !== "number" ||
    typeof raw.title !== "string" ||
    typeof raw.subject !== "string" ||
    typeof raw.durationMinutes !== "number"
  ) {
    return null;
  }

  const ms = isRecord(raw.markingScheme) ? raw.markingScheme : {};
  const markingScheme: PaperMarkingScheme = {
    mcq1MarkNegative:
      typeof ms.mcq1MarkNegative === "number" ? ms.mcq1MarkNegative : 1 / 3,
    mcq2MarkNegative:
      typeof ms.mcq2MarkNegative === "number" ? ms.mcq2MarkNegative : 2 / 3,
    msqNegative: typeof ms.msqNegative === "number" ? ms.msqNegative : 0,
    msqPartialCredit:
      typeof ms.msqPartialCredit === "boolean" ? ms.msqPartialCredit : false,
    natNegative: typeof ms.natNegative === "number" ? ms.natNegative : 0,
  };

  const availability =
    raw.availabilityStatus === "available" ||
    raw.availabilityStatus === "unavailable" ||
    raw.availabilityStatus === "sample"
      ? raw.availabilityStatus
      : "unavailable";

  const category: PaperCategory | undefined =
    raw.category === "pyq" ||
    raw.category === "mock_full" ||
    raw.category === "mock_subject" ||
    raw.category === "mock_topic"
      ? raw.category
      : undefined;

  const difficulty: MockDifficulty | undefined =
    raw.difficulty === "standard" ||
    raw.difficulty === "tough" ||
    raw.difficulty === "rank_booster"
      ? raw.difficulty
      : undefined;

  return {
    id: raw.id,
    year: raw.year,
    title: raw.title,
    subject: raw.subject,
    durationMinutes: raw.durationMinutes,
    totalQuestions:
      typeof raw.totalQuestions === "number" ? raw.totalQuestions : null,
    totalMarks: typeof raw.totalMarks === "number" ? raw.totalMarks : null,
    verifiedKeysCount:
      typeof raw.verifiedKeysCount === "number" ? raw.verifiedKeysCount : null,
    pdfUrl: typeof raw.pdfUrl === "string" ? raw.pdfUrl : null,
    availabilityStatus: availability,
    ...(category ? { category } : {}),
    ...(typeof raw.mockNumber === "number" ? { mockNumber: raw.mockNumber } : {}),
    ...(typeof raw.topicFocus === "string" ? { topicFocus: raw.topicFocus } : {}),
    ...(difficulty ? { difficulty } : {}),
    ...(typeof raw.diagramCount === "number" ? { diagramCount: raw.diagramCount } : {}),
    isSampleFixture:
      typeof raw.isSampleFixture === "boolean" ? raw.isSampleFixture : false,
    sampleNotice:
      typeof raw.sampleNotice === "string" ? raw.sampleNotice : undefined,
    markingScheme,
    instructions: Array.isArray(raw.instructions)
      ? raw.instructions.filter((i): i is string => typeof i === "string")
      : undefined,
  };
}
