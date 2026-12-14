"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, CheckCircle2, LogIn, Mail, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth/auth-provider";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { configured, user } = useAuth();

  const nextParam = searchParams.get("next") ?? "/questions";
  const nextPath = nextParam.startsWith("/") ? nextParam : "/questions";
  const urlError = searchParams.get("error");

  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(urlError);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  if (user) {
    return (
      <Card className="mx-auto w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-xl">Already Signed In</CardTitle>
          <CardDescription>
            Signed in as <span className="font-medium text-foreground">{user.email}</span>
          </CardDescription>
        </CardHeader>
        <CardFooter className="flex gap-2">
          <Button asChild>
            <Link href="/profile">Open Student Profile</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/questions">Practice Questions</Link>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase environment variables are not configured yet.");
      return;
    }

    setBusy(true);
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (error) {
      setErrorMsg(error.message);
      setBusy(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase environment variables are not configured yet.");
      return;
    }

    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    router.push(nextPath);
    router.refresh();
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase environment variables are not configured yet.");
      return;
    }

    setBusy(true);
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: {
          full_name: fullName.trim() || email.split("@")[0],
        },
      },
    });
    setBusy(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    if (data.session) {
      router.push(nextPath);
      router.refresh();
    } else {
      setInfoMsg(
        "Account created! Check your email inbox for the confirmation link to complete sign-in."
      );
    }
  };

  return (
    <Card className="mx-auto w-full max-w-md shadow-xs">
      <CardHeader className="space-y-1.5">
        <CardTitle className="text-xl">Student Account</CardTitle>
        <CardDescription>
          Sign in to sync your subject-wise GATE MT question progress across devices.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {!configured && (
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium">Supabase Not Configured Yet</p>
              <p>
                Add <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
                <code className="font-mono">.env.local</code> (or Vercel Environment Variables) and run{" "}
                <code className="font-mono">supabase/schema.sql</code> to enable login.
              </p>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
            {errorMsg}
          </div>
        )}

        {infoMsg && (
          <div className="flex items-start gap-2 rounded-md border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{infoMsg}</span>
          </div>
        )}

        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!configured || busy}
          onClick={handleGoogleLogin}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
          >
            <path
              fill="currentColor"
              d="M21.35 11.1H12v2.98h5.35c-.23 1.48-1.73 4.35-5.35 4.35-3.22 0-5.85-2.67-5.85-5.95s2.63-5.95 5.85-5.95c1.83 0 3.06.78 3.76 1.45l2.56-2.48C16.69 3.96 14.56 3 12 3 6.97 3 2.9 7.08 2.9 12.1S6.97 21.2 12 21.2c6.94 0 9.15-4.88 9.15-7.4 0-.5-.05-.88-.12-1.26Z"
            />
          </svg>
          Continue with Google
        </Button>

        <div className="relative flex items-center justify-center">
          <Separator />
          <span className="absolute bg-card px-2.5 text-[11px] uppercase tracking-wider text-muted-foreground">
            Or with email
          </span>
        </div>

        <Tabs
          value={tab}
          onValueChange={(v) => {
            setTab(v as "signin" | "signup");
            setErrorMsg(null);
            setInfoMsg(null);
          }}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Create Account</TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="pt-3">
            <form onSubmit={handleEmailSignIn} className="space-y-3.5">
              <div className="space-y-1.5">
                <Label htmlFor="signin-email">Email</Label>
                <Input
                  id="signin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  disabled={!configured || busy}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="signin-password">Password</Label>
                <Input
                  id="signin-password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  disabled={!configured || busy}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={!configured || busy}
              >
                <LogIn className="h-4 w-4" />
                {busy ? "Signing in..." : "Sign In with Email"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup" className="pt-3">
            <form onSubmit={handleEmailSignUp} className="space-y-3.5">
              <div className="space-y-1.5">
                <Label htmlFor="signup-name">Full Name</Label>
                <Input
                  id="signup-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  disabled={!configured || busy}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  disabled={!configured || busy}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  disabled={!configured || busy}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={!configured || busy}
              >
                <UserPlus className="h-4 w-4" />
                {busy ? "Creating account..." : "Create Account"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>

      <CardFooter className="justify-between border-t border-border pt-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Mail className="h-3.5 w-3.5" />
          Minimal cloud sync (&lt;500 MB)
        </span>
        <Link href="/questions" className="text-primary hover:underline">
          Continue as guest →
        </Link>
      </CardFooter>
    </Card>
  );
}
