"use client";

import React, { useMemo } from "react";
import katex from "katex";
import { cn } from "@/lib/utils";

interface MathRendererProps {
  text: string;
  className?: string;
}

interface TextSegment {
  type: "text" | "inline-math" | "display-math";
  content: string;
}

const MATH_TOKEN_RE =
  /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\n])+\$)/g;
const SCRIPT_TOKEN_RE = /(\^\{[^}]+\}|_\{[^}]+\})/g;

function tokenizeMath(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(MATH_TOKEN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      segments.push({ type: "text", content: input.slice(lastIndex, idx) });
    }
    const token = match[0];
    if (token.startsWith("$$") && token.endsWith("$$")) {
      segments.push({
        type: "display-math",
        content: token.slice(2, -2).trim(),
      });
    } else if (token.startsWith("\\[") && token.endsWith("\\]")) {
      segments.push({
        type: "display-math",
        content: token.slice(2, -2).trim(),
      });
    } else if (token.startsWith("\\(") && token.endsWith("\\)")) {
      segments.push({
        type: "inline-math",
        content: token.slice(2, -2).trim(),
      });
    } else if (token.startsWith("$") && token.endsWith("$")) {
      segments.push({
        type: "inline-math",
        content: token.slice(1, -1).trim(),
      });
    }
    lastIndex = idx + token.length;
  }

  if (lastIndex < input.length) {
    segments.push({ type: "text", content: input.slice(lastIndex) });
  }

  return segments;
}

function renderPlainTextWithScripts(text: string, keyPrefix: string) {
  const parts = text.split(SCRIPT_TOKEN_RE);
  return parts.map((part, idx) => {
    if (part.startsWith("^{") && part.endsWith("}")) {
      return (
        <sup key={`${keyPrefix}-sup-${idx}`} className="text-[0.75em]">
          {part.slice(2, -1)}
        </sup>
      );
    }
    if (part.startsWith("_{") && part.endsWith("}")) {
      return (
        <sub key={`${keyPrefix}-sub-${idx}`} className="text-[0.75em]">
          {part.slice(2, -1)}
        </sub>
      );
    }
    return (
      <span key={`${keyPrefix}-txt-${idx}`} className="whitespace-pre-wrap break-words">
        {part}
      </span>
    );
  });
}

export function MathRenderer({ text, className }: MathRendererProps) {
  const rendered = useMemo(() => {
    const segments = tokenizeMath(text);
    return segments.map((seg, idx) => {
      if (seg.type === "text") {
        return (
          <React.Fragment key={idx}>
            {renderPlainTextWithScripts(seg.content, `seg-${idx}`)}
          </React.Fragment>
        );
      }

      const displayMode = seg.type === "display-math";
      const html = katex.renderToString(seg.content, {
        displayMode,
        throwOnError: false,
        strict: false,
      });

      if (displayMode) {
        return (
          <span
            key={idx}
            className="my-2 block overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }

      return (
        <span
          key={idx}
          className="inline-block align-middle"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    });
  }, [text]);

  return (
    <div className={cn("leading-relaxed text-foreground", className)}>
      {rendered}
    </div>
  );
}
