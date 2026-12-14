"use client";

import React, { useEffect, useState } from "react";
import { Maximize2, Minimize2, LayoutGrid, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExamTimer } from "@/components/cbt/exam-timer";

interface ExamHeaderProps {
  year: number;
  currentQuestionNumber: number;
  totalQuestions: number;
  endAt: number;
  submitted: boolean;
  isSampleFixture?: boolean;
  onTimeout: () => void;
  onToggleMobilePalette: () => void;
}

export function ExamHeader({
  year,
  currentQuestionNumber,
  totalQuestions,
  endAt,
  submitted,
  isSampleFixture,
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
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-3 px-3 sm:px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-sm font-semibold text-foreground sm:text-base">
                GATE MT Examination
              </span>
              <Badge variant="outline" className="font-mono shrink-0">
                {year}
              </Badge>
              {isSampleFixture && (
                <Badge variant="warning" className="hidden md:inline-flex gap-1">
                  <ShieldAlert className="h-3 w-3" />
                  Sample Fixture
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground">
            <span>Question</span>
            <span className="font-mono font-semibold text-foreground">
              {currentQuestionNumber} / {totalQuestions}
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
