import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Play } from "lucide-react";
import { getMockCatalog, getMockPaperById } from "@/lib/mocks";

export function generateStaticParams() {
  return getMockCatalog().map((m) => ({ mockId: m.id }));
}
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { QuestionStatusLegend } from "@/components/cbt/question-status-legend";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

async function MockInstructionsContent({
  params,
}: {
  params: Promise<{ mockId: string }>;
}) {
  const { mockId } = await params;
  const paper = getMockPaperById(mockId);

  if (!paper) {
    notFound();
  }

  const mcqCount = paper.questions.filter((q) => q.type === "MCQ").length;
  const msqCount = paper.questions.filter((q) => q.type === "MSQ").length;
  const natCount = paper.questions.filter((q) => q.type === "NAT").length;
  const diagCount = paper.questions.filter((q) => (q.content.images?.length ?? 0) > 0).length;
  const diffLabel =
    paper.difficulty === "rank_booster"
      ? "Rank Booster"
      : paper.difficulty === "tough"
        ? "IIT Tough"
        : paper.difficulty === "standard"
          ? "Standard GATE"
          : null;

  return (
    <>
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Link href="/mock-tests" className="hover:text-foreground transition-colors">
              Mock Tests
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{paper.id}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader className="space-y-2 border-b border-border pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="font-mono">
                {paper.id}
              </Badge>
              {diffLabel && (
                <Badge
                  variant={
                    paper.difficulty === "rank_booster"
                      ? "destructive"
                      : paper.difficulty === "tough"
                        ? "warning"
                        : "info"
                  }
                >
                  {diffLabel}
                </Badge>
              )}
              {diagCount > 0 && (
                <Badge variant="outline" className="font-mono">
                  {diagCount} Diagrams
                </Badge>
              )}
              <Badge variant="success">
                100% Verified Keys &amp; Solutions
              </Badge>
            </div>
            <Badge variant="outline">
              Duration: {paper.durationMinutes} Minutes
            </Badge>
          </div>
          <CardTitle className="text-xl sm:text-2xl">
            Instructions — {paper.title}
          </CardTitle>
          <CardDescription>
            {paper.category === "mock_full"
              ? "Authentic GATE MT examination blueprint: Q1–Q10 General Aptitude (15 marks) and Q11–Q65 Core Metallurgy & Engineering Mathematics (85 marks)."
              : `${paper.subject}${paper.topicFocus ? ` · ${paper.topicFocus}` : ""} targeted practice test in CBT mode.`}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 pt-6 text-sm">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">Questions</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                {paper.questions.length}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">Total Marks</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                {paper.totalMarks}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">Format Mix</p>
              <p className="mt-1 font-mono text-xs font-semibold text-foreground">
                {mcqCount} MCQ · {msqCount} MSQ · {natCount} NAT
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">Verified Keys</p>
              <p className="mt-1 flex items-center gap-1 font-mono text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                {paper.verifiedKeysCount}/{paper.questions.length}
              </p>
            </div>
          </div>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground">
              1. Marking Scheme &amp; Rules
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li>
                <strong className="text-foreground">MCQ (Multiple Choice):</strong>{" "}
                +1 or +2 marks for correct answer; −1/3 (for 1-mark) and −2/3 (for 2-mark) negative marking for wrong answer.
              </li>
              <li>
                <strong className="text-foreground">MSQ (Multiple Select):</strong>{" "}
                Full marks only when all correct choices are selected; zero negative marking.
              </li>
              <li>
                <strong className="text-foreground">NAT (Numerical Answer Type):</strong>{" "}
                Enter the computed numerical value; zero negative marking. Evaluation allows realistic rounding tolerances.
              </li>
              <li>
                Progress saves automatically in your browser. When the timer reaches zero, the mock test auto-submits and opens full answer review with step-by-step explanations.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-semibold text-foreground">
              2. Question Palette Legend
            </h2>
            <QuestionStatusLegend />
          </section>
        </CardContent>

        <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <Button asChild variant="outline">
            <Link href="/mock-tests">
              <ArrowLeft className="h-4 w-4" />
              Back to Mock Tests
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/mock-tests/${paper.id}/test`}>
              <Play className="h-4 w-4" />
              Start Mock Test Now
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}

export default function MockInstructionsPage(
  props: PageProps<"/mock-tests/[mockId]">
) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="space-y-4">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-96 w-full rounded-xl" />
          </div>
        }
      >
        <MockInstructionsContent params={props.params} />
      </Suspense>
    </main>
  );
}
