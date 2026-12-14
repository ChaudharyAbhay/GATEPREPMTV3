import { getAllImportedQuestions } from "@/lib/data";
import { ProfileClient } from "@/components/auth/profile-client";

export const metadata = {
  title: "Student Profile | GATE MT",
  description:
    "Manage your GATE MT student profile and view synced PYQ progress.",
};

export default function ProfilePage() {
  const questions = getAllImportedQuestions();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
      <ProfileClient questions={questions} />
    </main>
  );
}
