"use client";

import React, { useState } from "react";
import { Download, Eye, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface PdfViewerButtonProps {
  pdfUrl: string;
  year: number;
  variant?: "outline" | "ghost" | "secondary";
  size?: "sm" | "default";
}

export function PdfViewerButton({
  pdfUrl,
  year,
  variant = "outline",
  size = "sm",
}: PdfViewerButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="inline-flex items-center gap-1.5">
        <Button
          type="button"
          variant={variant}
          size={size}
          onClick={() => setOpen(true)}
          title={`Preview GATE MT ${year} PDF`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">View PDF</span>
        </Button>
        <Button asChild variant={variant} size={size}>
          <a
            href={pdfUrl}
            download={`GATE-MT-${year}.pdf`}
            title={`Download GATE MT ${year} PDF`}
          >
            <Download className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only">PDF</span>
          </a>
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-5xl h-[85vh] flex flex-col">
          <DialogHeader className="flex flex-row items-center justify-between pr-8">
            <div>
              <DialogTitle>GATE MT {year} — Original Question Paper PDF</DialogTitle>
              <DialogDescription>
                Official archived PDF document for Metallurgical Engineering ({year}).
              </DialogDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Tab
                </a>
              </Button>
              <Button asChild size="sm">
                <a href={pdfUrl} download={`GATE-MT-${year}.pdf`}>
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </Button>
            </div>
          </DialogHeader>

          <div className="flex-1 overflow-hidden rounded-md border border-border bg-muted">
            <iframe
              src={pdfUrl}
              title={`GATE MT ${year} PDF`}
              className="h-full w-full"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
