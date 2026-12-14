"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  MonitorCheck,
  User,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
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

function GoogleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { configured, user } = useAuth();

  const nextParam = searchParams.get("next") ?? "/questions";
  const nextPath = nextParam.startsWith("/") ? nextParam : "/questions";
  const urlError = searchParams.get("error");

  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [resetMode, setResetMode] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(urlError);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  if (user) {
    return (
      <Card className="mx-auto w-full max-w-md shadow-xs">
        <CardHeader>
          <CardTitle className="text-xl">Already Signed In</CardTitle>
          <CardDescription>
            Signed in as{" "}
            <span className="font-medium text-foreground">{user.email}</span>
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

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase environment variables are not configured yet.");
      return;
    }

    setBusy(true);
    const redirectTo = `${window.location.origin}/auth/callback?next=/profile`;
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });
    setBusy(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setInfoMsg(
      "Password reset link sent! Check your email inbox to set a new password."
    );
  };

  return (
    <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-xl border border-border bg-card shadow-sm md:grid-cols-12">
      {/* Left Context Panel */}
      <div className="flex flex-col justify-between border-b border-border bg-muted/35 p-6 sm:p-8 md:col-span-5 md:border-b-0 md:border-r">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-mark.png"
              alt="GATE MT Logo"
              width={44}
              height={44}
              priority
              className="h-11 w-11 shrink-0 rounded-xl object-cover shadow-xs ring-1 ring-border/50"
            />
            <div>
              <p className="text-sm font-semibold tracking-tight text-foreground">
                GATE MT
              </p>
              <p className="text-[11px] text-muted-foreground">
                Metallurgical Engineering
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {tab === "signin"
                ? "Welcome back"
                : "Create your student account"}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {tab === "signin"
                ? "Sign in to pick up right where you left off across all GATE MT subjects."
                : "Start tracking your subject-wise PYQ completion and target exam year."}
            </p>
          </div>

          <ul className="space-y-3.5 pt-1 text-xs text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
                <BarChart3 className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="font-medium text-foreground">
                  Subject &amp; Topic Progress
                </p>
                <p className="mt-0.5 leading-relaxed">
                  Track solved, attempted, and remaining PYQs across every syllabus area.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
                <MonitorCheck className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="font-medium text-foreground">
                  Cross-Device Sync
                </p>
                <p className="mt-0.5 leading-relaxed">
                  Access your preparation progress seamlessly from laptop or mobile.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
                <UserCheck className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="font-medium text-foreground">
                  Student Profile
                </p>
                <p className="mt-0.5 leading-relaxed">
                  Set your target GATE year and manage your practice overview.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="mt-6 hidden items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground md:flex">
          <span>Prefer browsing first?</span>
          <Link
            href="/questions"
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            Continue as guest
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Right Auth Form Panel */}
      <div className="p-6 sm:p-8 md:col-span-7">
        <div className="mx-auto max-w-sm space-y-5">
          {!configured && (
            <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="space-y-1">
                <p className="font-medium">Authentication Not Configured Yet</p>
                <p>
                  Add your Supabase URL and public key to{" "}
                  <code className="font-mono">.env.local</code> or Vercel Environment Variables to enable sign-in.
                </p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
              {errorMsg}
            </div>
          )}

          {infoMsg && (
            <div className="flex items-start gap-2 rounded-md border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{infoMsg}</span>
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            className="h-10 w-full gap-2.5 font-medium"
            disabled={!configured || busy}
            onClick={handleGoogleLogin}
          >
            <GoogleLogo />
            Continue with Google
          </Button>

          <div className="relative flex items-center justify-center">
            <Separator />
            <span className="absolute bg-card px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Or continue with email
            </span>
          </div>

          <Tabs
            value={tab}
            onValueChange={(v) => {
              setTab(v as "signin" | "signup");
              setResetMode(false);
              setErrorMsg(null);
              setInfoMsg(null);
            }}
          >
            <TabsList className="grid h-10 w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Create Account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="pt-4">
              {resetMode ? (
                <form onSubmit={handlePasswordReset} className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      Reset your password
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Enter your account email and we will send you a password reset link.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="reset-email">Email address</Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="reset-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="h-10 pl-9"
                        disabled={!configured || busy}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="h-10 w-full"
                    disabled={!configured || busy}
                  >
                    {busy ? "Sending reset link..." : "Send Reset Link"}
                  </Button>

                  <button
                    type="button"
                    onClick={() => {
                      setResetMode(false);
                      setErrorMsg(null);
                      setInfoMsg(null);
                    }}
                    className="w-full text-center text-xs font-medium text-primary hover:underline cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </form>
              ) : (
                <form onSubmit={handleEmailSignIn} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="signin-email">Email address</Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signin-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="h-10 pl-9"
                        disabled={!configured || busy}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="signin-password">Password</Label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetMode(true);
                          setErrorMsg(null);
                          setInfoMsg(null);
                        }}
                        className="text-xs font-medium text-primary hover:underline cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signin-password"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="h-10 pl-9 pr-10"
                        disabled={!configured || busy}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground cursor-pointer"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="h-10 w-full"
                    disabled={!configured || busy}
                  >
                    <LogIn className="h-4 w-4" />
                    {busy ? "Signing in..." : "Sign In"}
                  </Button>
                </form>
              )}
            </TabsContent>

            <TabsContent value="signup" className="pt-4">
              <form onSubmit={handleEmailSignUp} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="signup-name">Full name</Label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signup-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="h-10 pl-9"
                      disabled={!configured || busy}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="signup-email">Email address</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signup-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-10 pl-9"
                      disabled={!configured || busy}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="h-10 pl-9 pr-10"
                      disabled={!configured || busy}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-3 text-muted-foreground hover:text-foreground cursor-pointer"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="h-10 w-full"
                  disabled={!configured || busy}
                >
                  <UserPlus className="h-4 w-4" />
                  {busy ? "Creating account..." : "Create Account"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="flex items-center justify-center border-t border-border pt-4 text-xs text-muted-foreground md:hidden">
            <Link
              href="/questions"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              Continue as guest
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
