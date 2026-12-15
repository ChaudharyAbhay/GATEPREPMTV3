"use client";

import React from "react";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface ExamControlsProps {
  canGoPrevious: boolean;
  isLastQuestion: boolean;
  disabled?: boolean;
  onPrevious: () => void;
  onSaveAndNext: () => void;
  onMarkForReviewAndNext: () => void;
  onClearResponse: () => void;
  onOpenSubmit: () => void;
}

export function ExamControls({
  canGoPrevious,
  isLastQuestion,
  disabled = false,
  onPrevious,
  onSaveAndNext,
  onMarkForReviewAndNext,
  onClearResponse,
  onOpenSubmit,
}: ExamControlsProps) {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-3 py-2.5 sm:gap-2.5 sm:px-6 sm:py-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!canGoPrevious || disabled}
          onClick={onPrevious}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={onClearResponse}
        >
          <Eraser className="h-4 w-4" />
          Clear Response
        </Button>

        <Button
          type="button"
          variant="warning"
          size="sm"
          disabled={disabled}
          onClick={onMarkForReviewAndNext}
        >
          <Bookmark className="h-4 w-4" />
          {isLastQuestion ? "Mark for Review" : "Mark for Review & Next"}
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="success"
          size="sm"
          disabled={disabled}
          onClick={onSaveAndNext}
        >
          {isLastQuestion ? "Save Response" : "Save & Next"}
          {!isLastQuestion && <ChevronRight className="h-4 w-4" />}
        </Button>

        <Button
          type="button"
          size="sm"
          disabled={disabled}
          onClick={onOpenSubmit}
        >
          <Send className="h-4 w-4" />
          Submit Examination
        </Button>
      </div>
    </div>
  );
}
