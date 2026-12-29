#!/usr/bin/env node
/**
 * Prism UI — Bilingual Typography & Diacritic Safety Auditor (v2.2)
 *
 * Scans TSX/JSX source directories for:
 * 1. leading-none / leading-[1] (clips Vietnamese diacritics on display headings)
 * 2. Display headings (text-4xl / text-5xl / text-6xl / text-7xl) without an
 *    explicit diacritic-safe line-height (leading-[1.15..1.35] or leading-tight/snug/normal)
 * 3. Sub-legible micro typography: text-[8px], text-[9px], text-[10px]
 * Exits with code 1 when any issue is found.
 */

import fs from "node:fs";
import path from "node:path";

const targets = process.argv.slice(2);
const dirs = targets.length > 0 ? targets : ["packages/ui/src", "apps/web/src"];
const issues = [];

function scanFile(filePath) {
  const rel = path.relative(process.cwd(), filePath);
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNo = i + 1;
    if (/\bleading-none\b|\bleading-\[1(?:\.0+)?\]/.test(line)) {
      issues.push(`${rel}:${lineNo} leading-none clips Vietnamese diacritics`);
    }
    if (/\btext-\[(?:8|9|10)px\]/.test(line)) {
      issues.push(`${rel}:${lineNo} sub-11px tiny font size found (minimum is 11px/12px)`);
    }
    if (
      /\btext-(?:4xl|5xl|6xl|7xl)\b/.test(line) &&
      !/\bleading-(?:tight|snug|normal|relaxed|\[1\.[1-9]\d*\])/.test(line) &&
      !/\b404\b/.test(line)
    ) {
      issues.push(
        `${rel}:${lineNo} large display heading missing explicit Vietnamese-safe leading-[1.18..1.25]`,
      );
    }
  }
}

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".jsx")) {
      scanFile(full);
    }
  }
}

for (const t of dirs) {
  walk(path.resolve(t));
}

if (issues.length > 0) {
  console.error(`[prism-bilingual-typography] FAIL (${issues.length} issue(s)):`);
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log(
  `[prism-bilingual-typography] PASS: 0 diacritic clipping risks, 0 sub-11px font sizes across ${dirs.join(", ")}.`,
);
