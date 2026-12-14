"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();

  if (pathname?.endsWith("/test")) {
    return null;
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
              Contributors:{" "}
              <span className="font-medium text-foreground">Abhay Singh</span>{" "}
              &amp;{" "}
              <span className="font-medium text-foreground">Arpit Mishra</span>
            </p>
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
