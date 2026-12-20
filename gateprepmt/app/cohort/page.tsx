import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { CohortTableClient } from "@/components/cohort/cohort-table-client";

export const metadata = {
  title: "Cohort Progress Board | GATE MT",
  description:
    "View tabular student progress across GATE Metallurgical Engineering aspirants: PYQs attempted, papers completed, best GATE scores, and daily streaks.",
};

export default function CohortPage() {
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
            <BreadcrumbPage>Cohort Board</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <CohortTableClient />
    </main>
  );
}
