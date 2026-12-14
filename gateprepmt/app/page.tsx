import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Filter,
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
import { HomeProgressOverview } from "@/components/home/home-progress-overview";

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
    .slice(0, 5);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 space-y-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-8 shadow-xs">
        <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="info" className="font-medium">
                GATE Metallurgical Engineering (MT)
              </Badge>
              <Badge
                variant="outline"
                className="border-amber-300/70 bg-amber-50/70 font-mono text-xs text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300"
              >
                {stats.yearRange}
              </Badge>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Master GATE Metallurgical Engineering
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
              Practice previous-year GATE MT papers in an authentic Computer Based Test (CBT) environment and track your subject-wise PYQ progress across all topics.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                asChild
                className="bg-blue-600 text-white shadow-xs hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Link href="/papers">
                  <MonitorCheck className="h-4 w-4" />
                  Start a CBT Paper
                </Link>
              </Button>
              <Button
                asChild
                className="bg-emerald-600 text-white shadow-xs hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Link href="/questions">
                  <BookOpen className="h-4 w-4" />
                  Practice by Subject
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
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 lg:w-80 shrink-0">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">CBT Papers</p>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground">
                {stats.cbtAvailableCount}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">Total PYQs</p>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground">
                {stats.totalQuestions}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">Verified Keys</p>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground">
                {stats.verifiedQuestions}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">PDF Archive</p>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground">
                {stats.pdfAvailableCount}/{stats.totalCatalogYears}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Study Modes */}
      <section
        aria-label="Primary study modes"
        className="grid gap-6 md:grid-cols-3"
      >
        <Card className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-accent text-accent-foreground">
                <MonitorCheck className="h-5 w-5" />
              </div>
              <Badge variant="outline">180 Min · Full CBT Simulator</Badge>
            </div>
            <CardTitle className="text-xl">Previous Year Papers</CardTitle>
            <CardDescription className="text-sm leading-relaxed">
              Attempt original GATE MT papers from {stats.yearRange} under realistic exam conditions with live countdown, question palette, and marking review.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2.5 text-xs text-muted-foreground">
              <div className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2">
                <span className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-primary" />
                  CBT Ready
                </span>
                <span className="font-mono font-semibold text-foreground">
                  {stats.cbtAvailableCount}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  PDFs
                </span>
                <span className="font-mono font-semibold text-foreground">
                  {stats.pdfAvailableCount} / {stats.totalCatalogYears}
                </span>
              </div>
            </div>

            {latestCbtPapers.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  Quick Launch Recent CBT Papers
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {latestCbtPapers.map((paper) => (
                    <Link
                      key={paper.id}
                      href={`/papers/${paper.year}/instructions`}
                      className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      GATE {paper.year}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/papers">
                Start Practicing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-accent text-accent-foreground">
                <BookOpen className="h-5 w-5" />
              </div>
              <Badge variant="outline">MCQ · MSQ · NAT</Badge>
            </div>
            <CardTitle className="text-xl">Previous Year Questions</CardTitle>
            <CardDescription className="text-sm leading-relaxed">
              Browse by subject first, filter by topic, year, marks, or completion status, and track every PYQ you solve.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3 text-sm">
            <HomeProgressOverview
              questionIndex={questionIndex}
              mode="card-summary"
            />

            <div className="grid grid-cols-2 gap-2.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-3 py-2">
                <Filter className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Subject &amp; Topic Filters</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-3 py-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Instant Answer Check</span>
              </div>
            </div>
          </CardContent>

          <CardFooter>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href="/questions">
                Explore Questions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-accent text-accent-foreground">
                <ClipboardList className="h-5 w-5" />
              </div>
              <Badge variant="info" className="font-mono">
                {mockCounts.total} Tests Live
              </Badge>
            </div>
            <CardTitle className="text-xl">Mock Tests</CardTitle>
            <CardDescription className="text-sm leading-relaxed">
              Practice {mockCounts.fullLength} full-length GATE MT mocks (65 Qs / 100 Marks), {mockCounts.subjectWise} subject-wise tests, and {mockCounts.topicMini} topic mini-tests.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3 text-xs text-muted-foreground">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2">
                <span>Full-Length</span>
                <span className="font-mono font-semibold text-foreground">
                  {mockCounts.fullLength}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2">
                <span>Subject + Topic</span>
                <span className="font-mono font-semibold text-foreground">
                  {mockCounts.subjectWise + mockCounts.topicMini}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-3 py-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>100% verified answer keys &amp; step-by-step solutions</span>
            </div>
          </CardContent>

          <CardFooter>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href="/mock-tests">
                Open Mock Tests
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </section>

      {/* Subject-Wise Progress Overview */}
      <HomeProgressOverview
        questionIndex={questionIndex}
        mode="full-section"
      />
    </main>
  );
}
