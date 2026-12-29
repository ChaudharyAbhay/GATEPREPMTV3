"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Download,
  Flame,
  History,
  LogIn,
  LogOut,
  Pencil,
  RefreshCw,
  Save,
  Sparkles,
  Target,
  Trophy,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { getSubjectStyle } from "@/lib/subject-theme";
import { cn, formatMarks } from "@/lib/utils";
import { useSubmittedResults } from "@/lib/exam-storage";
import { useCloudAttemptHistory } from "@/lib/cloud-attempts-store";
import { flushBookmarksToSupabase, useBookmarks } from "@/lib/bookmarks-store";
import { StreakWidget } from "@/components/streak/streak-widget";
import { flushStreakToSupabase } from "@/lib/streak-store";
import { flushStudySyncToSupabase } from "@/lib/study-sync";
import { predictGatePerformance } from "@/lib/gate-predictor";
import { useAuth } from "@/components/auth/auth-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useIsClient } from "@/lib/use-is-client";
import {
  computeOverallProgress,
  syncProgressWithSupabase,
  useQuestionProgress,
} from "@/lib/progress-store";
import type { Question } from "@/types/exam";

interface ProfileClientProps {
  questions: Question[];
}

function getInitials(name: string, email?: string | null): string {
  const cleaned = name.trim();
  if (cleaned.length > 0) {
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return cleaned.slice(0, 2).toUpperCase();
  }
  return (email?.[0] ?? "S").toUpperCase();
}

function getExamCountdownDetails(targetYear: number, isClient: boolean) {
  if (!isClient) {
    return {
      label: `GATE ${targetYear} Cycle`,
      daysLeft: null as number | null,
      weeksLeft: null as number | null,
    };
  }
  const examDate = new Date(Date.UTC(targetYear, 1, 7));
  const now = new Date();
  const diffDays = Math.ceil(
    (examDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diffDays <= 0) {
    return {
      label: `GATE ${targetYear} Cycle`,
      daysLeft: 0,
      weeksLeft: 0,
    };
  }
  return {
    label: `${diffDays} days to Feb ${targetYear}`,
    daysLeft: diffDays,
    weeksLeft: Math.ceil(diffDays / 7),
  };
}

export function ProfileClient({ questions }: ProfileClientProps) {
  const isClient = useIsClient();
  const router = useRouter();
  const { configured, loading, user, profile, refreshProfile, signOut } =
    useAuth();
  const progress = useQuestionProgress();
  const bookmarks = useBookmarks();
  const submittedResults = useSubmittedResults();
  const cloudAttempts = useCloudAttemptHistory();

  const [editOpen, setEditOpen] = useState(false);
  const [draftName, setDraftName] = useState<string | null>(null);
  const [draftYear, setDraftYear] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  const displayName =
    profile?.full_name?.trim() ||
    user?.email?.split("@")[0] ||
    "GATE MT Aspirant";
  const rawTargetYear = profile?.target_year ?? 2027;
  const currentTargetYear = rawTargetYear < 2027 ? 2027 : rawTargetYear;
  const fullName = draftName ?? displayName;
  const targetYear = draftYear ?? String(currentTargetYear);

  const stats = useMemo(
    () => computeOverallProgress(questions, progress),
    [questions, progress]
  );

  const questionLookup = useMemo(() => {
    const map = new Map<string, Question>();
    for (const q of questions) map.set(q.id, q);
    return map;
  }, [questions]);

  const mergedAttempts = useMemo(() => {
    const localIds = new Set(submittedResults.map((r) => r.attemptId));
    const items: Array<{
      attemptId: string;
      paperId: string;
      year: number;
      title: string;
      marksObtained: number;
      maxMarks: number;
      accuracyPercentage: number;
      gateScore: number;
      airBand: string;
      submittedAt: number;
      hasLocalDetail: boolean;
    }> = submittedResults.map((r) => {
      const pred = predictGatePerformance(r, "UR");
      return {
        attemptId: r.attemptId,
        paperId: r.paper.id,
        year: r.paper.year,
        title: r.paper.title,
        marksObtained: r.marksObtained,
        maxMarks: r.maxMarks,
        accuracyPercentage: r.accuracyPercentage,
        gateScore: pred.gateScore,
        airBand: pred.estimatedAirLabel,
        submittedAt: r.submittedAt,
        hasLocalDetail: true,
      };
    });

    for (const c of cloudAttempts) {
      if (localIds.has(c.attemptId)) continue;
      items.push({
        attemptId: c.attemptId,
        paperId: c.paperId,
        year: c.year,
        title: c.title,
        marksObtained: c.marksObtained,
        maxMarks: c.maxMarks,
        accuracyPercentage: c.accuracyPercentage,
        gateScore: c.gateScore,
        airBand: c.gateScore >= 350 ? "Qualified Range" : "Practice Score",
        submittedAt: c.submittedAt,
        hasLocalDetail: false,
      });
    }

    return items.sort((a, b) => b.submittedAt - a.submittedAt);
  }, [submittedResults, cloudAttempts]);

  const { bestGateScore, focusSubject, strongestSubject, recentBookmarked } =
    useMemo(() => {
      const bestGs =
        mergedAttempts.length > 0
          ? Math.max(...mergedAttempts.map((a) => a.gateScore))
          : null;

      const subjectsList = Object.values(stats.bySubject);
      const attemptedSubs = subjectsList.filter((s) => s.attempted > 0);
      const strongest =
        attemptedSubs.length > 0
          ? [...attemptedSubs].sort((a, b) => {
              const aAcc = a.correct / Math.max(1, a.correct + a.incorrect);
              const bAcc = b.correct / Math.max(1, b.correct + b.incorrect);
              if (bAcc !== aAcc) return bAcc - aAcc;
              return b.attempted - a.attempted;
            })[0]
          : null;

      const focusCandidates = subjectsList.filter(
        (s) => s.subject !== "Metallurgical Engineering" && s.total > 0
      );
      const focus =
        focusCandidates.length > 0
          ? [...focusCandidates].sort((a, b) => {
              if (b.incorrect !== a.incorrect) return b.incorrect - a.incorrect;
              return a.percentage - b.percentage;
            })[0]
          : null;

      const bookmarkedQs: Question[] = [];
      for (const id of bookmarks) {
        const q = questionLookup.get(id);
        if (q) bookmarkedQs.push(q);
        if (bookmarkedQs.length >= 4) break;
      }

      return {
        bestGateScore: bestGs,
        focusSubject: focus,
        strongestSubject: strongest,
        recentBookmarked: bookmarkedQs,
      };
    }, [mergedAttempts, stats.bySubject, bookmarks, questionLookup]);

  if (loading) {
    return (
      <div className="py-12 text-center text-sm text-muted-foreground">
        Loading student profile...
      </div>
    );
  }

  if (!user) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <User className="h-5 w-5 text-primary" />
            Student Profile
          </CardTitle>
          <CardDescription>
            {configured
              ? "Sign in with Email or Google to create your student profile and sync progress, bookmarks, and score history across devices."
              : "Supabase is not configured yet; your progress is currently saved locally in this browser."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/login?next=/profile">
              <LogIn className="h-4 w-4" />
              Sign In / Create Account
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/questions">Practice Questions</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setSaving(true);
    setStatusMsg(null);
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      full_name: fullName.trim() || user.email?.split("@")[0] || "Student",
      target_year: Number(targetYear) || 2027,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);

    if (error) {
      setStatusMsg({ text: error.message, isError: true });
      toast.error(error.message);
      return;
    }

    await refreshProfile();
    setDraftName(null);
    setDraftYear(null);
    setEditOpen(false);
    setStatusMsg({ text: "Profile updated & synced.", isError: false });
    toast.success("Student profile saved");
  };

  const handleSyncNow = async () => {
    setSyncing(true);
    setStatusMsg(null);
    await Promise.all([
      flushBookmarksToSupabase(user.id),
      flushStreakToSupabase(user.id),
      flushStudySyncToSupabase(user.id),
      syncProgressWithSupabase(user.id, { force: true }),
      refreshProfile(),
    ]);
    setSyncing(false);
    setStatusMsg({
      text: "Progress, bookmarks, study notes, and score history synced.",
      isError: false,
    });
    toast.success("Cloud data synced");
  };

  const handleExportBackup = () => {
    try {
      const payload = {
        exportedAt: new Date().toISOString(),
        profile: {
          name: displayName,
          email: user.email,
          targetYear: currentTargetYear,
        },
        overallProgress: {
          attempted: stats.attemptedCount,
          correct: stats.correctCount,
          incorrect: stats.incorrectCount,
          totalQuestions: stats.totalQuestions,
        },
        bookmarks: Array.from(bookmarks),
        attempts: mergedAttempts,
        questionProgress: progress,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `GATEPrepMT-StudyBackup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
      toast.success("Study backup exported");
    } catch {
      toast.error("Failed to export study backup");
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  const initials = getInitials(displayName, user.email);
  const countdown = getExamCountdownDetails(currentTargetYear, isClient);
  const remainingPyqs = Math.max(0, stats.totalQuestions - stats.attemptedCount);
  const dailyPaceNeeded =
    countdown.daysLeft && countdown.daysLeft > 0
      ? Math.max(1, Math.ceil(remainingPyqs / countdown.daysLeft))
      : remainingPyqs > 0
        ? 5
        : 0;

  return (
    <div className="space-y-6">
      {/* Hero Profile Identity Banner */}
      <Card className="overflow-hidden border-border shadow-sm">
        <div className="relative bg-gradient-to-r from-primary/10 via-card to-amber-500/10 px-5 py-6 sm:px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 font-mono text-xl font-bold text-primary shadow-xs">
                {initials}
              </div>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {displayName}
                  </h2>
                  <Badge variant="info" className="font-mono text-[11px]">
                    GATE {currentTargetYear}
                  </Badge>
                </div>
                <p className="truncate text-xs text-muted-foreground sm:text-sm">
                  {user.email}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    {countdown.label}
                  </span>
                  {strongestSubject && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      Strongest: {strongestSubject.subject}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setDraftName(displayName);
                  setDraftYear(String(currentTargetYear));
                  setEditOpen(true);
                }}
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit Profile
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={syncing}
                onClick={handleSyncNow}
              >
                <RefreshCw
                  className={cn("h-3.5 w-3.5", syncing && "animate-spin")}
                />
                {syncing ? "Syncing..." : "Sync Cloud"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSignOut}
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </Button>
            </div>
          </div>

          {statusMsg && (
            <div className="mt-4 border-t border-border/60 pt-3">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 text-xs",
                  statusMsg.isError
                    ? "text-destructive"
                    : "text-emerald-600 dark:text-emerald-400"
                )}
              >
                {statusMsg.isError ? (
                  <AlertCircle className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                {statusMsg.text}
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* GATE Exam Countdown & Daily Pacing Card */}
      <Card className="border-border/80 bg-card/90 p-4 sm:p-5 shadow-xs">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                GATE {currentTargetYear} Countdown
              </p>
              <p className="font-mono text-lg font-bold text-foreground">
                {countdown.daysLeft === null
                  ? "Calculating..."
                  : countdown.daysLeft > 0
                    ? `${countdown.daysLeft} Days`
                    : "Exam Window Active"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {countdown.weeksLeft && countdown.weeksLeft > 0
                  ? `~${countdown.weeksLeft} weeks until Feb ${currentTargetYear}`
                  : `Target cycle: Feb ${currentTargetYear}`}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-muted/40 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Recommended Daily Pace</span>
              <Badge
                variant={remainingPyqs === 0 ? "success" : dailyPaceNeeded <= 10 ? "info" : "warning"}
                className="font-mono text-[10px]"
              >
                {remainingPyqs === 0 ? "100% Covered" : `${dailyPaceNeeded} PYQs / day`}
              </Badge>
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              {remainingPyqs === 0
                ? "All PYQs attempted! Focus on Rank Booster mocks & revision."
                : `${remainingPyqs} unsolved PYQs remaining across 7 subjects.`}
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">Syllabus Coverage</span>
              <span className="font-mono font-semibold text-foreground">
                {stats.completionPercentage}%
              </span>
            </div>
            <Progress value={stats.completionPercentage} className="h-2" />
            <div className="flex justify-end">
              <Link
                href="/questions?progress=unattempted"
                className="text-[11px] font-medium text-primary hover:underline"
              >
                Practice unsolved queue →
              </Link>
            </div>
          </div>
        </div>
      </Card>

      {/* 4 High-Signal KPI Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                PYQ Completion
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {stats.attemptedCount}
                <span className="text-xs font-normal text-muted-foreground">
                  /{stats.totalQuestions}
                </span>
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {stats.correctCount}✓ · {stats.incorrectCount}✗ solved
              </p>
            </div>
            <ProgressRing
              value={stats.completionPercentage}
              size={54}
              strokeWidth={5}
            />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Target className="h-3.5 w-3.5 text-primary" />
                Accuracy Rate
              </p>
              {stats.incorrectCount > 0 && (
                <Link
                  href="/questions?subject=all&progress=incorrect"
                  className="text-[11px] font-medium text-amber-600 hover:underline dark:text-amber-400"
                >
                  Review ({stats.incorrectCount})
                </Link>
              )}
            </div>
            <p className="mt-1 font-mono text-2xl font-bold text-foreground">
              {stats.accuracyPercentage !== null
                ? `${stats.accuracyPercentage}%`
                : "--"}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {stats.incorrectCount > 0
                ? `${stats.incorrectCount} mistake(s) in notebook`
                : "Practice PYQs to track accuracy"}
            </p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Bookmark className="h-3.5 w-3.5 text-primary" />
                Saved Bookmarks
              </p>
              <Link
                href="/questions?subject=all&progress=bookmarked"
                className="text-[11px] font-medium text-primary hover:underline"
              >
                Open
              </Link>
            </div>
            <p className="mt-1 font-mono text-2xl font-bold text-foreground">
              {bookmarks.size}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Synced across your signed-in devices
            </p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                Best GATE Score
              </p>
              <Badge variant="outline" className="font-mono text-[10px]">
                {mergedAttempts.length} Test{mergedAttempts.length === 1 ? "" : "s"}
              </Badge>
            </div>
            <p className="mt-1 font-mono text-2xl font-bold text-foreground">
              {bestGateScore !== null ? `${bestGateScore}` : "--"}
              {bestGateScore !== null && (
                <span className="text-xs font-normal text-muted-foreground">
                  {" "}
                  / 1000
                </span>
              )}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {bestGateScore !== null
                ? "Peak score across PYP & Mock CBTs"
                : "Finish a timed CBT to estimate score"}
            </p>
          </div>
        </Card>
      </div>

      {/* Daily Study Streak & Rules */}
      <StreakWidget mode="full" />

      {/* Subject Mastery Grid + Smart Study Recommendation */}
      <Card>
        <CardHeader className="border-b border-border pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-4 w-4 text-primary" />
                Subject-Wise PYQ Mastery
              </CardTitle>
              <CardDescription className="text-xs">
                Click any subject to filter and practice unsolved or incorrect PYQs.
              </CardDescription>
            </div>

            {focusSubject && (
              <Button asChild size="sm" variant="default" className="gap-1.5">
                <Link
                  href={`/questions?subject=${encodeURIComponent(focusSubject.subject)}`}
                >
                  <Flame className="h-3.5 w-3.5" />
                  Recommended: {focusSubject.subject}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-5 pt-5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Overall Syllabus Progress</span>
              <span className="font-mono font-semibold text-foreground">
                {stats.completionPercentage}% ({stats.attemptedCount} /{" "}
                {stats.totalQuestions})
              </span>
            </div>
            <Progress value={stats.completionPercentage} className="h-2" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(stats.bySubject)
              .filter((s) => s.total > 0)
              .sort((a, b) => b.total - a.total)
              .map((sub) => {
                const style = getSubjectStyle(sub.subject);
                const graded = sub.correct + sub.incorrect;
                const subAcc =
                  graded > 0 ? Math.round((sub.correct / graded) * 100) : null;

                return (
                  <Link
                    key={sub.subject}
                    href={`/questions?subject=${encodeURIComponent(sub.subject)}`}
                    className="group rounded-xl border border-border bg-muted/15 p-3.5 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-medium">
                      <span className="truncate font-semibold text-foreground group-hover:text-primary transition-colors">
                        {sub.subject}
                      </span>
                      <span className="shrink-0 font-mono text-muted-foreground">
                        {sub.percentage}%
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn(
                          "h-full transition-all duration-300",
                          style.barClass
                        )}
                        style={{ width: `${sub.percentage}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                      <span>
                        {sub.attempted}/{sub.total} solved
                      </span>
                      <span>
                        {subAcc !== null ? (
                          <span className="text-foreground">{subAcc}% acc</span>
                        ) : (
                          "Not started"
                        )}
                      </span>
                    </div>
                  </Link>
                );
              })}
          </div>
        </CardContent>
      </Card>

      {/* Bottom 2-Column Workspace: Recent CBT Attempts + Bookmarked Questions & Tools */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader className="border-b border-border pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <History className="h-4 w-4 text-primary" />
                  Recent CBT &amp; Mock Attempts
                </CardTitle>
                <CardDescription className="text-xs">
                  Submitted exam scores synced across your devices.
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm" className="h-7 text-xs">
                <Link href="/mock-tests">
                  <ClipboardList className="h-3.5 w-3.5" />
                  Mock Series
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 pt-5">
            {mergedAttempts.length === 0 ? (
              <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed border-border p-5 text-xs text-muted-foreground">
                <p>
                  No completed CBT or mock attempts yet. Attempt a timed paper to get your predicted GATE Score &amp; PDF Scorecard.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="default">
                    <Link href="/papers">Browse Papers</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link href="/mock-tests">Try a Mock Test</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {mergedAttempts.slice(0, 6).map((res) =>
                  res.hasLocalDetail ? (
                    <Link
                      key={res.attemptId}
                      href={`/results/${res.attemptId}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/15 px-3.5 py-2.5 text-xs transition-colors hover:border-primary/60 hover:bg-card"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="truncate font-medium text-foreground">
                          {res.paperId.startsWith("MOCK-")
                            ? res.title
                            : `GATE MT ${res.year}`}
                        </p>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          Marks: {formatMarks(res.marksObtained)}/{res.maxMarks} · Est. GS{" "}
                          <span className="text-foreground">{res.gateScore}</span>
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 font-medium text-primary">
                        Scorecard
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ) : (
                    <div
                      key={res.attemptId}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/20 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="truncate font-medium text-foreground">
                          {res.paperId.startsWith("MOCK-")
                            ? res.title
                            : `GATE MT ${res.year}`}
                        </p>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          Marks: {formatMarks(res.marksObtained)}/{res.maxMarks} · Est. GS{" "}
                          <span className="text-foreground">{res.gateScore}</span>
                        </p>
                      </div>
                      <Badge variant="outline" className="shrink-0 text-[10px]">
                        Synced
                      </Badge>
                    </div>
                  )
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="border-b border-border pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Bookmark className="h-4 w-4 text-primary" />
                  Bookmarked Questions &amp; Study Tools
                </CardTitle>
                <CardDescription className="text-xs">
                  Quick access to saved PYQs, Mistake Notebook, and local backup.
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 text-xs"
                onClick={handleExportBackup}
              >
                <Download className="h-3.5 w-3.5" />
                Export JSON
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-5">
            {recentBookmarked.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border p-5 text-xs text-muted-foreground">
                Bookmark tricky PYQs while solving in the Question Bank to pin them here for fast revision.
              </div>
            ) : (
              <div className="space-y-2">
                {recentBookmarked.map((q) => (
                  <Link
                    key={q.id}
                    href={`/questions?subject=all&q=${encodeURIComponent(q.id)}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/15 px-3 py-2 text-xs transition-colors hover:border-primary/60 hover:bg-card"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-foreground">
                          {q.id}
                        </span>
                        <Badge variant="secondary" className="text-[10px]">
                          {q.subject}
                        </Badge>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                        {q.topic} · {q.marks}M {q.type}
                      </p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                  </Link>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 border-t border-border/70 pt-3">
              <Button asChild variant="outline" size="sm" className="justify-start text-xs">
                <Link href="/questions?subject=all&progress=incorrect">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  Mistake Notebook ({stats.incorrectCount})
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="justify-start text-xs">
                <Link href="/questions?subject=all&progress=bookmarked">
                  <Award className="h-3.5 w-3.5 text-primary" />
                  All Bookmarks ({bookmarks.size})
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Clean Edit Profile Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Student Profile</DialogTitle>
            <DialogDescription>
              Update your display name (shown on PDF scorecards) and target GATE exam year.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name">Full Name</Label>
              <Input
                id="profile-name"
                value={fullName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Your name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-year">Target GATE Year</Label>
              <Select value={targetYear} onValueChange={setDraftYear}>
                <SelectTrigger id="profile-year">
                  <SelectValue placeholder="Target year" />
                </SelectTrigger>
                <SelectContent>
                  {[2027, 2028, 2029, 2030, 2031].map((yr) => (
                    <SelectItem key={yr} value={String(yr)}>
                      GATE {yr}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                <Save className="h-3.5 w-3.5" />
                {saving ? "Saving..." : "Save Profile"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
