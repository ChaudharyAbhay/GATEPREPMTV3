import Link from "next/link";
import { getPaperCatalog } from "@/lib/data";
import { PaperGrid } from "@/components/papers/paper-grid";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata = {
  title: "Previous Year Papers (2007–2026) | GATE MT",
  description:
    "Browse and attempt previous-year GATE Metallurgical Engineering (MT) papers from 2007 to 2026.",
};

export default function PapersPage() {
  const papers = getPaperCatalog();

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
            <BreadcrumbPage>Previous Year Papers</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Previous Year Papers
        </h1>
        <p className="text-sm text-muted-foreground">
          GATE Metallurgical Engineering (MT) question papers from 2007 to 2026.
          Years with imported structured data can be attempted in full CBT mode.
        </p>
      </div>

      <PaperGrid papers={papers} />
    </main>
  );
}
