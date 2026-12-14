"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  const valid = isValidNatValue(value);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "" || NUMERIC_INPUT_RE.test(raw)) {
      onChange(raw);
    }
  };

  return (
    <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-4">
      <Label htmlFor={`${questionId}-nat`} className="text-sm font-medium">
        Numerical Answer (NAT)
      </Label>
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
