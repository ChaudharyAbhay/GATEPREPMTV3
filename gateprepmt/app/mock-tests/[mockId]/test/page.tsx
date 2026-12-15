import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { toExamPaperPayload } from "@/lib/data";
import { getMockCatalog, getMockPaperById } from "@/lib/mocks";

export function generateStaticParams() {
  return getMockCatalog().map((m) => ({ mockId: m.id }));
}
import { CBTExam } from "@/components/cbt/cbt-exam";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

async function MockTestContent({
  params,
}: {
  params: Promise<{ mockId: string }>;
}) {
  const { mockId } = await params;
  const paper = getMockPaperById(mockId);

  if (!paper) {
    notFound();
  }

  if (paper.questions.length === 0) {
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-1 items-center px-4 py-12">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              Mock Test Questions Unavailable
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>Could not load questions for {paper.id}.</p>
            <Button asChild variant="outline">
              <Link href="/mock-tests">
                <ArrowLeft className="h-4 w-4" />
                Back to Mock Tests
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  const clientSafePayload = toExamPaperPayload(paper);
  return <CBTExam paper={clientSafePayload} />;
}

export default function MockTestCBTPage(
  props: PageProps<"/mock-tests/[mockId]/test">
) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[1600px] flex-1 space-y-4 p-4 sm:p-6">
          <Skeleton className="h-14 w-full rounded-lg" />
          <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
            <Skeleton className="h-[520px] rounded-xl" />
            <Skeleton className="h-[520px] rounded-xl" />
          </div>
        </div>
      }
    >
      <MockTestContent params={props.params} />
    </Suspense>
  );
}
