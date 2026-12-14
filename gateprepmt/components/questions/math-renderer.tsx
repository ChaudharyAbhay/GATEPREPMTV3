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

function renderInlineSegments(text: string, keyPrefix: string) {
  const segments = tokenizeMath(text);
  return segments.map((seg, idx) => {
    if (seg.type === "text") {
      return (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          {renderPlainTextWithScripts(seg.content, `${keyPrefix}-seg-${idx}`)}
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
          key={`${keyPrefix}-${idx}`}
          className="my-2 block overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    return (
      <span
        key={`${keyPrefix}-${idx}`}
        className="inline-block align-middle"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  });
}

function splitTableRowOutsideMath(line: string): string[] | null {
  if (!line.includes("|")) return null;
  const cells: string[] = [];
  let current = "";
  let inInlineMath = false;
  let inDisplayMath = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "\\" && i + 1 < line.length) {
      current += ch + line[i + 1];
      i++;
      continue;
    }
    if (ch === "$" && line[i + 1] === "$") {
      inDisplayMath = !inDisplayMath;
      current += "$$";
      i++;
      continue;
    }
    if (ch === "$" && !inDisplayMath) {
      inInlineMath = !inInlineMath;
      current += ch;
      continue;
    }
    if (ch === "|" && !inInlineMath && !inDisplayMath) {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  if (cells.length < 2) return null;
  return cells;
}

function renderTextAndTables(input: string) {
  // Preserve $$...$$ blocks untouched so multiline KaTeX display math (e.g. cases/arrays) stays intact
  const displayParts = input.split(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/g);
  const nodes: React.ReactNode[] = [];

  displayParts.forEach((chunk, chunkIdx) => {
    if (!chunk) return;
    if (
      (chunk.startsWith("$$") && chunk.endsWith("$$")) ||
      (chunk.startsWith("\\[") && chunk.endsWith("\\]"))
    ) {
      nodes.push(
        <React.Fragment key={`disp-${chunkIdx}`}>
          {renderInlineSegments(chunk, `d-${chunkIdx}`)}
        </React.Fragment>
      );
      return;
    }

    const lines = chunk.split("\n");
    let i = 0;
    let textBuffer: string[] = [];

    const flushText = (tag: string) => {
      if (textBuffer.length === 0) return;
      const joined = textBuffer.join("\n");
      textBuffer = [];
      nodes.push(
        <React.Fragment key={`txt-${chunkIdx}-${tag}`}>
          {renderInlineSegments(joined, `t-${chunkIdx}-${tag}`)}
        </React.Fragment>
      );
    };

    while (i < lines.length) {
      const firstRow = splitTableRowOutsideMath(lines[i]);
      if (firstRow && i + 1 < lines.length) {
        const secondRow = splitTableRowOutsideMath(lines[i + 1]);
        if (secondRow && secondRow.length === firstRow.length) {
          flushText(`pre-${i}`);
          const tableRows: string[][] = [firstRow];
          let j = i + 1;
          while (j < lines.length) {
            const row = splitTableRowOutsideMath(lines[j]);
            if (!row || row.length !== firstRow.length) break;
            // Skip optional markdown separator row | --- | --- |
            const isSeparator = row.every((c) => /^:?-{2,}:?$/.test(c));
            if (!isSeparator) {
              tableRows.push(row);
            }
            j++;
          }

          const header = tableRows[0];
          const bodyRows = tableRows.slice(1);
          nodes.push(
            <div
              key={`tbl-${chunkIdx}-${i}`}
              className="my-3 overflow-x-auto rounded-lg border border-border/80 bg-card/50"
            >
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/60">
                    {header.map((cell, cIdx) => (
                      <th
                        key={cIdx}
                        className="px-3 py-2 font-semibold text-foreground"
                      >
                        {renderInlineSegments(cell, `th-${chunkIdx}-${i}-${cIdx}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {bodyRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-muted/25">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-3 py-2 align-top text-foreground/95"
                        >
                          {cell ? renderInlineSegments(cell, `td-${chunkIdx}-${i}-${rIdx}-${cIdx}`) : ""}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
          i = j;
          continue;
        }
      }
      textBuffer.push(lines[i]);
      i++;
    }
    flushText("end");
  });

  return nodes;
}

export function MathRenderer({ text, className }: MathRendererProps) {
  const rendered = useMemo(() => renderTextAndTables(text), [text]);

  return (
    <div className={cn("leading-relaxed text-foreground", className)}>
      {rendered}
    </div>
  );
}
