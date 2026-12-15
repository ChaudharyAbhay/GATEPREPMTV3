import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { computePyqStudyTrends } from "@/lib/study-trends";
import { TrendsClient } from "@/components/study/trends-client";

export const metadata = {
  title: "PYQ Weightage & Trends | Study Hub | GATE MT",
  description:
    "Empirical GATE MT subject weightage, high-yield topics, and MCQ/MSQ/NAT format distribution computed from 2007–2026 papers.",
};

export default function StudyTrendsPage() {
  const trends = computePyqStudyTrends();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Link href="/study" className="hover:text-foreground transition-colors">
              Study Hub
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Weightage &amp; Trends</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          PYQ Weightage &amp; Exam Trends
        </h1>
        <p className="text-sm text-muted-foreground">
          Prioritize your preparation using real marks and question counts across {trends.totalQuestions} imported GATE MT PYQs.
        </p>
      </div>

      <TrendsClient trends={trends} />
    </main>
  );
}
