"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  History,
  LayoutGrid,
  Play,
  Table as TableIcon,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PaperCard } from "@/components/papers/paper-card";
import { PdfViewerButton } from "@/components/papers/pdf-viewer-button";
import {
  deleteSubmittedResult,
  useActiveAttemptYears,
  useSubmittedResults,
} from "@/lib/exam-storage";
import { formatMarks } from "@/lib/utils";
import type { PaperMetadata } from "@/types/exam";

interface PaperGridProps {
  papers: PaperMetadata[];
}

export function PaperGrid({ papers }: PaperGridProps) {
  const [view, setView] = useState<"grid" | "table">("grid");
  const [filter, setFilter] = useState<"all" | "cbt" | "pdf">("all");
  const activeYears = useActiveAttemptYears();
  const allSubmittedResults = useSubmittedResults();
  const submittedResults = useMemo(
    () => allSubmittedResults.filter((r) => !r.paper.id.startsWith("MOCK-")),
    [allSubmittedResults]
  );

  const filtered = useMemo(() => {
    const sorted = [...papers].sort((a, b) => b.year - a.year);
    if (filter === "cbt") {
      return sorted.filter(
        (p) =>
          p.availabilityStatus === "available" ||
          p.availabilityStatus === "sample"
      );
    }
    if (filter === "pdf") {
      return sorted.filter((p) => p.pdfUrl !== null);
    }
    return sorted;
  }, [papers, filter]);

  return (
    <div className="space-y-6">
      {submittedResults.length > 0 && (
        <Card className="shadow-xs">
          <CardHeader className="pb-3 border-b border-border">
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="h-4 w-4 text-primary" />
              Recent CBT Attempts
              <Badge variant="secondary" className="font-mono">
                {submittedResults.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {submittedResults.slice(0, 6).map((res) => (
                <div
                  key={res.attemptId}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground">
                        GATE MT {res.paper.year}
                      </span>
                      <Badge variant="outline" className="font-mono text-[10px]">
                        {formatMarks(res.marksObtained)} / {res.maxMarks}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {res.attemptedQuestions}/{res.totalQuestions} attempted ·{" "}
                      {res.accuracyPercentage}% accuracy
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <Button asChild size="sm" variant="outline" className="h-7 px-2 text-xs">
                      <Link href={`/results/${res.attemptId}`}>
                        Review
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={() => {
                        deleteSubmittedResult(res.attemptId);
                        toast("Attempt removed from history");
                      }}
                      aria-label="Delete attempt history"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Select
            value={filter}
            onValueChange={(v) => setFilter(v as "all" | "cbt" | "pdf")}
          >
            <SelectTrigger className="w-48" aria-label="Filter papers">
              <SelectValue placeholder="Filter papers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years (2007–2025)</SelectItem>
              <SelectItem value="cbt">CBT Practice Ready</SelectItem>
              <SelectItem value="pdf">Original PDF Available</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-xs text-muted-foreground">
            Showing {filtered.length} of {papers.length} papers
          </span>
        </div>

        <Tabs value={view} onValueChange={(v) => setView(v as "grid" | "table")}>
          <TabsList>
            <TabsTrigger value="grid" className="gap-1.5">
              <LayoutGrid className="h-3.5 w-3.5" />
              Cards
            </TabsTrigger>
            <TabsTrigger value="table" className="gap-1.5">
              <TableIcon className="h-3.5 w-3.5" />
              Table
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((paper) => (
            <PaperCard
              key={paper.id}
              paper={paper}
              hasActiveAttempt={activeYears.has(paper.year)}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Year</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Questions</th>
                <th className="px-4 py-3">Marks</th>
                <th className="px-4 py-3">Keys</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((paper) => {
                const isCbt =
                  paper.availabilityStatus === "available" ||
                  paper.availabilityStatus === "sample";
                const isActive = activeYears.has(paper.year);
                return (
                  <tr key={paper.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3 font-mono font-semibold">
                      <Link
                        href={`/papers/${paper.year}`}
                        className="hover:text-primary hover:underline"
                      >
                        {paper.year}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {paper.subject}
                    </td>
                    <td className="px-4 py-3 font-mono">
                      {paper.totalQuestions ?? "Not imported"}
                    </td>
                    <td className="px-4 py-3 font-mono">
                      {paper.totalMarks ?? "Not imported"}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {isCbt
                        ? paper.verifiedKeysCount && paper.verifiedKeysCount > 0
                          ? `${paper.verifiedKeysCount}/${paper.totalQuestions ?? 0}`
                          : "Pending"
                        : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1">
                        {isActive && <Badge variant="info">In Progress</Badge>}
                        {paper.availabilityStatus === "available" ? (
                          <Badge variant="success">CBT Ready</Badge>
                        ) : paper.availabilityStatus === "sample" ? (
                          <Badge variant="warning">Sample Fixture</Badge>
                        ) : (
                          <Badge variant="secondary">CBT Pending</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {paper.pdfUrl && (
                          <PdfViewerButton
                            pdfUrl={paper.pdfUrl}
                            year={paper.year}
                          />
                        )}
                        {isCbt ? (
                          <Button
                            asChild
                            size="sm"
                            variant={isActive ? "success" : "default"}
                          >
                            <Link
                              href={
                                isActive
                                  ? `/papers/${paper.year}/test`
                                  : `/papers/${paper.year}/instructions`
                              }
                            >
                              <Play className="h-3.5 w-3.5" />
                              {isActive ? "Resume" : "Start Test"}
                            </Link>
                          </Button>
                        ) : (
                          <Button size="sm" variant="secondary" disabled>
                            Unavailable
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
