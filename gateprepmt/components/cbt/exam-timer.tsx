"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertTriangle, Clock } from "lucide-react";
import { cn, formatDuration } from "@/lib/utils";

interface ExamTimerProps {
  endAt: number;
  submitted: boolean;
  onTimeout: () => void;
}

export function ExamTimer({ endAt, submitted, onTimeout }: ExamTimerProps) {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
  );
  const timeoutTriggeredRef = useRef(false);

  useEffect(() => {
    timeoutTriggeredRef.current = false;

    const tick = () => {
      const secs = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setRemainingSeconds(secs);
      if (secs <= 0 && !submitted && !timeoutTriggeredRef.current) {
        timeoutTriggeredRef.current = true;
        onTimeout();
      }
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [endAt, submitted, onTimeout]);

  const isCritical = remainingSeconds <= 60;
  const isWarning = remainingSeconds > 60 && remainingSeconds <= 300;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums transition-colors",
        isCritical
          ? "border-red-500 bg-red-600 text-white animate-pulse"
          : isWarning
            ? "border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200"
            : "border-border bg-muted text-foreground"
      )}
      role="timer"
      aria-live="polite"
      aria-label={`Time remaining: ${formatDuration(remainingSeconds)}`}
    >
      {isCritical || isWarning ? (
        <AlertTriangle className="h-4 w-4 shrink-0" />
      ) : (
        <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
      )}
      <span>{formatDuration(remainingSeconds)}</span>
      {isCritical && (
        <span className="hidden sm:inline text-xs font-sans font-medium">
          (&lt; 1m left)
        </span>
      )}
      {isWarning && (
        <span className="hidden sm:inline text-xs font-sans font-medium">
          (&lt; 5m left)
        </span>
      )}
    </div>
  );
}
