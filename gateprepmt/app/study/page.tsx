import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { StudyLibraryClient } from "@/components/study/study-library-client";

export const metadata = {
  title: "Study Library — Textbook Notes & Interactive Labs | GATEPrepMT",
  description:
    "Comprehensive GATE Metallurgical Engineering (MT) study hub synthesized from Callister, Raghavan, Gaskell, Blundell, Bird–Stewart–Lightfoot, Porter & Easterling, Dieter, and AISE Steelmaking.",
};

export default function StudyPage() {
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
            <BreadcrumbPage>Study Library</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <StudyLibraryClient />
    </main>
  );
}
