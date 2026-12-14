"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  LogIn,
  LogOut,
  RefreshCw,
  Save,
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
import { Progress } from "@/components/ui/progress";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { getSubjectStyle } from "@/lib/subject-theme";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/auth-provider";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  computeOverallProgress,
  syncProgressWithSupabase,
  useQuestionProgress,
} from "@/lib/progress-store";
import type { Question } from "@/types/exam";

interface ProfileClientProps {
  questions: Question[];
}

export function ProfileClient({ questions }: ProfileClientProps) {
  const router = useRouter();
  const { configured, loading, user, profile, refreshProfile, signOut } =
    useAuth();
  const progress = useQuestionProgress();

  const [draftName, setDraftName] = useState<string | null>(null);
  const [draftYear, setDraftYear] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const fullName = draftName ?? profile?.full_name ?? "";
  const targetYear = draftYear ?? String(profile?.target_year ?? 2026);

  const stats = useMemo(
    () => computeOverallProgress(questions, progress),
    [questions, progress]
  );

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
              ? "Sign in with Email or Google to create your student profile and sync progress across devices."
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
      target_year: Number(targetYear) || 2026,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);

    if (error) {
      setStatusMsg(error.message);
      toast.error(error.message);
      return;
    }

    await refreshProfile();
    setDraftName(null);
    setDraftYear(null);
    setStatusMsg("Profile saved.");
    toast.success("Student profile saved");
  };

  const handleSyncNow = async () => {
    setSyncing(true);
    setStatusMsg(null);
    await syncProgressWithSupabase(user.id);
    setSyncing(false);
    setStatusMsg("Progress synced with Supabase.");
    toast.success("Progress synced with cloud");
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-xl">
              <User className="h-5 w-5 text-primary" />
              Student Profile
            </CardTitle>
            <CardDescription>{user.email}</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={syncing}
              onClick={handleSyncNow}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`}
              />
              {syncing ? "Syncing..." : "Sync Progress"}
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
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleSaveProfile} className="grid gap-4 sm:grid-cols-2">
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
                  <SelectItem value="2026">GATE 2026</SelectItem>
                  <SelectItem value="2027">GATE 2027</SelectItem>
                  <SelectItem value="2028">GATE 2028</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
              {statusMsg ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusMsg}
                </span>
              ) : (
                <span className="text-xs text-muted-foreground">
                  Cloud progress stores only compact question IDs and status codes.
                </span>
              )}

              <Button type="submit" size="sm" disabled={saving}>
                <Save className="h-3.5 w-3.5" />
                {saving ? "Saving..." : "Save Profile"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b border-border pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-lg">Your PYQ Progress Summary</CardTitle>
            <Badge variant="secondary" className="font-mono">
              {stats.attemptedCount} / {stats.totalQuestions} ({stats.completionPercentage}%)
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 pt-5">
          <div className="flex items-center gap-4">
            <ProgressRing value={stats.completionPercentage} size={58} strokeWidth={5} />
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Overall Completion</span>
                <span className="font-mono font-semibold text-foreground">
                  {stats.attemptedCount} / {stats.totalQuestions}
                </span>
              </div>
              <Progress value={stats.completionPercentage} className="h-2" />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(stats.bySubject)
              .sort((a, b) => a.subject.localeCompare(b.subject))
              .map((sub) => {
                const style = getSubjectStyle(sub.subject);
                return (
                  <Link
                    key={sub.subject}
                    href={`/questions?subject=${encodeURIComponent(sub.subject)}`}
                    className="rounded-lg border border-border p-3 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-xs transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-medium">
                      <span className="truncate">{sub.subject}</span>
                      <span className="font-mono text-muted-foreground">
                        {sub.percentage}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn("h-full transition-all duration-300", style.barClass)}
                        style={{ width: `${sub.percentage}%` }}
                      />
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                      {sub.attempted} / {sub.total} attempted
                    </p>
                  </Link>
                );
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
