import { notFound } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { getPaperByYear, getPaperCatalog } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QuestionStatusLegend } from "@/components/cbt/question-status-legend";
import { InstructionsClient } from "@/components/papers/instructions-client";

export function generateStaticParams() {
  return getPaperCatalog().map((p) => ({ year: String(p.year) }));
}

export default async function PaperInstructionsPage(
  props: PageProps<"/papers/[year]/instructions">
) {
  const { year: yearStr } = await props.params;
  const year = Number(yearStr);
  const paper = getPaperByYear(year);

  if (!paper) {
    notFound();
  }

  const isCbtReady =
    (paper.availabilityStatus === "available" ||
      paper.availabilityStatus === "sample") &&
    paper.questions.length > 0;

  if (!isCbtReady) {
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              CBT Mode Unavailable for GATE MT {year}
            </CardTitle>
            <CardDescription>
              Structured question data for {year} has not been imported yet.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <Button asChild variant="outline">
              <Link href="/papers">
                <ArrowLeft className="h-4 w-4" />
                Back to Papers
              </Link>
            </Button>
            {paper.pdfUrl && (
              <Button asChild>
                <a href={paper.pdfUrl} download={`GATE-MT-${year}.pdf`}>
                  Download Original PDF
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
      <Card>
        <CardHeader className="space-y-2 border-b border-border pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-xl sm:text-2xl">
              General Instructions — {paper.title}
            </CardTitle>
            <Badge variant="outline">
              Duration: {paper.durationMinutes} Minutes
            </Badge>
          </div>
          <CardDescription>
            Read the examination instructions carefully before starting the simulator.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 pt-6 text-sm">
          <section className="space-y-2">
            <h2 className="font-semibold text-foreground">
              1. Examination Structure &amp; Timer
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li>
                Total duration of the examination is{" "}
                <strong className="text-foreground">
                  {paper.durationMinutes} minutes
                </strong>{" "}
                ({paper.questions.length} questions, {paper.totalMarks ?? "—"} total marks).
              </li>
              <li>
                The countdown timer in the header tracks remaining time accurately using your session end timestamp and persists across refreshes.
              </li>
              <li>
                When the countdown reaches zero, the examination will automatically submit and evaluate your saved responses.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground">
              2. Question Types &amp; Marking Scheme
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li>
                <strong className="text-foreground">MCQ (Multiple Choice):</strong>{" "}
                Select one option. Wrong answers carry negative marking (−1/3 for 1-mark, −2/3 for 2-mark questions).
              </li>
              <li>
                <strong className="text-foreground">MSQ (Multiple Select):</strong>{" "}
                Select all correct options. Full marks only when all correct choices are selected; no negative marking.
              </li>
              <li>
                <strong className="text-foreground">NAT (Numerical Answer Type):</strong>{" "}
                Enter an integer or decimal value (negative numbers allowed where applicable); no negative marking.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-semibold text-foreground">
              3. Question Palette Legend
            </h2>
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <QuestionStatusLegend />
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground">
              4. Navigation &amp; Controls
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li>
                Click <strong className="text-foreground">Save &amp; Next</strong> to record your response and proceed to the next question.
              </li>
              <li>
                Click{" "}
                <strong className="text-foreground">
                  Mark for Review &amp; Next
                </strong>{" "}
                to flag a question for later review (with or without a saved answer).
              </li>
              <li>
                Click <strong className="text-foreground">Clear Response</strong> to remove the selected response for the current question.
              </li>
            </ul>
          </section>

          <InstructionsClient paper={paper} />
        </CardContent>
      </Card>
    </main>
  );
}
