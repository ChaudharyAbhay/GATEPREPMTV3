"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Calculator,
  FileText,
  Keyboard,
  LayoutGrid,
  Maximize2,
  Minimize2,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ExamTimer } from "@/components/cbt/exam-timer";

export type ExamFontSize = "sm" | "base" | "lg";

interface ExamHeaderProps {
  year: number;
  paperId?: string;
  paperTitle?: string;
  currentQuestionNumber: number;
  totalQuestions: number;
  endAt: number;
  submitted: boolean;
  isSampleFixture?: boolean;
  fontSize: ExamFontSize;
  onChangeFontSize: (next: ExamFontSize) => void;
  onOpenCalculator: () => void;
  onOpenQuestionPaper: () => void;
  onTimeout: () => void;
  onToggleMobilePalette: () => void;
}

export function ExamHeader({
  year,
  paperId,
  paperTitle,
  currentQuestionNumber,
  totalQuestions,
  endAt,
  submitted,
  isSampleFixture,
  fontSize,
  onChangeFontSize,
  onOpenCalculator,
  onOpenQuestionPaper,
  onTimeout,
  onToggleMobilePalette,
}: ExamHeaderProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card shadow-xs">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-2 px-3 sm:px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <Image
              src="/logo-mark.png"
              alt="GATE MT Logo"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 rounded-md object-cover shadow-xs ring-1 ring-border/50"
            />
            <span className="truncate text-sm font-semibold text-foreground sm:text-base">
              {paperId?.startsWith("MOCK-") && paperTitle
                ? paperTitle
                : "GATE MT Examination"}
            </span>
            <Badge variant="outline" className="font-mono shrink-0">
              {paperId?.startsWith("MOCK-") ? paperId : year}
            </Badge>
            {isSampleFixture && (
              <Badge variant="warning" className="hidden md:inline-flex gap-1">
                <ShieldAlert className="h-3 w-3" />
                Sample Fixture
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden md:flex items-center rounded-md border border-border bg-muted/40 p-0.5 text-xs">
            {(
              [
                ["sm", "A-"],
                ["base", "A"],
                ["lg", "A+"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => onChangeFontSize(key)}
                className={`rounded px-2 py-1 font-medium transition-colors cursor-pointer ${
                  fontSize === key
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                aria-label={`Set question text size ${label}`}
              >
                {label}
              </button>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpenQuestionPaper}
            title="View full question paper overview"
            aria-label="Question Paper overview"
            className="hidden sm:inline-flex"
          >
            <FileText className="h-4 w-4" />
            <span className="hidden xl:inline">Question Paper</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpenCalculator}
            title="Open Scientific Calculator"
            aria-label="Open Scientific Calculator"
          >
            <Calculator className="h-4 w-4" />
            <span className="hidden xl:inline">Calculator</span>
          </Button>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="hidden lg:inline-flex"
                aria-label="Keyboard shortcuts"
              >
                <Keyboard className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="max-w-xs p-2.5 text-xs">
              <p className="font-semibold mb-1">Keyboard Shortcuts</p>
              <p>Next / Save &amp; Next: N or →</p>
              <p>Previous: P or ←</p>
              <p>Mark for Review &amp; Next: M</p>
            </TooltipContent>
          </Tooltip>

          <div className="hidden sm:flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground">
            <span>Q</span>
            <span className="font-mono font-semibold text-foreground">
              {currentQuestionNumber}/{totalQuestions}
            </span>
          </div>

          <ExamTimer endAt={endAt} submitted={submitted} onTimeout={onTimeout} />

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            className="hidden sm:inline-flex"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onToggleMobilePalette}
            className="lg:hidden"
            aria-label="Open question palette"
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden xs:inline">Palette</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
