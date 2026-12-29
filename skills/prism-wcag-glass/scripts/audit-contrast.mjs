#!/usr/bin/env node
/**
 * Prism UI — Real WCAG 2.1 AA Contrast & Guardrail Auditor
 *
 * Parses packages/ui/src/styles/tokens.css and all 5 material CSS files
 * (liquid-glass, acrylic, ceramic, anodized, obsidian) × Light/Dark modes,
 * alpha-composites translucent surfaces over --prism-bg, and mathematically
 * checks WCAG 2.1 contrast ratios (>= 4.5:1 AA) for:
 *   - fg on bg & surface
 *   - fg-secondary on bg & surface
 *   - muted on surface
 *   - accent on surface
 *   - accent-fg on accent
 * Exits with code 1 on any failure.
 */

import fs from "node:fs";
import path from "node:path";

const THEMES = ["liquid-glass", "acrylic", "ceramic", "anodized", "obsidian"];
const MODES = ["light", "dark"];

function parseColor(raw) {
  if (!raw) return null;
  const s = raw.trim().toLowerCase();
  if (s.startsWith("#")) {
    let hex = s.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (hex.length !== 6) return null;
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
      a: 1,
    };
  }
  const rgba = s.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/,
  );
  if (rgba) {
    return {
      r: Number(rgba[1]),
      g: Number(rgba[2]),
      b: Number(rgba[3]),
      a: rgba[4] !== undefined ? Number(rgba[4]) : 1,
    };
  }
  return null;
}

function composite(fg, bg) {
  const a = fg.a;
  return {
    r: Math.round(fg.r * a + bg.r * (1 - a)),
    g: Math.round(fg.g * a + bg.g * (1 - a)),
    b: Math.round(fg.b * a + bg.b * (1 - a)),
    a: 1,
  };
}

function relLuminance({ r, g, b }) {
  const toLinear = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(c1, c2) {
  const l1 = relLuminance(c1);
  const l2 = relLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function extractVars(css, theme, mode) {
  const selectorRe =
    mode === "dark"
      ? new RegExp(
          `\\[data-prism-theme="${theme}"\\]\\[data-prism-mode="dark"\\]\\s*\\{([\\s\\S]*?)\\n\\}`,
        )
      : new RegExp(
          `\\[data-prism-theme="${theme}"\\]\\[data-prism-mode="light"\\][^{]*\\{([\\s\\S]*?)\\n\\}`,
        );
  const match = css.match(selectorRe);
  if (!match) return {};
  const vars = {};
  const varRe = /(--prism-[a-z0-9-]+)\s*:\s*([^;]+);/g;
  let m;
  while ((m = varRe.exec(match[1])) !== null) {
    vars[m[1]] = m[2].trim();
  }
  return vars;
}

const target = path.resolve(process.argv[2] || "packages/ui/src/styles");
const stylesDir = fs.statSync(target).isDirectory() ? target : path.dirname(target);
const tokensCss = fs.readFileSync(path.join(stylesDir, "tokens.css"), "utf8");

const hasReducedTransparency = tokensCss.includes("prefers-reduced-transparency");
const hasReducedMotion = tokensCss.includes("prefers-reduced-motion");
const hasSolidFallback = tokensCss.includes("--prism-surface-solid");

const failures = [];
const matrix = [];

for (const theme of THEMES) {
  const themeCss = fs.readFileSync(
    path.join(stylesDir, "themes", `${theme}.css`),
    "utf8",
  );
  for (const mode of MODES) {
    const vars = extractVars(themeCss, theme, mode);
    const bg = parseColor(vars["--prism-bg"]);
    const rawSurface = parseColor(vars["--prism-surface"]);
    const surface = rawSurface && bg ? composite(rawSurface, bg) : rawSurface;
    const fg = parseColor(vars["--prism-fg"]);
    const fgSec = parseColor(vars["--prism-fg-secondary"]);
    const muted = parseColor(vars["--prism-muted"]);
    const accent = parseColor(vars["--prism-accent"]);
    const accentFg = parseColor(vars["--prism-accent-fg"]);

    if (!bg || !surface || !fg || !fgSec || !muted || !accent || !accentFg) {
      failures.push(`${theme}/${mode}: missing required color tokens`);
      continue;
    }

    const checks = [
      ["fg/bg", contrastRatio(fg, bg), 4.5],
      ["fg/surface", contrastRatio(fg, surface), 4.5],
      ["fg-secondary/surface", contrastRatio(fgSec, surface), 4.5],
      ["muted/surface", contrastRatio(muted, surface), 4.5],
      ["accent/surface", contrastRatio(accent, surface), 4.5],
      ["accent-fg/accent", contrastRatio(accentFg, accent), 4.5],
    ];

    const row = { theme, mode };
    for (const [label, ratio, min] of checks) {
      row[label] = Number(ratio.toFixed(2));
      if (ratio < min) {
        failures.push(
          `${theme}/${mode} ${label}: ${ratio.toFixed(2)}:1 < ${min}:1 AA`,
        );
      }
    }
    matrix.push(row);
  }
}

if (!hasReducedTransparency) failures.push("tokens.css missing prefers-reduced-transparency");
if (!hasReducedMotion) failures.push("tokens.css missing prefers-reduced-motion");
if (!hasSolidFallback) failures.push("tokens.css missing --prism-surface-solid");

const report = {
  guardrails: { hasReducedTransparency, hasReducedMotion, hasSolidFallback },
  combinationsChecked: matrix.length,
  matrix,
  failures,
  status: failures.length === 0 ? "PASS" : "FAIL",
};

console.log(JSON.stringify(report, null, 2));
if (failures.length > 0) {
  process.exit(1);
}
