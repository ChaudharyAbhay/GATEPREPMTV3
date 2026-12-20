import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { StudyHubClient } from "@/components/study/study-hub-client";
import { FLASHCARDS, FORMULAS, NAT_TRAPS } from "@/lib/study-data";
import { computePyqStudyTrends } from "@/lib/study-trends";

export const metadata = {
  title: "Study Expeditions | GATE MT",
  description:
    "Gamified GATE Metallurgical Engineering Study Hub: winding subject trails, interactive Fe-Fe3C & Ellingham labs, KaTeX derivations, NAT traps, flashcards, and PYQ trends.",
};

export default function StudyHubPage() {
  const trends = computePyqStudyTrends();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Study Hub</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <StudyHubClient
        formulaCount={FORMULAS.length}
        flashcardCount={FLASHCARDS.length}
        natTrapCount={NAT_TRAPS.length}
        totalPyqsAnalyzed={trends.totalQuestions}
      />
    </main>
  );
}
