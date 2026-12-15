import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Compass,
  FlaskConical,
  Layers,
  Sigma,
  Sparkles,
  Table2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { FORMULAS, FLASHCARDS, NAT_TRAPS, STUDY_SUBJECTS } from "@/lib/study-data";
import { computePyqStudyTrends } from "@/lib/study-trends";

export const metadata = {
  title: "Study Hub | GATE MT",
  description:
    "Interactive GATE Metallurgical Engineering Study Hub: KaTeX formula sheets, interactive Fe-Fe3C & Ellingham diagrams, active-recall flashcards, PYQ weightage trends, and quick-reference cheat tables.",
};

export default function StudyHubPage() {
  const trends = computePyqStudyTrends();

  const modules = [
    {
      href: "/study/formulas",
      title: "Formula & Constants Vault",
      badge: `${FORMULAS.length} Formulas · ${STUDY_SUBJECTS.length} Subjects`,
      icon: Sigma,
      accentClass: "border-blue-500/30 bg-blue-500/10 text-blue-500",
      description:
        "Complete KaTeX equation sheets for Physical, Thermodynamics, Extractive, Mechanical, Manufacturing, and Engineering Mathematics with NAT unit traps.",
      cta: "Open Formula Vault",
    },
    {
      href: "/study/concepts",
      title: "Interactive Diagrams & Playbooks",
      badge: "5 Interactive Explorers",
      icon: Compass,
      accentClass: "border-amber-500/30 bg-amber-500/10 text-amber-500",
      description:
        "Hands-on Fe–Fe₃C Lever Rule calculator, Ellingham ΔG°–T explorer, TTT cooling curves, Mohr's Circle yield plotter, and XRD peak indexing.",
      cta: "Explore Diagrams",
    },
    {
      href: "/study/flashcards",
      title: "Active Recall Flashcards",
      badge: `${FLASHCARDS.length} High-Yield Cards`,
      icon: Layers,
      accentClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
      description:
        "Fast flip-card deck with keyboard shortcuts, subject filtering, and local mastery tracking for XRD rules, reactions, yield ratios, and math.",
      cta: "Launch Flashcards",
    },
    {
      href: "/study/trends",
      title: "PYQ Weightage & Trend Matrix",
      badge: `${trends.totalQuestions} PYQs Analyzed`,
      icon: BarChart3,
      accentClass: "border-violet-500/30 bg-violet-500/10 text-violet-500",
      description:
        "Data-driven subject weightage, Top 20 marks-producing topics, and MCQ/MSQ/NAT format shifts computed directly from 2007–2026 GATE MT papers.",
      cta: "View Weightage Trends",
    },
    {
      href: "/study/reference",
      title: "Cheat Tables & NAT Traps",
      badge: `${NAT_TRAPS.length} Unit Traps · 4 Tables`,
      icon: Table2,
      accentClass: "border-rose-500/30 bg-rose-500/10 text-rose-500",
      description:
        "Searchable lookup tables for Ores & Minerals, Industrial Steels/Alloys, Crystal Geometry & Slip Systems, NDT Methods, and top NAT unit traps.",
      cta: "Open Reference Tables",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
      <div>
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Study Hub</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Zero-Latency Offline Revision Workspace
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                GATE MT Study Hub
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Interactive metallurgical engineering diagrams, searchable KaTeX formula sheets, active-recall flashcards, and empirical PYQ weightage analytics — running 100% in your browser.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3 lg:w-auto">
              <div className="rounded-xl border border-border bg-muted/30 px-4 py-3">
                <p className="text-muted-foreground">Formulas</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-foreground">
                  {FORMULAS.length}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 px-4 py-3">
                <p className="text-muted-foreground">Diagrams</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-foreground">
                  5 Live
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-border bg-muted/30 px-4 py-3 sm:col-span-1">
                <p className="text-muted-foreground">Flashcards</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-foreground">
                  {FLASHCARDS.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Big Interactive Module Cards */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <Card
              key={mod.href}
              className="group flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${mod.accentClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {mod.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {mod.title}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed sm:text-sm">
                  {mod.description}
                </CardDescription>
              </CardHeader>

              <CardFooter>
                <Button asChild className="w-full justify-between" variant="outline">
                  <Link href={mod.href}>
                    <span>{mod.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}

        {/* Direct Practice Bridge Card */}
        <Card className="flex flex-col justify-between border-dashed border-primary/35 bg-primary/5">
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-primary">
                <FlaskConical className="h-5 w-5" />
              </div>
              <Badge variant="info" className="font-mono text-[11px]">
                Apply Immediately
              </Badge>
            </div>
            <CardTitle className="text-lg">Practice While You Revise</CardTitle>
            <CardDescription className="text-xs leading-relaxed sm:text-sm">
              Jump straight to subject-wise PYQs, review your Mistake Notebook, or test your speed in a timed 65-question mock.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            <Button asChild size="sm" className="w-full justify-between">
              <Link href="/questions">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  Explore Question Bank
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="w-full justify-between">
              <Link href="/questions?subject=all&progress=incorrect">
                <span className="inline-flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  Open Mistake Notebook
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
