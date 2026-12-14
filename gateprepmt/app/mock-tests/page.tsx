import Link from "next/link";
import { getMockCatalog, getMockCounts } from "@/lib/mocks";
import { MockCatalogClient } from "@/components/mocks/mock-catalog-client";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata = {
  title: "Mock Tests | GATE MT",
  description:
    "300 GATE Metallurgical Engineering (MT) mock tests: 150 full-length 65-question mocks, 100 subject-wise tests, and 50 topic mini-tests with verified answer keys and explanations.",
};

export default function MockTestsPage() {
  const mocks = getMockCatalog();
  const counts = getMockCounts();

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
            <BreadcrumbPage>Mock Tests</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-6 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Mock Test Series
          </h1>
          <Badge variant="info" className="font-mono">
            {counts.total} Tests Live
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          {counts.fullLength} full-length GATE MT papers (65 Qs / 100 Marks),{" "}
          {counts.subjectWise} subject-wise tests, and {counts.topicMini} focused topic mini-tests — all with verified answer keys and step-by-step solutions.
        </p>
      </div>

      <MockCatalogClient mocks={mocks} />
    </main>
  );
}
