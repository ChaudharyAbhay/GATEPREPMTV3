import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { FormulasClient } from "@/components/study/formulas-client";

export const metadata = {
  title: "Formula & Constants Vault | Study Hub | GATE MT",
  description:
    "Searchable KaTeX formula sheets and physical constants across all 6 GATE Metallurgical Engineering subjects.",
};

export default function StudyFormulasPage() {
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
            <BreadcrumbPage>Formulas &amp; Constants</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Formula &amp; Constants Vault
        </h1>
        <p className="text-sm text-muted-foreground">
          High-yield GATE MT equations, variable conventions, and NAT unit-trap reminders across all 6 technical subjects.
        </p>
      </div>

      <FormulasClient />
    </main>
  );
}
