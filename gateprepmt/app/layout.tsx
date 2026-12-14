import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AuthProvider } from "@/components/auth/auth-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GATE MT — Previous Year Papers & CBT Practice Platform",
    template: "%s",
  },
  description:
    "Authentic GATE Metallurgical Engineering (MT) Computer Based Test (CBT) practice platform with previous-year papers (2007–2026) and searchable question bank.",
  openGraph: {
    title: "GATE MT — Previous Year Papers & CBT Practice Platform",
    description:
      "Practice GATE Metallurgical Engineering (MT) papers (2007–2026) in an authentic CBT simulator and track subject-wise PYQ progress.",
    type: "website",
    images: ["/logo-mark.png"],
  },
  twitter: {
    card: "summary",
    title: "GATE MT — Previous Year Papers & CBT Practice Platform",
    description:
      "Authentic GATE Metallurgical Engineering (MT) CBT simulator and subject-wise PYQ bank.",
    images: ["/logo-mark.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AuthProvider>
          <TooltipProvider delayDuration={200}>
            <Suspense fallback={<div className="h-14 border-b border-border bg-card" />}>
              <Navbar />
            </Suspense>
            <div className="flex-1 flex flex-col">{children}</div>
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
