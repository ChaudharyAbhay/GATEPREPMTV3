import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileQuestion,
  AlertTriangle,
} from "lucide-react";
import { getPaperByYear, getPaperCatalog } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PdfViewerButton } from "@/components/papers/pdf-viewer-button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function generateStaticParams() {
  return getPaperCatalog().map((p) => ({ year: String(p.year) }));
}

export default async function PaperDetailPage(
  props: PageProps<"/papers/[year]">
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

  const verifiedKeyCount = paper.questions.filter((q) => q.answer !== null).length;
  const mcqCount = paper.questions.filter((q) => q.type === "MCQ").length;
  const msqCount = paper.questions.filter((q) => q.type === "MSQ").length;
  const natCount = paper.questions.filter((q) => q.type === "NAT").length;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <Link href="/papers" className="hover:text-foreground transition-colors">
                Previous Year Papers
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>GATE MT {paper.year}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Button asChild variant="ghost" size="sm">
          <Link href="/papers">
            <ArrowLeft className="h-4 w-4" />
            Back to Papers
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-2xl">{paper.title}</CardTitle>
              <CardDescription className="mt-1">
                Subject: {paper.subject}
              </CardDescription>
            </div>
            {paper.availabilityStatus === "available" ? (
              <Badge variant="success">CBT Available</Badge>
            ) : paper.availabilityStatus === "sample" ? (
              <Badge variant="warning">Development Sample Fixture</Badge>
            ) : (
              <Badge variant="secondary">CBT Not Yet Available</Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-md border border-border bg-muted/40 p-3">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <FileQuestion className="h-3.5 w-3.5" />
                Total Questions
              </p>
              <p className="mt-1 font-mono text-lg font-semibold">
                {paper.totalQuestions ?? "Not imported"}
              </p>
            </div>
            <div className="rounded-md border border-border bg-muted/40 p-3">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Award className="h-3.5 w-3.5" />
                Total Marks
              </p>
              <p className="mt-1 font-mono text-lg font-semibold">
                {paper.totalMarks ?? "Not imported"}
              </p>
            </div>
            <div className="rounded-md border border-border bg-muted/40 p-3">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                Duration
              </p>
              <p className="mt-1 font-mono text-lg font-semibold">
                {paper.durationMinutes} min
              </p>
            </div>
            <div className="rounded-md border border-border bg-muted/40 p-3">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Keys
              </p>
              <p className="mt-1 font-mono text-lg font-semibold">
                {isCbtReady ? `${verifiedKeyCount}/${paper.questions.length}` : "—"}
              </p>
            </div>
          </div>

          {isCbtReady ? (
            <>
              <div className="rounded-lg border border-border p-4 space-y-2">
                <h2 className="text-sm font-semibold">Paper Breakdown &amp; Marking Scheme</h2>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge variant="outline">MCQ: {mcqCount}</Badge>
                  <Badge variant="outline">MSQ: {msqCount}</Badge>
                  <Badge variant="outline">NAT: {natCount}</Badge>
                </div>
                <ul className="mt-2 space-y-1 text-xs text-muted-foreground list-disc pl-5">
                  <li>
                    1-mark MCQ: +1 for correct, −{Number(paper.markingScheme.mcq1MarkNegative.toFixed(2))} for incorrect.
                  </li>
                  <li>
                    2-mark MCQ: +2 for correct, −{Number(paper.markingScheme.mcq2MarkNegative.toFixed(2))} for incorrect.
                  </li>
                  <li>
                    MSQ &amp; NAT: Full marks for exact/in-range answer; no negative marking (
                    {paper.markingScheme.msqNegative === 0 ? "0" : `-${paper.markingScheme.msqNegative}`}).
                  </li>
                </ul>
              </div>

              {verifiedKeyCount < paper.questions.length && (
                <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <p>
                    Official answer keys for this year have not yet been imported into the JSON dataset. You can still take the full timed CBT exam; unverified questions will be marked as key-unavailable during result review.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
              <p>
                Structured CBT question data for GATE MT {paper.year} has not been imported yet.
                {paper.pdfUrl
                  ? " You can view or download the original question paper PDF below."
                  : " Neither the PDF nor question data is currently available for this year."}
              </p>
            </div>
          )}

          <Separator />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {isCbtReady ? (
                <Button asChild>
                  <Link href={`/papers/${paper.year}/instructions`}>
                    Proceed to Instructions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <Button disabled variant="secondary">
                  CBT Mode Unavailable
                </Button>
              )}
            </div>

            {paper.pdfUrl && (
              <PdfViewerButton
                pdfUrl={paper.pdfUrl}
                year={paper.year}
                size="default"
              />
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
