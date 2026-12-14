"use client";

import React, { useState } from "react";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { QuestionImage as QuestionImageType } from "@/types/exam";
import { cn } from "@/lib/utils";

interface QuestionImageProps {
  image: QuestionImageType;
  className?: string;
}

export function QuestionImage({ image, className }: QuestionImageProps) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  return (
    <>
      <figure
        className={cn(
          "group relative inline-block max-w-full overflow-hidden rounded-md border border-border bg-white p-2 dark:bg-slate-950",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          onClick={() => {
            setZoom(1);
            setOpen(true);
          }}
          className="max-h-72 w-auto max-w-full cursor-zoom-in object-contain mx-auto"
          loading="lazy"
        />
        <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="truncate">{image.caption ?? image.alt}</span>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium text-primary hover:bg-accent cursor-pointer shrink-0"
          >
            <ZoomIn className="h-3.5 w-3.5" />
            Zoom
          </button>
        </div>
      </figure>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-base">{image.alt}</DialogTitle>
          </DialogHeader>
          <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
            <span className="text-xs text-muted-foreground">
              Zoom: {Math.round(zoom * 100)}%
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                aria-label="Zoom out"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
                aria-label="Zoom in"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="max-h-[70vh] overflow-auto rounded-md border border-border bg-white p-4 dark:bg-slate-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt}
              style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}
              className="max-w-none transition-transform duration-150"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
