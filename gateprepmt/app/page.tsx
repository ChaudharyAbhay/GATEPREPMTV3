import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Compass,
  MonitorCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getAllImportedQuestions,
  getPaperCatalog,
  getPlatformStats,
} from "@/lib/data";
import { getMockCounts } from "@/lib/mocks";
import { FORMULAS } from "@/lib/study-data";
import { HomeProgressOverview } from "@/components/home/home-progress-overview";
import { DailyFormulaSpotlight } from "@/components/home/daily-formula-spotlight";
import { StreakLeaderboard } from "@/components/home/streak-leaderboard";
import { StreakWidget } from "@/components/streak/streak-widget";

export default function HomePage() {
  const stats = getPlatformStats();
  const mockCounts = getMockCounts();
  const catalog = getPaperCatalog();
  const allQuestions = getAllImportedQuestions();

  const questionIndex = allQuestions.map((q) => ({
    id: q.id,
    subject: q.subject,
  }));

  const latestCbtPapers = catalog
    .filter(
      (p) =>
        p.availabilityStatus === "available" ||
        p.availabilityStatus === "sample"
    )
    .slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Minimalist Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
        <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-40" />
        <div
          className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full opacity-15 blur-3xl"
          style={{ background: "var(--primary)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full opacity-10 blur-3xl"
          style={{ background: "var(--copper)" }}
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="info" className="font-medium">
                GATE Metallurgical Engineering (MT)
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                {stats.yearRange}
              </Badge>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Master GATE Metallurgical Engineering
            </h1>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Practice previous-year GATE MT papers in an authentic CBT environment, solve subject-wise PYQs, take full-length mocks, and revise with interactive diagrams.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button
                asChild
                className="bg-blue-600 text-white shadow-xs hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Link href="/papers">
                  <MonitorCheck className="h-4 w-4" />
                  Start CBT Paper
                </Link>
              </Button>
              <Button
                asChild
                className="bg-emerald-600 text-white shadow-xs hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Link href="/questions">
                  <BookOpen className="h-4 w-4" />
                  Practice PYQs
                </Link>
              </Button>
              <Button
                asChild
                className="bg-amber-600 text-white shadow-xs hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
              >
                <Link href="/mock-tests">
                  <ClipboardList className="h-4 w-4" />
                  Give Mock
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-primary/40 bg-background/60 hover:bg-accent"
              >
                <Link href="/study">
                  <Compass className="h-4 w-4 text-primary" />
                  Study Hub
                </Link>
              </Button>
            </div>
          </div>

          {/* 4 Symmetrical Stats */}
          <div className="grid shrink-0 grid-cols-2 gap-3 sm:grid-cols-4 lg:w-72 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted/35 p-3.5">
              <p className="text-xs text-muted-foreground">CBT Papers</p>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground">
                {stats.cbtAvailableCount}/{stats.totalCatalogYears}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/35 p-3.5">
              <p className="text-xs text-muted-foreground">PYQ Bank</p>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground">
                {stats.totalQuestions}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/35 p-3.5">
              <p className="text-xs text-muted-foreground">Mock Tests</p>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground">
                {mockCounts.total}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/35 p-3.5">
              <p className="text-xs text-muted-foreground">Formulas</p>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground">
                {FORMULAS.length}+
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Elevated Daily Study Streak */}
      <StreakWidget mode="compact" />

      {/* Homepage-Only Streak Leaderboard */}
      <StreakLeaderboard />

      {/* Symmetrical 2x2 Primary Platform Pillars */}
      <section aria-label="Primary sections" className="grid gap-5 sm:grid-cols-2">
        <Card className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
          <CardHeader className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-accent text-accent-foreground">
                <MonitorCheck className="h-5 w-5" />
              </div>
              <Badge variant="outline" className="font-mono text-[11px]">
                {stats.yearRange} · 180m CBT
              </Badge>
            </div>
            <CardTitle className="text-lg sm:text-xl">Previous Year Papers</CardTitle>
            <CardDescription className="text-xs leading-relaxed sm:text-sm">
              Simulate original GATE MT exams with live countdown, question palette, PDF archive, and predicted GATE Score.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0">
            {latestCbtPapers.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] text-muted-foreground">Quick start:</span>
                {latestCbtPapers.map((paper) => (
                  <Link
                    key={paper.id}
                    href={`/papers/${paper.year}/instructions`}
                    className="rounded-md border border-border bg-background/70 px-2.5 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {paper.year}
                  </Link>
                ))}
              </div>
            )}
          </CardContent>

          <CardFooter>
            <Button asChild size="sm" className="w-full sm:w-auto">
              <Link href="/papers">
                Start Practicing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
          <CardHeader className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-accent text-accent-foreground">
                <BookOpen className="h-5 w-5" />
              </div>
              <Badge variant="outline" className="font-mono text-[11px]">
                MCQ · MSQ · NAT
              </Badge>
            </div>
            <CardTitle className="text-lg sm:text-xl">Previous Year Questions</CardTitle>
            <CardDescription className="text-xs leading-relaxed sm:text-sm">
              Drill individual questions by subject, topic, or difficulty with instant answer checks and bookmarking.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0">
            <HomeProgressOverview
              questionIndex={questionIndex}
              mode="card-summary"
            />
          </CardContent>

          <CardFooter>
            <Button asChild size="sm" variant="outline" className="w-full sm:w-auto">
              <Link href="/questions">
                Explore Questions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
          <CardHeader className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-accent text-accent-foreground">
                <ClipboardList className="h-5 w-5" />
              </div>
              <Badge variant="info" className="font-mono text-[11px]">
                {mockCounts.total} Tests Live
              </Badge>
            </div>
            <CardTitle className="text-lg sm:text-xl">Mock Tests</CardTitle>
            <CardDescription className="text-xs leading-relaxed sm:text-sm">
              {mockCounts.fullLength} full-length 65-question mocks, {mockCounts.subjectWise} subject tests, and {mockCounts.topicMini} topic mini-tests with verified keys.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2 font-mono text-[11px] text-muted-foreground">
              <span className="rounded-md border border-border bg-muted/40 px-2.5 py-1">
                Full-Length: <strong className="text-foreground">{mockCounts.fullLength}</strong>
              </span>
              <span className="rounded-md border border-border bg-muted/40 px-2.5 py-1">
                Subject &amp; Topic:{" "}
                <strong className="text-foreground">
                  {mockCounts.subjectWise + mockCounts.topicMini}
                </strong>
              </span>
            </div>
          </CardContent>

          <CardFooter>
            <Button asChild size="sm" variant="outline" className="w-full sm:w-auto">
              <Link href="/mock-tests">
                Open Mock Tests
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
          <CardHeader className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-accent text-accent-foreground">
                <Compass className="h-5 w-5" />
              </div>
              <Badge variant="secondary" className="font-mono text-[11px]">
                5 Interactive Tools
              </Badge>
            </div>
            <CardTitle className="text-lg sm:text-xl">Study Hub</CardTitle>
            <CardDescription className="text-xs leading-relaxed sm:text-sm">
              Revise KaTeX formula sheets, interactive Fe–Fe₃C &amp; Ellingham diagrams, flashcards, PYQ trends, and NAT traps.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <Link
                href="/study/formulas"
                className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                Formulas
              </Link>
              <Link
                href="/study/concepts"
                className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                Diagrams
              </Link>
              <Link
                href="/study/flashcards"
                className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                Flashcards
              </Link>
              <Link
                href="/study/trends"
                className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                Trends
              </Link>
              <Link
                href="/study/reference"
                className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                Cheat Tables
              </Link>
            </div>
          </CardContent>

          <CardFooter>
            <Button asChild size="sm" variant="outline" className="w-full sm:w-auto">
              <Link href="/study">
                Open Study Hub
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </section>

      {/* Subject-wise PYQ Mastery */}
      <HomeProgressOverview
        questionIndex={questionIndex}
        mode="mastery-only"
      />

      {/* Interactive Daily Formula & Trap Spotlight */}
      <DailyFormulaSpotlight />
    </main>
  );
}
