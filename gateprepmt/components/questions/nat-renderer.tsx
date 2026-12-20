"use client";

import React, { useState } from "react";
import { Delete, Grid3X3 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NatRendererProps {
  questionId: string;
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  unit?: string;
}

const NUMERIC_INPUT_RE = /^-?\d*(?:\.\d*)?$/;

export function isValidNatValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed === "-" || trimmed === "." || trimmed === "-.") return false;
  return Number.isFinite(Number(trimmed));
}

export function NatRenderer({
  questionId,
  value,
  onChange,
  disabled = false,
  unit,
}: NatRendererProps) {
  const [keypadOpen, setKeypadOpen] = useState(false);
  const valid = isValidNatValue(value);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "" || NUMERIC_INPUT_RE.test(raw)) {
      onChange(raw);
    }
  };

  const applyKey = (key: string) => {
    if (disabled) return;
    if (key === "CLEAR") {
      onChange("");
      return;
    }
    if (key === "BACK") {
      onChange(value.slice(0, -1));
      return;
    }
    if (key === "+/-") {
      const next = value.startsWith("-") ? value.slice(1) : `-${value}`;
      if (next === "" || NUMERIC_INPUT_RE.test(next)) {
        onChange(next);
      }
      return;
    }
    const candidate = `${value}${key}`;
    if (NUMERIC_INPUT_RE.test(candidate)) {
      onChange(candidate);
    }
  };

  return (
    <div className="space-y-2.5 rounded-lg border border-border bg-muted/30 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={`${questionId}-nat`} className="text-sm font-medium">
          Numerical Answer (NAT)
        </Label>
        {!disabled && (
          <Button
            type="button"
            variant={keypadOpen ? "secondary" : "ghost"}
            size="sm"
            className="h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => setKeypadOpen((o) => !o)}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            {keypadOpen ? "Hide Keypad" : "Virtual Keypad"}
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2 max-w-xs">
        <Input
          id={`${questionId}-nat`}
          type="text"
          inputMode="decimal"
          value={value}
          disabled={disabled}
          onChange={handleInputChange}
          placeholder="Enter numerical value (e.g., -12.5)"
          className={cn(
            "font-mono text-base",
            !valid && "border-destructive focus-visible:ring-destructive"
          )}
        />
        {unit && (
          <span className="text-sm font-medium text-muted-foreground shrink-0">
            {unit}
          </span>
        )}
      </div>

      {keypadOpen && !disabled && (
        <div
          className="max-w-[240px] rounded-xl border border-border bg-card p-2.5 shadow-xs"
          aria-label="GATE virtual numeric keypad"
        >
          <div className="grid grid-cols-3 gap-1.5 font-mono text-sm">
            {["7", "8", "9", "4", "5", "6", "1", "2", "3", ".", "0", "+/-"].map(
              (k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => applyKey(k)}
                  className="h-9 rounded-lg border border-border bg-muted/50 font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground active:scale-95 cursor-pointer"
                >
                  {k}
                </button>
              )
            )}
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => applyKey("BACK")}
              className="flex h-8 items-center justify-center gap-1 rounded-lg border border-border bg-muted/50 font-medium text-foreground transition-colors hover:bg-accent cursor-pointer"
            >
              <Delete className="h-3.5 w-3.5" />
              Backspace
            </button>
            <button
              type="button"
              onClick={() => applyKey("CLEAR")}
              className="flex h-8 items-center justify-center rounded-lg border border-border bg-muted/50 font-medium text-destructive transition-colors hover:bg-destructive/10 cursor-pointer"
            >
              Clear All
            </button>
          </div>
        </div>
      )}

      {!valid ? (
        <p className="text-xs text-destructive">
          Please enter a complete valid number (integers, decimals, and negative values supported).
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter an integer or decimal value. Negative numbers are allowed.
        </p>
      )}
    </div>
  );
}
