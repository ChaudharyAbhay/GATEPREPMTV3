"use client";

import React from "react";
import { Search, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface QuestionFilterState {
  search: string;
  year: string;
  topic: string;
  marks: string;
  type: string;
  progress:
    | "all"
    | "unattempted"
    | "attempted"
    | "correct"
    | "incorrect"
    | "bookmarked";
  sort: "year_desc" | "year_asc" | "marks_asc" | "marks_desc";
}

interface QuestionFiltersProps {
  filters: QuestionFilterState;
  years: number[];
  topics: string[];
  onChange: (next: QuestionFilterState) => void;
  onClear: () => void;
}

export function QuestionFilters({
  filters,
  years,
  topics,
  onChange,
  onClear,
}: QuestionFiltersProps) {
  const hasActive =
    filters.search !== "" ||
    filters.year !== "all" ||
    filters.topic !== "all" ||
    filters.marks !== "all" ||
    filters.type !== "all" ||
    filters.progress !== "all" ||
    filters.sort !== "year_desc";

  return (
    <div className="space-y-3 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search by keyword, topic, or question ID (e.g., MT-2022-Q15)..."
            className="pl-9"
            aria-label="Search questions"
          />
        </div>

        <Select
          value={filters.sort}
          onValueChange={(val) =>
            onChange({
              ...filters,
              sort: val as QuestionFilterState["sort"],
            })
          }
        >
          <SelectTrigger className="sm:w-48" aria-label="Sort questions">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="year_desc">Newest First</SelectItem>
            <SelectItem value="year_asc">Oldest First</SelectItem>
            <SelectItem value="marks_asc">Marks: Low to High</SelectItem>
            <SelectItem value="marks_desc">Marks: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        <Select
          value={filters.year}
          onValueChange={(val) => onChange({ ...filters, year: val })}
        >
          <SelectTrigger aria-label="Filter by examination year">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            {years.map((yr) => (
              <SelectItem key={yr} value={String(yr)}>
                GATE {yr}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.topic}
          onValueChange={(val) => onChange({ ...filters, topic: val })}
        >
          <SelectTrigger aria-label="Filter by topic">
            <SelectValue placeholder="Topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Topics ({topics.length})</SelectItem>
            {topics.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.type}
          onValueChange={(val) => onChange({ ...filters, type: val })}
        >
          <SelectTrigger aria-label="Filter by question type">
            <SelectValue placeholder="Question Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="MCQ">MCQ</SelectItem>
            <SelectItem value="MSQ">MSQ</SelectItem>
            <SelectItem value="NAT">NAT</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.marks}
          onValueChange={(val) => onChange({ ...filters, marks: val })}
        >
          <SelectTrigger aria-label="Filter by marks">
            <SelectValue placeholder="Marks" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Marks</SelectItem>
            <SelectItem value="1">1 Mark</SelectItem>
            <SelectItem value="2">2 Marks</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.progress}
          onValueChange={(val) =>
            onChange({
              ...filters,
              progress: val as QuestionFilterState["progress"],
            })
          }
        >
          <SelectTrigger aria-label="Filter by progress status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="unattempted">Not Attempted</SelectItem>
            <SelectItem value="attempted">Attempted / Done</SelectItem>
            <SelectItem value="correct">Solved Correctly</SelectItem>
            <SelectItem value="incorrect">Incorrect</SelectItem>
            <SelectItem value="bookmarked">Bookmarked</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {hasActive && (
        <div className="flex justify-end pt-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
