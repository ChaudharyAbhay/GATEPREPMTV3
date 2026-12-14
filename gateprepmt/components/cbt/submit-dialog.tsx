"use client";

import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface SubmitSummaryCounts {
  total: number;
  answered: number;
  unanswered: number;
  markedForReview: number;
  notVisited: number;
}

interface SubmitDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  counts: SubmitSummaryCounts;
  submitting: boolean;
  onConfirmSubmit: () => void;
}

export function SubmitDialog({
  open,
  onOpenChange,
  counts,
  submitting,
  onConfirmSubmit,
}: SubmitDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Submit GATE MT Examination?</AlertDialogTitle>
          <AlertDialogDescription>
            Once submitted, your answers are locked and cannot be modified. Review your question status summary below before confirming.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-border bg-muted/40 p-3.5 text-sm">
          <div className="flex items-center justify-between col-span-2 border-b border-border pb-2">
            <span className="text-muted-foreground">Total Questions</span>
            <span className="font-mono font-semibold">{counts.total}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-emerald-700 dark:text-emerald-400">Answered</span>
            <span className="font-mono font-semibold">{counts.answered}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-red-600 dark:text-red-400">Unanswered</span>
            <span className="font-mono font-semibold">{counts.unanswered}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-violet-700 dark:text-violet-400">Marked for Review</span>
            <span className="font-mono font-semibold">{counts.markedForReview}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Not Visited</span>
            <span className="font-mono font-semibold">{counts.notVisited}</span>
          </div>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={submitting}>
            Return to Exam
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              onConfirmSubmit();
            }}
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Confirm Submission"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
