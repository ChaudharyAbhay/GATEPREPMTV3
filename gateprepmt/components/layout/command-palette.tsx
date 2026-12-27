"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  BookOpen,
  ClipboardList,
  Compass,
  FileText,
  MonitorCheck,
  Search,
  Sigma,
  User,
  Users,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const SUBJECTS = [
  "Physical Metallurgy",
  "Thermodynamics & Rate Processes",
  "Extractive Metallurgy",
  "Mechanical Metallurgy",
  "Manufacturing Processes",
  "Engineering Mathematics",
  "General Aptitude",
];

const CBT_YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012];

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const navigate = (href: string) => {
    onOpenChange(false);
    setQuery("");
    router.push(href);
  };

  const trimmed = query.trim();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0 shadow-xl max-w-lg">
        <DialogTitle className="sr-only">Quick Navigation Search</DialogTitle>
        <Command className="flex h-full w-full flex-col overflow-hidden bg-popover text-popover-foreground">
          <div className="flex items-center border-b border-border px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <Command.Input
              value={query}
              onValueChange={setQuery}
              placeholder="Jump to a paper (2022), subject, or question ID..."
              className="flex h-11 w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 text-sm">
            <Command.Empty className="py-6 text-center text-xs text-muted-foreground">
              No matching pages, papers, or subjects.
            </Command.Empty>

            {trimmed.length >= 2 && (
              <Command.Group heading="Search Question Bank" className="px-1 py-1 text-xs font-medium text-muted-foreground">
                <Command.Item
                  value={`search-qb-${trimmed}`}
                  onSelect={() =>
                    navigate(`/questions?subject=all&q=${encodeURIComponent(trimmed)}`)
                  }
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                >
                  <Search className="h-4 w-4 text-primary" />
                  <span>
                    Search PYQs for <strong className="font-mono">{trimmed}</strong>
                  </span>
                </Command.Item>
              </Command.Group>
            )}

            <Command.Group heading="Sections" className="px-1 py-1 text-xs font-medium text-muted-foreground">
              <Command.Item
                onSelect={() => navigate("/papers")}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <FileText className="h-4 w-4 text-primary" />
                Previous Year Papers (2007–2026)
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/questions")}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <BookOpen className="h-4 w-4 text-primary" />
                Previous Year Questions (Subject Selector)
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/mock-tests")}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <ClipboardList className="h-4 w-4 text-primary" />
                Mock Tests
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/study")}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <Compass className="h-4 w-4 text-primary" />
                Study Library (6 Textbook Volumes · 76 Chapters)
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/cohort")}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <Users className="h-4 w-4 text-primary" />
                Cohort Progress Board
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/study/thermodynamics")}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <Sigma className="h-4 w-4 text-primary" />
                Metallurgical Thermodynamics (Gaskell)
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/profile")}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <User className="h-4 w-4 text-primary" />
                Student Profile
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Subjects" className="px-1 py-1 text-xs font-medium text-muted-foreground">
              {SUBJECTS.map((sub) => (
                <Command.Item
                  key={sub}
                  value={`subject ${sub}`}
                  onSelect={() =>
                    navigate(`/questions?subject=${encodeURIComponent(sub)}`)
                  }
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                >
                  <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                  {sub}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="CBT Papers" className="px-1 py-1 text-xs font-medium text-muted-foreground">
              {CBT_YEARS.map((yr) => (
                <Command.Item
                  key={yr}
                  value={`gate mt ${yr} paper cbt`}
                  onSelect={() => navigate(`/papers/${yr}/instructions`)}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                >
                  <MonitorCheck className="h-3.5 w-3.5 text-muted-foreground" />
                  GATE MT {yr} — Start CBT
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
