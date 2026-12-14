import { Suspense } from "react";
import { getAllImportedQuestions } from "@/lib/data";
import { QuestionBankClient } from "@/components/questions/question-bank-client";

export const metadata = {
  title: "Previous Year Questions | GATE MT",
  description:
    "Searchable and filterable GATE Metallurgical Engineering (MT) previous-year question bank with subject-wise progress tracking.",
};

export default function QuestionsPage() {
  const questions = getAllImportedQuestions();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Previous Year Questions
        </h1>
        <p className="text-sm text-muted-foreground">
          Choose a subject first, then filter and practice individual GATE MT questions by topic, year, marks, type, and completion status.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-muted-foreground">
            Loading question bank...
          </div>
        }
      >
        <QuestionBankClient questions={questions} />
      </Suspense>
    </main>
  );
}
