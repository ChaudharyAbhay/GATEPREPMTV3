import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { FlashcardsClient } from "@/components/study/flashcards-client";

export const metadata = {
  title: "Active Recall Flashcards | Study Hub | GATE MT",
  description:
    "Interactive active-recall flashcards for GATE Metallurgical Engineering formulas, XRD rules, reactions, and exam traps.",
};

export default function StudyFlashcardsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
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
            <BreadcrumbPage>Flashcards</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Active Recall Flashcards
        </h1>
        <p className="text-sm text-muted-foreground">
          Test rapid recall of GATE MT equations, invariant reactions, and numerical pitfalls. Mastery progress saves locally in your browser.
        </p>
      </div>

      <FlashcardsClient />
    </main>
  );
}
