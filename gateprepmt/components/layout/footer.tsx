"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { GitCommitHorizontal } from "lucide-react";

const LAST_PATCH_SHA = process.env.NEXT_PUBLIC_LAST_PATCH_SHA ?? "";
const LAST_PATCH_MSG = process.env.NEXT_PUBLIC_LAST_PATCH_MSG ?? "";
const LAST_PATCH_DATE = process.env.NEXT_PUBLIC_LAST_PATCH_DATE ?? "";

function formatPatchDate(iso: string): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsed);
}

function LastPatchBadge({ compact = false }: { compact?: boolean }) {
  if (!LAST_PATCH_SHA && !LAST_PATCH_MSG) return null;
  const dateLabel = formatPatchDate(LAST_PATCH_DATE);
  const commitUrl = LAST_PATCH_SHA
    ? `https://github.com/ChaudharyAbhay/GATEPREPMTV3/commit/${LAST_PATCH_SHA}`
    : null;

  return (
    <div
      className={
        compact
          ? "flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground"
          : "flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground sm:justify-end"
      }
    >
      <span className="inline-flex items-center gap-1 text-muted-foreground/80">
        <GitCommitHorizontal className="h-3.5 w-3.5 text-primary/80" />
        <span>Last Patch:</span>
      </span>
      {commitUrl && (
        <a
          href={commitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          title={LAST_PATCH_MSG || `Commit ${LAST_PATCH_SHA}`}
        >
          {LAST_PATCH_SHA}
        </a>
      )}
      {!compact && LAST_PATCH_MSG && (
        <span
          className="max-w-[260px] truncate text-muted-foreground sm:max-w-[320px]"
          title={LAST_PATCH_MSG}
        >
          {LAST_PATCH_MSG}
        </span>
      )}
      {dateLabel && (
        <>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span>{dateLabel}</span>
        </>
      )}
    </div>
  );
}

const FOOTER_COLUMNS = [
  {
    title: "Practice",
    items: [
      { label: "Previous Year Papers", href: "/papers" },
      { label: "Question Bank", href: "/questions" },
      { label: "Mock Tests", href: "/mock-tests" },
      { label: "Mistake Notebook", href: "/questions?subject=all&progress=incorrect" },
    ],
  },
  {
    title: "Core Subjects",
    items: [
      {
        label: "Thermodynamics",
        href: "/questions?subject=Thermodynamics+%26+Rate+Processes",
      },
      {
        label: "Physical Metallurgy",
        href: "/questions?subject=Physical+Metallurgy",
      },
      {
        label: "Extractive Metallurgy",
        href: "/questions?subject=Extractive+Metallurgy",
      },
      {
        label: "Mechanical Metallurgy",
        href: "/questions?subject=Mechanical+Metallurgy",
      },
    ],
  },
  {
    title: "Platform",
    items: [
      { label: "Study Hub", href: "/study" },
      { label: "Student Profile", href: "/profile" },
      {
        label: "Bookmarked PYQs",
        href: "/questions?subject=all&progress=bookmarked",
      },
      { label: "Sign In & Sync", href: "/login" },
    ],
  },
];

function LandingFooter() {
  return (
    <footer className="border-t border-border/80 bg-card text-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Upper editorial directory */}
        <div className="grid grid-cols-1 gap-12 pt-16 pb-14 md:grid-cols-12 md:items-start md:gap-8">
          <div className="space-y-3 md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground/80">
              GATE · Metallurgical Engineering
            </p>
            <h2 className="text-4xl font-semibold leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
              GATEPrep<span className="text-primary">MT</span>
            </h2>
            <p className="flex items-center gap-3 pt-1 text-base text-muted-foreground sm:text-lg">
              <span
                aria-hidden="true"
                className="inline-block h-px w-7 bg-primary/60"
              />
              <span>
                <span className="font-light">by </span>
                <span className="font-medium text-foreground">Abhay Singh</span>
              </span>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 md:col-span-7 md:justify-self-end"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground/75">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-[15px]">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Architectural crystal-lattice dot divider */}
        <div
          aria-hidden="true"
          className="h-10 w-full opacity-35 [background-image:radial-gradient(circle,var(--muted-foreground)_1px,transparent_1px)] [background-size:18px_12px] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        />

        {/* Lower brand mark & credits bar */}
        <div className="flex flex-col justify-between gap-6 pt-8 pb-10 sm:flex-row sm:items-end">
          <Link
            href="/"
            className="group inline-flex items-center gap-3.5 focus-visible:outline-none"
          >
            <Image
              src="/logo-mark.png"
              alt="GATE MT Logo"
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-xs ring-1 ring-border/70 transition-transform duration-150 group-hover:scale-[1.03]"
            />
            <span className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              GATE MT
            </span>
          </Link>

          <div className="flex flex-col items-start gap-2 text-xs text-muted-foreground sm:items-end">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <span>© 2026 GATE MT. Archive 2007–2026 · 300 Mock Tests.</span>
              <div className="flex items-center gap-4">
                <Link
                  href="/papers"
                  className="transition-colors hover:text-foreground"
                >
                  Papers
                </Link>
                <Link
                  href="/questions"
                  className="transition-colors hover:text-foreground"
                >
                  Questions
                </Link>
                <Link
                  href="/mock-tests"
                  className="transition-colors hover:text-foreground"
                >
                  Mock Tests
                </Link>
              </div>
            </div>

            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>
                Creator:{" "}
                <span className="font-medium text-foreground">Abhay Singh</span>
              </span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span>
                Contributor:{" "}
                <span className="font-medium text-foreground">Arpit Mishra</span>
              </span>
            </p>
            <LastPatchBadge />
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Footer() {
  const pathname = usePathname();

  if (pathname?.endsWith("/test")) {
    return null;
  }

  if (pathname === "/") {
    return <LandingFooter />;
  }

  return (
    <footer className="border-t border-border bg-card py-6 text-xs text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-start gap-3">
          <Image
            src="/logo-mark.png"
            alt="GATE MT Logo"
            width={32}
            height={32}
            className="mt-0.5 h-8 w-8 shrink-0 rounded-lg object-cover shadow-xs ring-1 ring-border/50"
          />
          <div className="space-y-1">
            <p>
              GATE MT Practice Platform — Metallurgical Engineering Previous Year Papers &amp; CBT Simulator (2007–2026).
            </p>
            <p>
              Creator:{" "}
              <span className="font-medium text-foreground">Abhay Singh</span>{" "}
              · Contributor:{" "}
              <span className="font-medium text-foreground">Arpit Mishra</span>
            </p>
            <LastPatchBadge compact />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link href="/papers" className="hover:text-foreground transition-colors">
            Previous Year Papers
          </Link>
          <Link href="/questions" className="hover:text-foreground transition-colors">
            Previous Year Questions
          </Link>
          <Link href="/mock-tests" className="hover:text-foreground transition-colors">
            Mock Tests
          </Link>
        </div>
      </div>
    </footer>
  );
}
