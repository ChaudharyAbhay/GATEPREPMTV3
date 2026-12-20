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
    default:
      "GATEPrepMT — GATE MT Previous Year Papers, Mock Tests & Study Hub",
    template: "%s",
  },
  description:
    "GATEPrepMT is an authentic GATE Metallurgical Engineering (MT) CBT practice platform featuring 2007–2026 previous-year papers, 300 mock tests, searchable PYQs, formula sheets, and interactive phase diagrams.",
  keywords: [
    "GATEPrepMT",
    "GATE Prep MT",
    "GATE MT",
    "GATE Metallurgical Engineering",
    "GATE MT previous year papers",
    "GATE MT mock tests",
    "GATE MT PYQ",
    "GATE Metallurgy study material",
    "GATE MT formula sheet",
    "Metallurgical Engineering CBT",
  ],
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "7sPSSEZJCJSXoEqc8xS-SV_a4_2pdmKkUN_SbEQtWPI",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: "GATEPrepMT",
    title: "GATEPrepMT — GATE MT Previous Year Papers, Mock Tests & Study Hub",
    description:
      "Practice GATE Metallurgical Engineering (MT) papers (2007–2026) in an authentic CBT simulator, take 300 mocks, and explore interactive metallurgy study trails.",
    type: "website",
    url: siteUrl,
    images: ["/logo-mark.png"],
  },
  twitter: {
    card: "summary",
    title: "GATEPrepMT — GATE MT Previous Year Papers & CBT Practice",
    description:
      "Authentic GATE Metallurgical Engineering (MT) CBT simulator, 300 mock tests, and searchable PYQ bank.",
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

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "GATEPrepMT",
      alternateName: ["GATE Prep MT", "GATE MT Platform"],
      url: siteUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/questions?subject=all&q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebApplication",
      name: "GATEPrepMT",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      url: siteUrl,
      description:
        "GATE Metallurgical Engineering (MT) previous-year CBT papers (2007–2026), 300 mock tests, searchable PYQ bank, and interactive metallurgy study trails.",
      author: {
        "@type": "Person",
        name: "Abhay Singh",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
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
