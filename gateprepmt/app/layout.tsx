import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AuthProvider } from "@/components/auth/auth-provider";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { getSiteUrl } from "@/lib/site-url";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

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
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "GATEPrepMT",
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0e14" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var d=localStorage.getItem('gate_mt_theme')==='dark';var p=localStorage.getItem('gate_mt_palette')||'forge';var r=document.documentElement;r.classList.toggle('dark',d);['classic','obsidian','emerald','crimson','violet','nordic'].forEach(function(t){r.classList.toggle('theme-'+t,p===t);});}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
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
            <ServiceWorkerRegister />
          </TooltipProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
