import { Suspense } from "react";
import Link from "next/link";
import { getAllImportedQuestions } from "@/lib/data";
import { QuestionBankClient } from "@/components/questions/question-bank-client";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata = {
  title: "Previous Year Questions | GATE MT",
  description:
    "Searchable and filterable GATE Metallurgical Engineering (MT) previous-year question bank with subject-wise progress tracking.",
};

function QuestionsLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-24 w-full rounded-xl" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <Skeleton key={idx} className="h-48 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export default function QuestionsPage() {
  const questions = getAllImportedQuestions();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Previous Year Questions</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Previous Year Questions
        </h1>
        <p className="text-sm text-muted-foreground">
          Choose a subject first, then filter and practice individual GATE MT questions by topic, year, marks, type, and completion status.
        </p>
      </div>

      <Suspense fallback={<QuestionsLoadingSkeleton />}>
        <QuestionBankClient questions={questions} />
      </Suspense>
    </main>
  );
}
