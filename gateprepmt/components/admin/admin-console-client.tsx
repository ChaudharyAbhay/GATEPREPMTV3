"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Lock,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/components/auth/auth-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getSubjectStyle } from "@/lib/subject-theme";
import type { CohortRow } from "@/components/cohort/cohort-table-client";

export interface AdminQuestionMeta {
  id: string;
  year: number;
  number: number;
  subject: string;
  topic: string;
}

interface AdminConsoleClientProps {
  questionMeta: AdminQuestionMeta[];
}

interface CohortDiagnostics {
  summary: {
    totalUsers: number;
    adminCount: number;
    active7d: number;
    activeStreaks: number;
    totalPapersAttempted: number;
    totalPyqAttempts: number;
    totalPyqCorrect: number;
  };
  mostMissed: Array<{
    questionId: string;
    attempts: number;
    incorrectCount: number;
  }>;
  mostBookmarked: Array<{
    questionId: string;
    bookmarkCount: number;
  }>;
}

interface StudentDetailPayload {
  id: string;
  fullName: string;
  email: string | null;
  targetYear: number;
  role: string;
  streak: Record<string, unknown>;
  attemptHistory: Array<Record<string, unknown>>;
  bookmarksCount: number;
  flashcardsCount: number;
  updatedAt: string;
  questionProgress: Array<{ q: string; o: number }>;
}

type SortCol =
  | "pyqs_attempted"
  | "papers_attempted"
  | "current_streak"
  | "best_gate_score"
  | "last_active_at"
  | "display_name";

function escapeCsvCell(val: string | number | null | undefined): string {
  const s = String(val ?? "");
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function AdminConsoleClient({ questionMeta }: AdminConsoleClientProps) {
  const { user, profile, loading: authLoading, refreshProfile } = useAuth();
  const isAdmin = profile?.role === "admin";

  const qMap = useMemo(() => {
    const map = new Map<string, AdminQuestionMeta>();
    for (const q of questionMeta) {
      map.set(q.id, q);
    }
    return map;
  }, [questionMeta]);

  const subjectTotals = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of questionMeta) {
      counts.set(q.subject, (counts.get(q.subject) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [questionMeta]);

  const [rows, setRows] = useState<CohortRow[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortCol, setSortCol] = useState<SortCol>("pyqs_attempted");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [tableLoading, setTableLoading] = useState(false);

  const [diagnostics, setDiagnostics] = useState<CohortDiagnostics | null>(null);
  const [diagLoading, setDiagLoading] = useState(false);
  const [rpcError, setRpcError] = useState<string | null>(null);

  const [roleUpdatingId, setRoleUpdatingId] = useState<string | null>(null);
  const [inspectOpen, setInspectOpen] = useState(false);
  const [inspectLoading, setInspectLoading] = useState(false);
  const [studentDetail, setStudentDetail] =
    useState<StudentDetailPayload | null>(null);

  const pageSize = 25;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const loadTable = useCallback(async () => {
    if (!isAdmin) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setTableLoading(true);
    setRpcError(null);

    const { data, error } = await supabase.rpc("get_cohort_progress_table", {
      page_num: page,
      page_size: pageSize,
      search_text: debouncedSearch,
      sort_col: sortCol,
      sort_dir: sortDir,
    });

    if (error) {
      setRpcError(error.message);
      setRows([]);
      setTableLoading(false);
      return;
    }

    const list = Array.isArray(data) ? data : [];
    const normalized: CohortRow[] = list.map((item) => {
      const r = item as Record<string, unknown>;
      return {
        total_count: Number(r.total_count ?? 0),
        student_id: typeof r.student_id === "string" ? r.student_id : null,
        display_name:
          typeof r.display_name === "string" ? r.display_name : "GATE Aspirant",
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
    setTableLoading(false);
  }, [debouncedSearch, isAdmin, page, sortCol, sortDir]);

  const loadDiagnostics = useCallback(async () => {
    if (!isAdmin) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setDiagLoading(true);
    const { data, error } = await supabase.rpc("admin_get_cohort_diagnostics");
    if (!error && data && typeof data === "object") {
      setDiagnostics(data as CohortDiagnostics);
    }
    setDiagLoading(false);
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    void (async () => {
      await Promise.resolve();
      if (!active) return;
      await loadTable();
    })();
    return () => {
      active = false;
    };
  }, [isAdmin, loadTable]);

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    void (async () => {
      await Promise.resolve();
      if (!active) return;
      await loadDiagnostics();
    })();
    return () => {
      active = false;
    };
  }, [isAdmin, loadDiagnostics]);

  const handleSort = (col: SortCol) => {
    if (sortCol === col) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortCol(col);
      setSortDir(col === "display_name" ? "asc" : "desc");
    }
    setPage(1);
  };

  const renderSortIcon = (col: SortCol) => {
    if (sortCol !== col) return <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />;
    return sortDir === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-primary" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-primary" />
    );
  };

  const handleInspectStudent = async (studentId: string | null) => {
    if (!studentId) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setInspectOpen(true);
    setInspectLoading(true);
    setStudentDetail(null);

    const { data, error } = await supabase.rpc("admin_get_student_detail", {
      target_id: studentId,
    });

    if (error || !data) {
      toast.error(error?.message ?? "Failed to load student details.");
      setInspectOpen(false);
      setInspectLoading(false);
      return;
    }

    setStudentDetail(data as StudentDetailPayload);
    setInspectLoading(false);
  };

  const handleToggleRole = async (row: CohortRow) => {
    if (!row.student_id) return;
    const nextRole = row.role === "admin" ? "student" : "admin";
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setRoleUpdatingId(row.student_id);
    const { error } = await supabase.rpc("admin_set_user_role", {
      target_id: row.student_id,
      new_role: nextRole,
    });

    if (error) {
      toast.error(error.message);
      setRoleUpdatingId(null);
      return;
    }

    toast.success(`${row.display_name} is now ${nextRole}.`);
    setRoleUpdatingId(null);
    await loadTable();
    await loadDiagnostics();
    if (row.is_self) {
      await refreshProfile();
    }
  };

  const handleExportCsv = () => {
    if (rows.length === 0) return;
    const header = [
      "Name",
      "Email",
      "Role",
      "Target Year",
      "PYQs Attempted",
      "PYQs Correct",
      "Accuracy %",
      "Papers Attempted",
      "Best GATE Score",
      "Current Streak",
      "Best Streak",
      "Flashcards Mastered",
      "Last Active",
    ];
    const lines = [
      header.map(escapeCsvCell).join(","),
      ...rows.map((r) =>
        [
          r.display_name,
          r.email ?? "",
          r.role,
          r.target_year,
          r.pyqs_attempted,
          r.pyqs_correct,
          r.pyq_accuracy_pct,
          r.papers_attempted,
          r.best_gate_score,
          r.current_streak,
          r.best_streak,
          r.flashcards_count,
          r.last_active_at,
        ]
          .map(escapeCsvCell)
          .join(",")
      ),
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gateprepmt-cohort-page-${page}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const detailSubjectBreakdown = useMemo(() => {
    if (!studentDetail) return [];
    const attemptedBySub = new Map<string, { attempted: number; correct: number }>();
    for (const item of studentDetail.questionProgress ?? []) {
      const meta = qMap.get(item.q);
      if (!meta) continue;
      const cur = attemptedBySub.get(meta.subject) ?? {
        attempted: 0,
        correct: 0,
      };
      cur.attempted += 1;
      if (item.o === 1 || item.o === 3) {
        cur.correct += 1;
      }
      attemptedBySub.set(meta.subject, cur);
    }
    return subjectTotals.map(([subject, total]) => {
      const stats = attemptedBySub.get(subject) ?? {
        attempted: 0,
        correct: 0,
      };
      return {
        subject,
        total,
        attempted: stats.attempted,
        correct: stats.correct,
        pct: total > 0 ? Math.round((stats.attempted / total) * 100) : 0,
      };
    });
  }, [qMap, studentDetail, subjectTotals]);

  if (authLoading) {
    return (
      <Card>
        <CardContent className="p-8 text-sm text-muted-foreground">
          Checking administrator permissions...
        </CardContent>
      </Card>
    );
  }

  if (!user || !isAdmin) {
    return (
      <Card className="border-amber-500/35 bg-card">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2 text-amber-500">
            <Lock className="h-5 w-5" />
            <CardTitle>Administrator Access Required</CardTitle>
          </div>
          <CardDescription className="text-sm leading-relaxed">
            This console is restricted to accounts with <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">role = &apos;admin&apos;</code>.
            {user
              ? " Your account currently has standard student permissions."
              : " Please sign in with an administrator account."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border border-border bg-muted/35 p-4 text-xs text-muted-foreground space-y-2">
            <p className="font-semibold text-foreground">
              First-time setup note:
            </p>
            <p>
              Run <code className="font-mono">supabase/schema.sql</code> in your Supabase SQL Editor, then promote your account once via SQL:
            </p>
            <pre className="overflow-x-auto rounded-lg bg-background p-2.5 font-mono text-[11px] text-foreground">
              {`update public.profiles set role = 'admin' where id = '${user?.id ?? "<your-user-uuid>"}';`}
            </pre>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/cohort">View Public Cohort Table</Link>
            </Button>
            {user && (
              <Button
                type="button"
                size="sm"
                onClick={() => void refreshProfile()}
                className="gap-1.5"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Re-check Role
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const summary = diagnostics?.summary;
  const cohortAccuracy =
    summary && summary.totalPyqAttempts > 0
      ? Math.round((summary.totalPyqCorrect / summary.totalPyqAttempts) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-primary/15 text-primary border-primary/30">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Console
            </Badge>
            {summary && (
              <Badge variant="secondary" className="font-mono text-[11px]">
                {summary.adminCount} Admins · {summary.totalUsers} Total Users
              </Badge>
            )}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Student Progress &amp; Role Management
          </h1>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Inspect every student&apos;s PYQs, mock/paper attempts, streaks, weak questions, and manage admin privileges.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              void loadTable();
              void loadDiagnostics();
            }}
            className="gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleExportCsv}
            disabled={rows.length === 0}
            className="gap-1.5"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Total Students</p>
            <p className="mt-1 font-mono text-2xl font-bold text-foreground">
              {summary?.totalUsers ?? totalCount}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {summary?.active7d ?? 0} active in 7d
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Cohort PYQ Attempts</p>
            <p className="mt-1 font-mono text-2xl font-bold text-foreground">
              {summary?.totalPyqAttempts ?? 0}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {cohortAccuracy}% overall accuracy
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Papers &amp; Mocks</p>
            <p className="mt-1 font-mono text-2xl font-bold text-foreground">
              {summary?.totalPapersAttempted ?? 0}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Synced exam submissions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Active Streaks</p>
            <p className="mt-1 font-mono text-2xl font-bold text-amber-500">
              {summary?.activeStreaks ?? 0}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Qualified today or yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      {rpcError && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-600 dark:text-rose-400">
          {rpcError}
        </div>
      )}

      <Tabs defaultValue="students" className="space-y-4">
        <TabsList>
          <TabsTrigger value="students" className="gap-1.5">
            <Users className="h-3.5 w-3.5" />
            Students &amp; Roles
          </TabsTrigger>
          <TabsTrigger value="diagnostics" className="gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" />
            Most-Missed PYQs
          </TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative max-w-sm flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search name, email, or GATE year..."
                    className="pl-9"
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  Page {page} of {totalPages} ({totalCount} records)
                </span>
              </div>
            </CardHeader>

            <CardContent>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[920px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/45 text-xs font-semibold text-muted-foreground">
                      <th className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => handleSort("display_name")}
                          className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                        >
                          Student / Email
                          {renderSortIcon("display_name")}
                        </button>
                      </th>
                      <th className="px-3 py-3">Role</th>
                      <th className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => handleSort("pyqs_attempted")}
                          className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                        >
                          PYQs
                          {renderSortIcon("pyqs_attempted")}
                        </button>
                      </th>
                      <th className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => handleSort("papers_attempted")}
                          className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                        >
                          Papers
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
                      <th className="px-3 py-3">Cards</th>
                      <th className="px-3 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {tableLoading ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <tr key={i}>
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
                          No matching student accounts.
                        </td>
                      </tr>
                    ) : (
                      rows.map((row, idx) => (
                        <tr
                          key={row.student_id ?? `${idx}-${row.display_name}`}
                          className="transition-colors hover:bg-muted/25"
                        >
                          <td className="px-3 py-3">
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold text-foreground">
                                {row.display_name}
                              </span>
                              {row.is_self && (
                                <Badge variant="info" className="h-4 px-1.5 text-[10px]">
                                  You
                                </Badge>
                              )}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              {row.email ?? "—"} · GATE {row.target_year}
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <Badge
                              variant={row.role === "admin" ? "default" : "secondary"}
                              className="text-[11px]"
                            >
                              {row.role}
                            </Badge>
                          </td>
                          <td className="px-3 py-3">
                            <div className="font-mono font-semibold">
                              {row.pyqs_attempted}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              {row.pyqs_correct} ok ({row.pyq_accuracy_pct}%)
                            </div>
                          </td>
                          <td className="px-3 py-3 font-mono">
                            {row.papers_attempted}
                          </td>
                          <td className="px-3 py-3 font-mono">
                            {row.best_gate_score > 0 ? row.best_gate_score : "—"}
                          </td>
                          <td className="px-3 py-3 font-mono text-xs">
                            🔥 {row.current_streak}d{" "}
                            <span className="text-muted-foreground">
                              / {row.best_streak}d
                            </span>
                          </td>
                          <td className="px-3 py-3 font-mono text-xs">
                            {row.flashcards_count}
                          </td>
                          <td className="px-3 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  void handleInspectStudent(row.student_id)
                                }
                                className="h-7 px-2 text-xs"
                              >
                                <Eye className="mr-1 h-3.5 w-3.5" />
                                Inspect
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant={
                                  row.role === "admin" ? "secondary" : "outline"
                                }
                                disabled={roleUpdatingId === row.student_id}
                                onClick={() => void handleToggleRole(row)}
                                className="h-7 px-2 text-xs"
                              >
                                {row.role === "admin" ? (
                                  <>
                                    <ShieldAlert className="mr-1 h-3.5 w-3.5" />
                                    Demote
                                  </>
                                ) : (
                                  <>
                                    <Shield className="mr-1 h-3.5 w-3.5" />
                                    Make Admin
                                  </>
                                )}
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {totalCount > pageSize && (
                <div className="mt-4 flex items-center justify-between">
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
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="diagnostics" className="grid gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Top Most-Missed PYQs
              </CardTitle>
              <CardDescription className="text-xs">
                Questions with the highest incorrect counts across all synced students.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {diagLoading ? (
                <p className="text-xs text-muted-foreground">Loading...</p>
              ) : !diagnostics?.mostMissed?.length ? (
                <p className="text-xs text-muted-foreground">
                  No incorrect question data recorded yet.
                </p>
              ) : (
                diagnostics.mostMissed.map((item) => {
                  const meta = qMap.get(item.questionId);
                  return (
                    <div
                      key={item.questionId}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-foreground">
                            {meta
                              ? `${meta.year} Q${meta.number}`
                              : item.questionId}
                          </span>
                          {meta && (
                            <Badge variant="outline" className="text-[10px]">
                              {meta.subject}
                            </Badge>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          {meta?.topic ?? "Unknown topic"}
                        </p>
                      </div>
                      <div className="shrink-0 text-right font-mono text-xs">
                        <span className="font-bold text-rose-500">
                          {item.incorrectCount} wrong
                        </span>
                        <div className="text-[11px] text-muted-foreground">
                          of {item.attempts} attempts
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Bookmark className="h-4 w-4 text-primary" />
                Most-Bookmarked PYQs
              </CardTitle>
              <CardDescription className="text-xs">
                Questions saved most frequently by students for revision.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {diagLoading ? (
                <p className="text-xs text-muted-foreground">Loading...</p>
              ) : !diagnostics?.mostBookmarked?.length ? (
                <p className="text-xs text-muted-foreground">
                  No bookmarks synced yet.
                </p>
              ) : (
                diagnostics.mostBookmarked.map((item) => {
                  const meta = qMap.get(item.questionId);
                  return (
                    <div
                      key={item.questionId}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-foreground">
                            {meta
                              ? `${meta.year} Q${meta.number}`
                              : item.questionId}
                          </span>
                          {meta && (
                            <Badge variant="outline" className="text-[10px]">
                              {meta.subject}
                            </Badge>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          {meta?.topic ?? "Unknown topic"}
                        </p>
                      </div>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {item.bookmarkCount} saves
                      </Badge>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Student Detail Inspection Dialog */}
      <Dialog open={inspectOpen} onOpenChange={setInspectOpen}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {studentDetail?.fullName ?? "Student Progress Detail"}
            </DialogTitle>
            <DialogDescription>
              {studentDetail
                ? `${studentDetail.email ?? "No email"} · GATE ${studentDetail.targetYear} · ${studentDetail.bookmarksCount} bookmarks · ${studentDetail.flashcardsCount} flashcards`
                : "Loading detailed progress..."}
            </DialogDescription>
          </DialogHeader>

          {inspectLoading || !studentDetail ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              Loading subject breakdown &amp; test history...
            </div>
          ) : (
            <div className="space-y-6">
              {/* Subject-wise PYQ Progress */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Subject-Wise PYQ Progress ({studentDetail.questionProgress.length} attempted)
                </h3>
                <div className="space-y-2.5">
                  {detailSubjectBreakdown.map((sub) => {
                    const st = getSubjectStyle(sub.subject);
                    return (
                      <div key={sub.subject} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-foreground">
                            {sub.subject}
                          </span>
                          <span className="font-mono text-muted-foreground">
                            {sub.attempted}/{sub.total} ({sub.correct} correct)
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className={`h-full rounded-full transition-all ${st.barClass}`}
                            style={{ width: `${sub.pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Paper & Mock Attempt History */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Papers &amp; Mock History ({studentDetail.attemptHistory?.length ?? 0})
                </h3>
                {!studentDetail.attemptHistory?.length ? (
                  <p className="text-xs text-muted-foreground">
                    No paper or mock attempts synced yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {studentDetail.attemptHistory.map((att, idx) => {
                      const title = String(att.t ?? att.p ?? "Exam Attempt");
                      const marks = Number(att.m ?? 0);
                      const maxMarks = Number(att.mx ?? 100);
                      const acc = Number(att.a ?? 0);
                      const gs = Number(att.gs ?? 0);
                      const atMs = Number(att.at ?? 0);
                      return (
                        <div
                          key={`${title}-${idx}`}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/20 px-3.5 py-2.5 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-foreground">
                              {title}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {atMs > 0
                                ? new Date(atMs).toLocaleDateString()
                                : "Synced"}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 font-mono">
                            <span>
                              {marks}/{maxMarks} ({acc}%)
                            </span>
                            {gs > 0 && (
                              <Badge variant="info" className="text-[11px]">
                                Score {gs}
                              </Badge>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
