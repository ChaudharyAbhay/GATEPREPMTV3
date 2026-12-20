import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AdminConsoleClient } from "@/components/admin/admin-console-client";
import { getAllImportedQuestions } from "@/lib/data";

export const metadata = {
  title: "Admin Console | GATE MT",
  description:
    "Administrator dashboard for monitoring cohort PYQ progress, paper attempts, streaks, and managing user roles.",
};

export default function AdminPage() {
  const questionMeta = getAllImportedQuestions().map((q) => ({
    id: q.id,
    year: q.year,
    number: q.number,
    subject: q.subject,
    topic: q.topic,
  }));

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
            <BreadcrumbPage>Admin Console</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <AdminConsoleClient questionMeta={questionMeta} />
    </main>
  );
}
