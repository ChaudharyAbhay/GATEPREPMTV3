import { Suspense } from "react";
import { ResultsClient } from "@/components/results/results-client";
import { Skeleton } from "@/components/ui/skeleton";

export default function ResultsPage() {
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
        <ResultsClient />
      </Suspense>
    </main>
  );
}
