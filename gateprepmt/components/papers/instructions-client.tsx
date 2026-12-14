"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { clearActiveAttempt, loadActiveAttempt } from "@/lib/exam-storage";
import { useIsClient } from "@/lib/use-is-client";
import type { PaperMetadata } from "@/types/exam";

interface InstructionsClientProps {
  paper: PaperMetadata;
}

export function InstructionsClient({ paper }: InstructionsClientProps) {
  const router = useRouter();
  const isClient = useIsClient();
  const [agreed, setAgreed] = useState(false);

  const existingAttempt = isClient ? loadActiveAttempt(paper.year) : null;

  const handleStartFresh = () => {
    clearActiveAttempt(paper.year);
    router.push(`/papers/${paper.year}/test`);
  };

  const handleResume = () => {
    router.push(`/papers/${paper.year}/test`);
  };

  return (
    <div className="space-y-4 border-t border-border pt-5">
      {existingAttempt && (
        <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-4 text-sm dark:border-blue-900 dark:bg-blue-950/40">
          <p className="font-medium text-foreground">
            An unsubmitted attempt is saved in your browser for GATE MT {paper.year}.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            You can resume where you left off with your saved responses and remaining time, or discard it to begin a fresh attempt.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button type="button" size="sm" onClick={handleResume}>
              <Play className="h-3.5 w-3.5" />
              Resume Active Attempt
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" size="sm" variant="outline">
                  <RotateCcw className="h-3.5 w-3.5" />
                  Discard &amp; Start Fresh
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Start a fresh attempt?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will clear your saved in-progress responses and timer for GATE MT {paper.year} and begin a brand new {paper.durationMinutes}-minute examination.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleStartFresh}>
                    Start Fresh Attempt
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      )}

      <div className="flex items-start gap-2.5 rounded-md border border-border bg-muted/40 p-3.5">
        <Checkbox
          id="agree-instructions"
          checked={agreed}
          onCheckedChange={(val) => setAgreed(Boolean(val))}
          className="mt-0.5"
        />
        <Label
          htmlFor="agree-instructions"
          className="text-sm font-normal leading-relaxed cursor-pointer"
        >
          I have read and understood the examination instructions, marking scheme, and palette symbols. I am ready to begin the timed GATE MT {paper.year} CBT examination.
        </Label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline">
          <Link href={`/papers/${paper.year}`}>
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </Button>

        <Button
          type="button"
          disabled={!agreed}
          onClick={existingAttempt ? handleResume : handleStartFresh}
        >
          <Play className="h-4 w-4" />
          {existingAttempt ? "Continue to Examination" : "Start Examination"}
        </Button>
      </div>
    </div>
  );
}
