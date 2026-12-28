#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const target = path.resolve(process.argv[2] || "packages/ui/src/styles/tokens.css");
const css = fs.existsSync(target) && fs.statSync(target).isDirectory()
  ? fs.readFileSync(path.join(target, "tokens.css"), "utf8")
  : fs.readFileSync(target, "utf8");

const hasReducedTransparency = css.includes("prefers-reduced-transparency");
const hasReducedMotion = css.includes("prefers-reduced-motion");
const hasSolidFallback = css.includes("--prism-surface-solid");

console.log(
  JSON.stringify(
    {
      hasReducedTransparency,
      hasReducedMotion,
      hasSolidFallback,
      status: hasReducedTransparency && hasReducedMotion && hasSolidFallback ? "PASS" : "CHECK",
    },
    null,
    2,
  ),
);
