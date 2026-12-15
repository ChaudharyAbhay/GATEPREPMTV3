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
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/papers", label: "Previous Year Papers" },
  { href: "/questions", label: "Previous Year Questions" },
  { href: "/mock-tests", label: "Mock Tests" },
  { href: "/study", label: "Study" },
];

const THEME_EVENT = "gate-mt-theme-change";
type ThemePalette = "forge" | "classic" | "obsidian";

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
  if (saved === "classic" || saved === "obsidian") return saved;
  return "forge";
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, signOut } = useAuth();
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
    document.documentElement.classList.toggle(
      "theme-classic",
      palette === "classic"
    );
    document.documentElement.classList.toggle(
      "theme-obsidian",
      palette === "obsidian"
    );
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
  };

  const setThemePalette = (nextPalette: ThemePalette) => {
    window.localStorage.setItem("gate_mt_palette", nextPalette);
    document.documentElement.classList.toggle(
      "theme-classic",
      nextPalette === "classic"
    );
    document.documentElement.classList.toggle(
      "theme-obsidian",
      nextPalette === "obsidian"
    );
    if (nextPalette === "obsidian") {
      window.localStorage.setItem("gate_mt_theme", "dark");
      document.documentElement.classList.add("dark");
    }
    window.dispatchEvent(new Event(THEME_EVENT));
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
              <span className="text-sm sm:text-base">GATE MT</span>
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
                      "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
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

          <div className="flex items-center gap-1.5">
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
              <DropdownMenuContent align="end" className="w-52 rounded-xl">
                <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Color Mode
                </div>
                <DropdownMenuItem onClick={() => setDarkMode(false)}>
                  <Sun className="h-4 w-4" />
                  <span className="flex-1">Light Mode</span>
                  {!dark && <Check className="h-3.5 w-3.5 text-primary" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDarkMode(true)}>
                  <Moon className="h-4 w-4" />
                  <span className="flex-1">Dark Mode</span>
                  {dark && <Check className="h-3.5 w-3.5 text-primary" />}
                </DropdownMenuItem>

                <Separator className="my-1" />

                <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Theme Style
                </div>
                <DropdownMenuItem onClick={() => setThemePalette("forge")}>
                  <span className="h-3 w-3 rounded-full bg-amber-500 ring-1 ring-border" />
                  <span className="flex-1">Forge &amp; Steel</span>
                  {palette === "forge" && (
                    <Check className="h-3.5 w-3.5 text-primary" />
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setThemePalette("classic")}>
                  <span className="h-3 w-3 rounded-full bg-blue-600 ring-1 ring-border" />
                  <span className="flex-1">Classic Slate</span>
                  {palette === "classic" && (
                    <Check className="h-3.5 w-3.5 text-primary" />
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setThemePalette("obsidian")}>
                  <span className="h-3 w-3 rounded-full bg-black ring-1 ring-white/40" />
                  <span className="flex-1">Obsidian Glass</span>
                  {palette === "obsidian" && (
                    <Check className="h-3.5 w-3.5 text-primary" />
                  )}
                </DropdownMenuItem>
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

                  <Link
                    href={user ? "/profile" : "/login"}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {user ? `Profile (${displayName})` : "Sign In"}
                  </Link>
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
