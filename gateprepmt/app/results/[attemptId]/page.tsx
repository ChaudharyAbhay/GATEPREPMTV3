import { Suspense } from "react";
import { ResultsClient } from "@/components/results/results-client";
import { Skeleton } from "@/components/ui/skeleton";

async function ResultsContent({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  return <ResultsClient attemptId={attemptId} />;
}

export default function ResultsPage(props: PageProps<"/results/[attemptId]">) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="space-y-6">
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-96 w-full rounded-xl" />
          </div>
        }
      >
        <ResultsContent params={props.params} />
      </Suspense>
    </main>
  );
}
