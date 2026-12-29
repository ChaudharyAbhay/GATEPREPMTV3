"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { ResultSummary } from "@/components/results/result-summary";
import { ResultAnalytics } from "@/components/results/result-analytics";
import { AnswerReview } from "@/components/results/answer-review";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchCloudExamAttempt } from "@/lib/exam-cloud-sync";
import {
  loadAttemptById,
  loadEvaluatedResult,
  saveEvaluatedResult,
} from "@/lib/exam-storage";
import { syncExamResultToProgress } from "@/lib/progress-store";
import type { ExamResultSummary } from "@/types/exam";

interface ResultsClientProps {
  attemptId?: string;
}

export function ResultsClient({ attemptId: propAttemptId }: ResultsClientProps) {
  const routeParams = useParams<{ attemptId: string }>();
  const attemptId = propAttemptId ?? routeParams?.attemptId ?? "";
  const [result, setResult] = useState<ExamResultSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadOrEvaluate() {
      const cached = loadEvaluatedResult(attemptId);
      if (cached) {
        syncExamResultToProgress(cached);
        if (active) {
          setResult(cached);
          setLoading(false);
        }
        return;
      }

      let savedAttempt = loadAttemptById(attemptId);
      let loadedFromCloud = false;
      if (!savedAttempt || !savedAttempt.submitted) {
        savedAttempt = await fetchCloudExamAttempt(attemptId);
        loadedFromCloud = Boolean(savedAttempt);
      }

      if (!savedAttempt || !savedAttempt.submitted) {
        if (active) {
          setError(
            "No submitted examination attempt was found for this ID."
          );
          setLoading(false);
        }
        return;
      }

      try {
        const res = await fetch("/api/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ attempt: savedAttempt }),
        });
        if (!res.ok) {
          throw new Error("Evaluation failed");
        }
        const computed = (await res.json()) as ExamResultSummary;
        saveEvaluatedResult(computed, {
          skipCloudAndStreak: loadedFromCloud,
        });
        if (!loadedFromCloud) {
          syncExamResultToProgress(computed);
        }
        if (active) {
          setResult(computed);
          setLoading(false);
        }
      } catch {
        if (active) {
          setError("Unable to evaluate this examination attempt.");
          setLoading(false);
        }
      }
    }

    void loadOrEvaluate();
    return () => {
      active = false;
    };
  }, [attemptId]);

  if (loading) {
    return (
      <div className="py-12 text-center text-sm text-muted-foreground">
        Loading examination results...
      </div>
    );
  }

  if (error || !result) {
    return (
      <Card className="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            Examination Result Not Found
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>{error}</p>
          <Button asChild variant="outline">
            <Link href="/papers">
              <ArrowLeft className="h-4 w-4" />
              Go to Previous Year Papers
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <ResultSummary result={result} />
      <ResultAnalytics result={result} />
      <AnswerReview evaluations={result.evaluations} />
    </div>
  );
}
