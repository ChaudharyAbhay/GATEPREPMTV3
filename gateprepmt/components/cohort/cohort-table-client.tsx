"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/auth/auth-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export interface CohortRow {
  total_count: number;
  student_id: string | null;
  display_name: string;
  email: string | null;
  target_year: number;
  role: string;
  pyqs_attempted: number;
  pyqs_correct: number;
  pyq_accuracy_pct: number;
  papers_attempted: number;
  best_gate_score: number;
  current_streak: number;
  best_streak: number;
  flashcards_count: number;
  last_active_at: string;
  is_self: boolean;
}

type SortColumn =
  | "pyqs_attempted"
  | "papers_attempted"
  | "current_streak"
  | "best_gate_score"
  | "last_active_at"
  | "display_name";

function formatRelativeTime(iso: string): string {
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return "—";
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Date(ts).toLocaleDateString();
}

export function CohortTableClient() {
  const { profile } = useAuth();
  const configured = isSupabaseConfigured();

  const [rows, setRows] = useState<CohortRow[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortCol, setSortCol] = useState<SortColumn>("pyqs_attempted");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [loading, setLoading] = useState(configured);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const pageSize = 25;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!configured) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    let active = true;

    void (async () => {
      await Promise.resolve();
      if (!active) return;
      setLoading(true);
      setErrorMsg(null);

      const { data, error } = await supabase.rpc("get_cohort_progress_table", {
        page_num: page,
        page_size: pageSize,
        search_text: debouncedSearch,
        sort_col: sortCol,
        sort_dir: sortDir,
      });

      if (!active) return;

      if (error) {
        setErrorMsg(
          "Cohort RPC is not ready yet. Run the updated supabase/schema.sql in Supabase SQL Editor."
        );
        setRows([]);
        setTotalCount(0);
        setLoading(false);
        return;
      }

      const list = Array.isArray(data) ? data : [];
      const normalized: CohortRow[] = list.map((item) => {
        const r = item as Record<string, unknown>;
        return {
          total_count: Number(r.total_count ?? 0),
          student_id: typeof r.student_id === "string" ? r.student_id : null,
          display_name:
            typeof r.display_name === "string" && r.display_name.trim()
              ? r.display_name
              : "GATE Aspirant",
          email: typeof r.email === "string" ? r.email : null,
          target_year: Number(r.target_year ?? 2027),
          role: typeof r.role === "string" ? r.role : "student",
          pyqs_attempted: Number(r.pyqs_attempted ?? 0),
          pyqs_correct: Number(r.pyqs_correct ?? 0),
          pyq_accuracy_pct: Number(r.pyq_accuracy_pct ?? 0),
          papers_attempted: Number(r.papers_attempted ?? 0),
          best_gate_score: Number(r.best_gate_score ?? 0),
          current_streak: Number(r.current_streak ?? 0),
          best_streak: Number(r.best_streak ?? 0),
          flashcards_count: Number(r.flashcards_count ?? 0),
          last_active_at:
            typeof r.last_active_at === "string" ? r.last_active_at : "",
          is_self: Boolean(r.is_self),
        };
      });

      setRows(normalized);
      setTotalCount(normalized[0]?.total_count ?? 0);
      setLoading(false);
    })();

    return () => {
      active = false;
    };
  }, [configured, debouncedSearch, page, sortCol, sortDir]);

  const handleSort = (col: SortColumn) => {
    if (sortCol === col) {
      setSortDir((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setSortCol(col);
      setSortDir(col === "display_name" ? "asc" : "desc");
    }
    setPage(1);
  };

  const renderSortIcon = (col: SortColumn) => {
    if (sortCol !== col) return <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />;
    return sortDir === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-primary" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-primary" />
    );
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <div className="space-y-6">
      <Card className="border-border/85 bg-card/90 shadow-xs">
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="info" className="gap-1">
                <Users className="h-3 w-3" />
                Live Cohort Board
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px]">
                {totalCount} Students
              </Badge>
            </div>
            <CardTitle className="text-2xl">
              Student Progress Directory
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Compare PYQs attempted, papers &amp; mocks completed, best GATE scores, and active streaks across GATE MT aspirants.
            </CardDescription>
          </div>

          {profile?.role === "admin" && (
            <Button asChild size="sm" className="shrink-0 gap-1.5">
              <Link href="/admin">
                <ShieldCheck className="h-4 w-4" />
                Open Admin Console
              </Link>
            </Button>
          )}
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-sm flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search student name or GATE year (e.g. 2027)..."
                className="pl-9"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Private emails are hidden for peer privacy. Study Expeditions remain local-only.
            </p>
          </div>

          {!configured ? (
            <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Supabase is not configured in this environment.
            </div>
          ) : errorMsg ? (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-700 dark:text-amber-300 sm:text-sm">
              {errorMsg}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/45 text-xs font-semibold text-muted-foreground">
                    <th className="px-3 py-3 w-12">#</th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort("display_name")}
                        className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      >
                        Student
                        {renderSortIcon("display_name")}
                      </button>
                    </th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort("pyqs_attempted")}
                        className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      >
                        PYQs Attempted
                        {renderSortIcon("pyqs_attempted")}
                      </button>
                    </th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort("papers_attempted")}
                        className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      >
                        Papers / Mocks
                        {renderSortIcon("papers_attempted")}
                      </button>
                    </th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort("best_gate_score")}
                        className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      >
                        Best Score
                        {renderSortIcon("best_gate_score")}
                      </button>
                    </th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort("current_streak")}
                        className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      >
                        Streak
                        {renderSortIcon("current_streak")}
                      </button>
                    </th>
                    <th className="px-3 py-3">Flashcards</th>
                    <th className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort("last_active_at")}
                        className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      >
                        Last Active
                        {renderSortIcon("last_active_at")}
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {loading ? (
                    Array.from({ length: 6 }).map((_, idx) => (
                      <tr key={idx}>
                        <td colSpan={8} className="px-3 py-3">
                          <div className="h-6 w-full animate-pulse rounded bg-muted/40" />
                        </td>
                      </tr>
                    ))
                  ) : rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-4 py-8 text-center text-sm text-muted-foreground"
                      >
                        No matching students found.
                      </td>
                    </tr>
                  ) : (
                    rows.map((row, idx) => {
                      const rankNo = (page - 1) * pageSize + idx + 1;
                      return (
                        <tr
                          key={`${rankNo}-${row.display_name}-${row.target_year}`}
                          className={`transition-colors hover:bg-muted/30 ${
                            row.is_self ? "bg-primary/8" : ""
                          }`}
                        >
                          <td className="px-3 py-3 font-mono text-xs text-muted-foreground">
                            {rankNo}
                          </td>
                          <td className="px-3 py-3">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-foreground">
                                {row.display_name}
                              </span>
                              {row.is_self && (
                                <Badge variant="info" className="h-4 px-1.5 text-[10px]">
                                  You
                                </Badge>
                              )}
                              {row.role === "admin" && (
                                <Badge variant="outline" className="h-4 px-1.5 text-[10px] border-primary/40 text-primary">
                                  Admin
                                </Badge>
                              )}
                            </div>
                            <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                              GATE {row.target_year}
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <div className="font-mono font-semibold text-foreground">
                              {row.pyqs_attempted}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              {row.pyqs_correct} correct ({row.pyq_accuracy_pct}%)
                            </div>
                          </td>
                          <td className="px-3 py-3 font-mono font-medium text-foreground">
                            {row.papers_attempted}
                          </td>
                          <td className="px-3 py-3 font-mono">
                            {row.best_gate_score > 0 ? (
                              <span className="font-semibold text-foreground">
                                {row.best_gate_score}
                                <span className="text-xs font-normal text-muted-foreground">
                                  /1000
                                </span>
                              </span>
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </td>
                          <td className="px-3 py-3">
                            <div className="inline-flex items-center gap-1 rounded-md bg-amber-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                              <span aria-hidden="true">🔥</span>
                              <span>{row.current_streak}d</span>
                            </div>
                            <div className="mt-0.5 text-[11px] text-muted-foreground">
                              Best {row.best_streak}d
                            </div>
                          </td>
                          <td className="px-3 py-3 font-mono text-xs text-foreground">
                            {row.flashcards_count}
                          </td>
                          <td className="px-3 py-3 text-xs text-muted-foreground">
                            {formatRelativeTime(row.last_active_at)}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalCount > pageSize && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <p className="text-xs text-muted-foreground">
                Showing {(page - 1) * pageSize + 1}–
                {Math.min(page * pageSize, totalCount)} of {totalCount} students
              </p>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </Button>
                <span className="font-mono text-xs text-muted-foreground">
                  {page} / {totalPages}
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
