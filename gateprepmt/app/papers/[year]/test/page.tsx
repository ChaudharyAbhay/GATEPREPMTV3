import { notFound } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import {
  getPaperByYear,
  getPaperCatalog,
  toExamPaperPayload,
} from "@/lib/data";
import { CBTExam } from "@/components/cbt/cbt-exam";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return getPaperCatalog().map((p) => ({ year: String(p.year) }));
}

export default async function PaperTestPage(
  props: PageProps<"/papers/[year]/test">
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
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              GATE MT {year} — CBT Unavailable
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              This paper has not been imported into structured JSON format yet, so CBT mode cannot be started.
            </p>
            <Button asChild variant="outline">
              <Link href="/papers">
                <ArrowLeft className="h-4 w-4" />
                Back to Previous Year Papers
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  const examPayload = toExamPaperPayload(paper);

  return <CBTExam paper={examPayload} />;
}
