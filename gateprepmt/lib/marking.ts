import type {
  ExamAttemptState,
  ExamResultSummary,
  NatAnswerRange,
  PaperMarkingScheme,
  PaperWithQuestions,
  Question,
  QuestionEvaluation,
  UserResponseValue,
} from "@/types/exam";

export function isResponseProvided(
  qType: Question["type"],
  response: UserResponseValue | undefined
): boolean {
  if (response === undefined || response === null) return false;
  if (qType === "NAT") {
    return typeof response === "string" && response.trim().length > 0;
  }
  return Array.isArray(response) && response.length > 0;
}

export function getNegativeMarksForQuestion(
  question: Question,
  scheme: PaperMarkingScheme
): number {
  if (typeof question.negativeMarks === "number") {
    return Math.max(0, question.negativeMarks);
  }
  if (question.type === "MCQ") {
    return question.marks >= 2 ? scheme.mcq2MarkNegative : scheme.mcq1MarkNegative;
  }
  if (question.type === "MSQ") {
    return scheme.msqNegative;
  }
  return scheme.natNegative;
}

export function evaluateQuestionResponse(
  question: Question,
  userAnswer: UserResponseValue | undefined,
  scheme: PaperMarkingScheme
): QuestionEvaluation {
  const answered = isResponseProvided(question.type, userAnswer);

  if (!answered) {
    return {
      question,
      userAnswer,
      status: "unanswered",
      marksAwarded: 0,
      maxMarks: question.marks,
    };
  }

  if (question.answer === null || question.answer === undefined) {
    return {
      question,
      userAnswer,
      status: "unverified",
      marksAwarded: 0,
      maxMarks: question.marks,
    };
  }

  if (question.type === "MCQ") {
    const expected = Array.isArray(question.answer) ? question.answer : [];
    const selected = Array.isArray(userAnswer) ? userAnswer : [];
    const isCorrect =
      selected.length === 1 &&
      expected.length > 0 &&
      expected.includes(selected[0]);

    if (isCorrect) {
      return {
        question,
        userAnswer,
        status: "correct",
        marksAwarded: question.marks,
        maxMarks: question.marks,
      };
    }
    const neg = getNegativeMarksForQuestion(question, scheme);
    return {
      question,
      userAnswer,
      status: "incorrect",
      marksAwarded: neg > 0 ? -neg : 0,
      maxMarks: question.marks,
    };
  }

  if (question.type === "MSQ") {
    const expected = Array.isArray(question.answer)
      ? [...question.answer].sort()
      : [];
    const selected = Array.isArray(userAnswer) ? [...userAnswer].sort() : [];

    const exactMatch =
      expected.length > 0 &&
      selected.length === expected.length &&
      selected.every((val, idx) => val === expected[idx]);

    if (exactMatch) {
      return {
        question,
        userAnswer,
        status: "correct",
        marksAwarded: question.marks,
        maxMarks: question.marks,
      };
    }

    const allowPartial =
      question.partialCredit ?? scheme.msqPartialCredit ?? false;
    const hasWrongSelection = selected.some((val) => !expected.includes(val));

    if (allowPartial && !hasWrongSelection && selected.length > 0 && expected.length > 0) {
      const ratio = selected.length / expected.length;
      return {
        question,
        userAnswer,
        status: "partial",
        marksAwarded: Number((question.marks * ratio).toFixed(2)),
        maxMarks: question.marks,
      };
    }

    const neg = getNegativeMarksForQuestion(question, scheme);
    return {
      question,
      userAnswer,
      status: "incorrect",
      marksAwarded: neg > 0 ? -neg : 0,
      maxMarks: question.marks,
    };
  }

  // NAT evaluation
  const rawStr = typeof userAnswer === "string" ? userAnswer.trim() : "";
  const parsed = Number(rawStr);
  const range = question.answer as NatAnswerRange;

  if (!Number.isFinite(parsed)) {
    const neg = getNegativeMarksForQuestion(question, scheme);
    return {
      question,
      userAnswer,
      status: "incorrect",
      marksAwarded: neg > 0 ? -neg : 0,
      maxMarks: question.marks,
    };
  }

  // Allow tiny floating-point tolerance at boundaries
  const eps = 1e-6;
  const inRange =
    Array.isArray(range.acceptedRanges) && range.acceptedRanges.length > 0
      ? range.acceptedRanges.some(
          (r) => parsed >= r.min - eps && parsed <= r.max + eps
        )
      : parsed >= range.min - eps && parsed <= range.max + eps;

  if (inRange) {
    return {
      question,
      userAnswer,
      status: "correct",
      marksAwarded: question.marks,
      maxMarks: question.marks,
    };
  }

  const neg = getNegativeMarksForQuestion(question, scheme);
  return {
    question,
    userAnswer,
    status: "incorrect",
    marksAwarded: neg > 0 ? -neg : 0,
    maxMarks: question.marks,
  };
}

export function evaluateExamAttempt(
  paper: PaperWithQuestions,
  attempt: ExamAttemptState
): ExamResultSummary {
  const timeMap = attempt.timeSpentSeconds ?? {};
  const hasTrackedTime = Object.keys(timeMap).length > 0;
  const evaluations = paper.questions.map((question) => {
    const base = evaluateQuestionResponse(
      question,
      attempt.answers[question.id],
      paper.markingScheme
    );
    const tracked = timeMap[question.id];
    return typeof tracked === "number" && Number.isFinite(tracked)
      ? { ...base, timeSpentSeconds: Math.max(0, Math.round(tracked)) }
      : base;
  });

  let attemptedQuestions = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let partialCount = 0;
  let unansweredCount = 0;
  let unverifiedCount = 0;
  let marksObtained = 0;
  let gradableMaxMarks = 0;
  let trackedTimeSum = 0;

  for (const ev of evaluations) {
    if (typeof ev.timeSpentSeconds === "number") {
      trackedTimeSum += ev.timeSpentSeconds;
    }
    if (ev.status !== "unanswered") {
      attemptedQuestions += 1;
    }
    if (ev.question.answer !== null) {
      gradableMaxMarks += ev.maxMarks;
    }

    switch (ev.status) {
      case "correct":
        correctCount += 1;
        break;
      case "incorrect":
        incorrectCount += 1;
        break;
      case "partial":
        partialCount += 1;
        break;
      case "unanswered":
        unansweredCount += 1;
        break;
      case "unverified":
        unverifiedCount += 1;
        break;
    }
    marksObtained += ev.marksAwarded;
  }

  const verifiedAttempted = correctCount + incorrectCount + partialCount;
  const accuracyPercentage =
    verifiedAttempted > 0
      ? Number(((correctCount / verifiedAttempted) * 100).toFixed(1))
      : 0;

  const maxMarks = paper.questions.reduce((sum, q) => sum + q.marks, 0);
  const submittedAt = attempt.submittedAt ?? Date.now();
  const wallElapsedSeconds = Math.max(
    0,
    Math.round((submittedAt - attempt.startedAt) / 1000)
  );

  return {
    attemptId: attempt.attemptId,
    paper: {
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
    },
    startedAt: attempt.startedAt,
    submittedAt,
    submissionReason: attempt.submissionReason ?? "manual",
    totalQuestions: paper.questions.length,
    attemptedQuestions,
    correctCount,
    incorrectCount,
    partialCount,
    unansweredCount,
    unverifiedCount,
    marksObtained: Number(marksObtained.toFixed(2)),
    maxMarks,
    gradableMaxMarks,
    accuracyPercentage,
    totalTimeSpentSeconds: hasTrackedTime ? trackedTimeSum : wallElapsedSeconds,
    evaluations,
  };
}
