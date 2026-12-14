import Link from "next/link";
import { getAllImportedQuestions } from "@/lib/data";
import { ProfileClient } from "@/components/auth/profile-client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata = {
  title: "Student Profile | GATE MT",
  description:
    "Manage your GATE MT student profile and view synced PYQ progress.",
};

export default function ProfilePage() {
  const questions = getAllImportedQuestions();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Student Profile</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ProfileClient questions={questions} />
    </main>
  );
}
