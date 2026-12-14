"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface QuestionStatusLegendProps {
  compact?: boolean;
  className?: string;
}

export function QuestionStatusLegend({
  compact = false,
  className,
}: QuestionStatusLegendProps) {
  const items = [
    {
      label: "Not Visited",
      boxClass: "bg-slate-200 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
      dot: false,
    },
    {
      label: "Not Answered",
      boxClass: "bg-red-600 text-white border-red-700",
      dot: false,
    },
    {
      label: "Answered",
      boxClass: "bg-emerald-600 text-white border-emerald-700",
      dot: false,
    },
    {
      label: "Marked for Review",
      boxClass: "bg-violet-600 text-white border-violet-700",
      dot: false,
    },
    {
      label: "Answered & Marked for Review",
      boxClass: "bg-violet-600 text-white border-violet-700",
      dot: true,
    },
  ];

  return (
    <div
      className={cn(
        "grid gap-2",
        compact ? "grid-cols-2 text-xs" : "grid-cols-1 sm:grid-cols-2 text-xs",
        className
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <span
            className={cn(
              "relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border text-[11px] font-semibold",
              item.boxClass
            )}
            aria-hidden="true"
          >
            1
            {item.dot && (
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-white bg-emerald-400" />
            )}
          </span>
          <span className="text-muted-foreground leading-tight">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
