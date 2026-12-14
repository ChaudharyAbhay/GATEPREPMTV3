import { Suspense } from "react";
import { ResultsClient } from "@/components/results/results-client";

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
          <div className="py-12 text-center text-sm text-muted-foreground">
            Loading examination results...
          </div>
        }
      >
        <ResultsContent params={props.params} />
      </Suspense>
    </main>
  );
}
