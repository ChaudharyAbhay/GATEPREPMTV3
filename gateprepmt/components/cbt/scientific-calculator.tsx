"use client";

import React, { useState } from "react";
import { Calculator, Copy, Delete } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type BinaryOp = "+" | "-" | "*" | "/" | "^";

interface ScientificCalculatorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function formatCalcNumber(val: number): string {
  if (!Number.isFinite(val)) return "Error";
  const rounded = Number(val.toPrecision(12));
  return String(rounded);
}

function applyBinaryOp(a: number, b: number, op: BinaryOp): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? NaN : a / b;
    case "^":
      return Math.pow(a, b);
  }
}

export function ScientificCalculator({
  open,
  onOpenChange,
}: ScientificCalculatorProps) {
  const [display, setDisplay] = useState("0");
  const [stored, setStored] = useState<number | null>(null);
  const [pendingOp, setPendingOp] = useState<BinaryOp | null>(null);
  const [resetNext, setResetNext] = useState(false);
  const [degMode, setDegMode] = useState(true);
  const [memory, setMemory] = useState(0);

  const currentNum = Number(display);

  const inputDigit = (d: string) => {
    if (display === "Error" || resetNext) {
      setDisplay(d === "." ? "0." : d);
      setResetNext(false);
      return;
    }
    if (d === "." && display.includes(".")) return;
    if (display === "0" && d !== ".") {
      setDisplay(d);
    } else {
      setDisplay(display + d);
    }
  };

  const handleOperator = (nextOp: BinaryOp) => {
    if (display === "Error") return;
    if (stored !== null && pendingOp && !resetNext) {
      const res = applyBinaryOp(stored, currentNum, pendingOp);
      setDisplay(formatCalcNumber(res));
      setStored(Number.isFinite(res) ? res : null);
    } else {
      setStored(currentNum);
    }
    setPendingOp(nextOp);
    setResetNext(true);
  };

  const handleEquals = () => {
    if (stored === null || !pendingOp || display === "Error") return;
    const res = applyBinaryOp(stored, currentNum, pendingOp);
    setDisplay(formatCalcNumber(res));
    setStored(null);
    setPendingOp(null);
    setResetNext(true);
  };

  const handleUnary = (fn: (x: number) => number) => {
    if (display === "Error") return;
    const res = fn(currentNum);
    setDisplay(formatCalcNumber(res));
    setResetNext(true);
  };

  const toRadians = (x: number) => (degMode ? (x * Math.PI) / 180 : x);
  const fromRadians = (x: number) => (degMode ? (x * 180) / Math.PI : x);

  const handleBackspace = () => {
    if (resetNext || display === "Error") {
      setDisplay("0");
      setResetNext(false);
      return;
    }
    if (display.length <= 1 || (display.length === 2 && display.startsWith("-"))) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setStored(null);
    setPendingOp(null);
    setResetNext(false);
  };

  const handleCopy = async () => {
    if (display === "Error") return;
    try {
      await navigator.clipboard.writeText(display);
      toast.success(`Copied ${display}`);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-5">
        <DialogHeader className="flex flex-row items-center justify-between pr-8">
          <DialogTitle className="flex items-center gap-2 text-base">
            <Calculator className="h-4 w-4 text-primary" />
            GATE Scientific Calculator
          </DialogTitle>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant={degMode ? "default" : "outline"}
              className="h-7 px-2 text-xs"
              onClick={() => setDegMode(true)}
            >
              Deg
            </Button>
            <Button
              type="button"
              size="sm"
              variant={!degMode ? "default" : "outline"}
              className="h-7 px-2 text-xs"
              onClick={() => setDegMode(false)}
            >
              Rad
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-3">
          <div className="rounded-lg border border-border bg-muted/60 p-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground min-h-4">
              <span>
                {stored !== null && pendingOp ? `${formatCalcNumber(stored)} ${pendingOp}` : ""}
              </span>
              <span>{memory !== 0 ? `M=${formatCalcNumber(memory)}` : ""}</span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <div className="overflow-x-auto font-mono text-2xl font-semibold text-foreground tabular-nums">
                {display}
              </div>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-8 w-8 shrink-0"
                onClick={handleCopy}
                title="Copy result"
                aria-label="Copy calculator result"
              >
                <Copy className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5 font-mono text-xs">
            <Button type="button" variant="outline" size="sm" onClick={() => setMemory(0)}>
              MC
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setDisplay(formatCalcNumber(memory));
                setResetNext(true);
              }}
            >
              MR
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => Number.isFinite(currentNum) && setMemory((m) => m + currentNum)}
            >
              M+
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => Number.isFinite(currentNum) && setMemory((m) => m - currentNum)}
            >
              M-
            </Button>
            <Button type="button" variant="destructive" size="sm" onClick={handleClear}>
              C
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => Math.sin(toRadians(x)))}
            >
              sin
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => Math.cos(toRadians(x)))}
            >
              cos
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => Math.tan(toRadians(x)))}
            >
              tan
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => Math.log(x))}
            >
              ln
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => Math.log10(x))}
            >
              log
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => fromRadians(Math.asin(x)))}
            >
              asin
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => fromRadians(Math.acos(x)))}
            >
              acos
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => fromRadians(Math.atan(x)))}
            >
              atan
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => Math.exp(x))}
            >
              e^x
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => Math.pow(10, x))}
            >
              10^x
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => x * x)}
            >
              x²
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => Math.sqrt(x))}
            >
              √x
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => (x === 0 ? NaN : 1 / x))}
            >
              1/x
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleOperator("^")}
            >
              x^y
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleBackspace}
              aria-label="Backspace"
            >
              <Delete className="h-3.5 w-3.5" />
            </Button>

            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("7")}>
              7
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("8")}>
              8
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("9")}>
              9
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleOperator("/")}
            >
              ÷
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setDisplay(formatCalcNumber(Math.PI));
                setResetNext(true);
              }}
            >
              π
            </Button>

            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("4")}>
              4
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("5")}>
              5
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("6")}>
              6
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleOperator("*")}
            >
              ×
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setDisplay(formatCalcNumber(Math.E));
                setResetNext(true);
              }}
            >
              e
            </Button>

            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("1")}>
              1
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("2")}>
              2
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit("3")}>
              3
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleOperator("-")}
            >
              −
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleUnary((x) => -x)}
            >
              +/−
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="col-span-2"
              onClick={() => inputDigit("0")}
            >
              0
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => inputDigit(".")}>
              .
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleOperator("+")}
            >
              +
            </Button>
            <Button type="button" size="sm" onClick={handleEquals}>
              =
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
