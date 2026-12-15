import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ConceptsClient } from "@/components/study/concepts-client";

export const metadata = {
  title: "Interactive Diagrams & Playbooks | Study Hub | GATE MT",
  description:
    "Interactive Fe-Fe3C Lever Rule calculator, Ellingham diagram, TTT cooling curves, Mohr's circle plotter, and XRD peak indexing.",
};

export default function StudyConceptsPage() {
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
            <BreadcrumbPage>Interactive Diagrams</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Interactive Diagrams &amp; Concept Playbooks
        </h1>
        <p className="text-sm text-muted-foreground">
          Explore core metallurgical diagrams hands-on with live sliders, calculators, and reaction rules.
        </p>
      </div>

      <ConceptsClient />
    </main>
  );
}
