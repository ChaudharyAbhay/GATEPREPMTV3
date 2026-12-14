import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Sign In | GATE MT",
  description:
    "Sign in via Email or Google to sync your GATE Metallurgical Engineering progress.",
};

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-12 sm:px-6">
      <Suspense fallback={<Skeleton className="h-[480px] w-full max-w-4xl rounded-xl" />}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
