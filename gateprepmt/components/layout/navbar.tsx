"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Check,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Palette,
  Search,
  ShieldCheck,
  Sun,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { CommandPalette } from "@/components/layout/command-palette";
import { useAuth } from "@/components/auth/auth-provider";
import { useStreak } from "@/lib/streak-store";
import { scheduleStudySync } from "@/lib/study-sync";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/papers", label: "Previous Year Papers" },
  { href: "/questions", label: "Previous Year Questions" },
  { href: "/mock-tests", label: "Mock Tests" },
  { href: "/study", label: "Study" },
];

const THEME_EVENT = "gate-mt-theme-change";
type ThemePalette =
  | "forge"
  | "classic"
  | "obsidian"
  | "emerald"
  | "crimson"
  | "violet"
  | "nordic";

const THEME_CLASSES = [
  "theme-classic",
  "theme-obsidian",
  "theme-emerald",
  "theme-crimson",
  "theme-violet",
  "theme-nordic",
] as const;

const PALETTE_OPTIONS: Array<{
  id: ThemePalette;
  name: string;
  desc: string;
  swatchA: string;
  swatchB: string;
}> = [
  { id: "forge", name: "Forge & Steel", desc: "Academic blue & amber", swatchA: "#2563eb", swatchB: "#d97706" },
  { id: "obsidian", name: "Obsidian Glass", desc: "Pure OLED frosted black", swatchA: "#000000", swatchB: "#60a5fa" },
  { id: "emerald", name: "Emerald Crucible", desc: "Forest mint & gold", swatchA: "#059669", swatchB: "#f59e0b" },
  { id: "crimson", name: "Molten Crimson", desc: "Volcanic ruby & ember", swatchA: "#e11d48", swatchB: "#ea580c" },
  { id: "violet", name: "Quantum Violet", desc: "Midnight indigo glass", swatchA: "#7c3aed", swatchB: "#ec4899" },
  { id: "nordic", name: "Nordic Arctic", desc: "Glacier cyan & teal", swatchA: "#0284c7", swatchB: "#14b8a6" },
  { id: "classic", name: "Classic Slate", desc: "Minimal clinical slate", swatchA: "#1d4ed8", swatchB: "#64748b" },
];

function applyPaletteClasses(palette: ThemePalette) {
  const root = document.documentElement;
  for (const cls of THEME_CLASSES) {
    root.classList.toggle(cls, cls === `theme-${palette}`);
  }
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getDarkSnapshot(): boolean {
  return window.localStorage.getItem("gate_mt_theme") === "dark";
}

function getPaletteSnapshot(): ThemePalette {
  const saved = window.localStorage.getItem("gate_mt_palette");
  if (
    saved === "classic" ||
    saved === "obsidian" ||
    saved === "emerald" ||
    saved === "crimson" ||
    saved === "violet" ||
    saved === "nordic"
  ) {
    return saved;
  }
  return "forge";
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, signOut } = useAuth();
  const streak = useStreak();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const lastScrollYRef = useRef(0);

  const dark = useSyncExternalStore(subscribeTheme, getDarkSnapshot, () => false);
  const palette = useSyncExternalStore(
    subscribeTheme,
    getPaletteSnapshot,
    () => "forge" as ThemePalette
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    applyPaletteClasses(palette);
  }, [dark, palette]);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 36) {
        setHiddenOnScroll(false);
      } else if (delta > 6 && currentY > 72) {
        setHiddenOnScroll(true);
      } else if (delta < -6) {
        setHiddenOnScroll(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide site navbar inside active CBT test window to preserve authentic exam focus
  if (pathname?.endsWith("/test")) {
    return null;
  }

  const setDarkMode = (nextDark: boolean) => {
    window.localStorage.setItem("gate_mt_theme", nextDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", nextDark);
    if (!nextDark && palette === "obsidian") {
      window.localStorage.setItem("gate_mt_palette", "forge");
      document.documentElement.classList.remove("theme-obsidian");
    }
    window.dispatchEvent(new Event(THEME_EVENT));
    scheduleStudySync();
  };

  const setThemePalette = (nextPalette: ThemePalette) => {
    window.localStorage.setItem("gate_mt_palette", nextPalette);
    applyPaletteClasses(nextPalette);
    if (nextPalette === "obsidian") {
      window.localStorage.setItem("gate_mt_theme", "dark");
      document.documentElement.classList.add("dark");
    }
    window.dispatchEvent(new Event(THEME_EVENT));
    scheduleStudySync();
  };

  const displayName =
    profile?.full_name?.trim() || user?.email?.split("@")[0] || "Student";

  const isHidden = hiddenOnScroll && !mobileOpen && !cmdOpen;

  return (
    <>
      <header
        className={cn(
          "sticky top-3 z-40 px-3 sm:px-6 transition-all duration-300 ease-out",
          isHidden
            ? "-translate-y-[calc(100%+1rem)] opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        )}
      >
        <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-2 rounded-full border border-border/70 bg-card/75 px-3.5 shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-card/65 dark:border-white/10 dark:shadow-md sm:px-5">
          <div className="flex items-center gap-4 lg:gap-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-full pr-1 font-semibold tracking-tight text-foreground"
            >
              <Image
                src="/logo-mark.png"
                alt="GATE MT Logo"
                width={36}
                height={36}
                priority
                className="h-8 w-8 shrink-0 rounded-lg object-cover shadow-xs ring-1 ring-border/50"
              />
              <span className="whitespace-nowrap text-sm sm:text-base">GATE MT</span>
            </Link>

            <nav
              className="hidden items-center gap-1 md:flex"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-accent text-accent-foreground shadow-xs"
                        : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setCmdOpen(true)}
              className="hidden sm:inline-flex rounded-full border-border/70 bg-background/50 gap-2 text-muted-foreground hover:text-foreground"
              aria-label="Quick search"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="text-xs">Search</span>
              <kbd className="rounded-full border border-border bg-muted/80 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                Ctrl K
              </kbd>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setCmdOpen(true)}
              className="rounded-full sm:hidden"
              aria-label="Quick search"
            >
              <Search className="h-4 w-4" />
            </Button>

            <Link
              href={user ? "/profile" : "/questions"}
              title={
                streak.completedToday
                  ? `${streak.currentStreak}-day streak active (Done today!)`
                  : `${streak.currentStreak}-day streak · ${streak.todayPyqs}/${streak.pyqGoal} PYQs today`
              }
              aria-label={`${streak.currentStreak} day study streak`}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-semibold transition-all hover:scale-[1.03] sm:px-2.5",
                streak.completedToday
                  ? "border-copper/45 bg-copper/15 text-copper shadow-xs"
                  : streak.currentStreak > 0
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border/70 bg-muted/60 text-muted-foreground hover:text-foreground"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "text-xs leading-none",
                  !streak.completedToday && streak.currentStreak === 0 && "grayscale opacity-75"
                )}
              >
                🔥
              </span>
              <span className="font-mono tabular-nums">{streak.currentStreak}</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  aria-label="Appearance and theme settings"
                  title="Appearance & Theme"
                >
                  <Palette className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 rounded-2xl p-2">
                <div className="px-1 pb-2">
                  <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Appearance Mode
                  </div>
                  <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted/70 p-1">
                    <button
                      type="button"
                      onClick={() => setDarkMode(false)}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all cursor-pointer",
                        !dark
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Sun className="h-3.5 w-3.5" />
                      Light
                    </button>
                    <button
                      type="button"
                      onClick={() => setDarkMode(true)}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all cursor-pointer",
                        dark
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Moon className="h-3.5 w-3.5" />
                      Dark
                    </button>
                  </div>
                </div>

                <Separator className="my-1" />

                <div className="px-1.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Color Themes ({PALETTE_OPTIONS.length})
                </div>
                <div className="space-y-0.5">
                  {PALETTE_OPTIONS.map((opt) => (
                    <DropdownMenuItem
                      key={opt.id}
                      onClick={() => setThemePalette(opt.id)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl px-2 py-2 cursor-pointer",
                        palette === opt.id && "bg-accent/70"
                      )}
                    >
                      <span className="flex shrink-0 -space-x-1">
                        <span
                          className="h-3.5 w-3.5 rounded-full ring-2 ring-popover"
                          style={{ backgroundColor: opt.swatchA }}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full ring-2 ring-popover"
                          style={{ backgroundColor: opt.swatchB }}
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-foreground">
                          {opt.name}
                        </p>
                        <p className="truncate text-[10px] text-muted-foreground">
                          {opt.desc}
                        </p>
                      </div>
                      {palette === opt.id && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-border/70 bg-background/50 gap-1.5"
                  >
                    <User className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline max-w-28 truncate">
                      {displayName}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-xl">
                  <DropdownMenuItem onClick={() => router.push("/profile")}>
                    <User className="h-4 w-4" />
                    Student Profile
                  </DropdownMenuItem>
                  {profile?.role === "admin" && (
                    <DropdownMenuItem onClick={() => router.push("/admin")}>
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      Admin Console
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    onClick={async () => {
                      await signOut();
                      router.refresh();
                    }}
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-full border-border/70 bg-background/50"
              >
                <Link href="/login">
                  <LogIn className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              </Button>
            )}

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="rounded-full md:hidden"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2.5">
                    <Image
                      src="/logo-mark.png"
                      alt="GATE MT Logo"
                      width={28}
                      height={28}
                      className="h-7 w-7 shrink-0 rounded-md object-cover shadow-xs ring-1 ring-border/50"
                    />
                    GATE MT
                  </SheetTitle>
                </SheetHeader>

                <nav
                  className="flex flex-col gap-1 pt-2"
                  aria-label="Mobile navigation"
                >
                  {NAV_LINKS.map((item) => {
                    const active =
                      pathname === item.href ||
                      pathname?.startsWith(`${item.href}/`);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                          active
                            ? "bg-accent text-accent-foreground"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}

                  <Separator className="my-2" />

                  <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/40 px-3.5 py-2 text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-foreground">
                      <span aria-hidden="true">🔥</span>
                      {streak.currentStreak}-Day Streak
                    </span>
                    <span className="font-mono text-muted-foreground">
                      {streak.completedToday
                        ? "Done today"
                        : `${streak.todayPyqs}/${streak.pyqGoal} PYQs`}
                    </span>
                  </div>

                  <Link
                    href={user ? "/profile" : "/login"}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {user ? `Profile (${displayName})` : "Sign In"}
                  </Link>
                  {profile?.role === "admin" && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-primary hover:bg-muted"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Admin Console
                    </Link>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </>
  );
}
