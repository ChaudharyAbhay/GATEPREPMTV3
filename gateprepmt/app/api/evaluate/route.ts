import { NextResponse } from "next/server";
import { getPaperForEvaluation } from "@/lib/data";
import { getMockPaperForEvaluation } from "@/lib/mocks";
import { evaluateExamAttempt } from "@/lib/marking";
import type { ExamAttemptState } from "@/types/exam";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { attempt?: ExamAttemptState };
    const attempt = body?.attempt;

    if (
      !attempt ||
      typeof attempt.year !== "number" ||
      typeof attempt.attemptId !== "string" ||
      !attempt.submitted
    ) {
      return NextResponse.json(
        { error: "Invalid or unsubmitted examination attempt." },
        { status: 400 }
      );
    }

    const paper =
      typeof attempt.paperId === "string" && attempt.paperId.startsWith("MOCK-")
        ? getMockPaperForEvaluation(attempt.paperId)
        : getPaperForEvaluation(attempt.year);
    if (!paper || paper.questions.length === 0) {
      return NextResponse.json(
        { error: "Paper data not found for this examination." },
        { status: 404 }
      );
    }

    const summary = evaluateExamAttempt(paper, attempt);
    return NextResponse.json(summary);
  } catch {
    return NextResponse.json(
      { error: "Failed to evaluate examination attempt." },
      { status: 500 }
    );
  }
}
