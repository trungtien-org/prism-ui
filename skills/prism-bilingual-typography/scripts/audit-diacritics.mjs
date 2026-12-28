#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const target = path.resolve(process.argv[2] || "apps/web/src");
let hits = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".tsx")) {
      const text = fs.readFileSync(full, "utf8");
      if (text.includes("leading-none")) {
        hits += 1;
        console.log(`[warn] leading-none found in ${path.relative(process.cwd(), full)}`);
      }
    }
  }
}

walk(target);
console.log(`[prism-bilingual-typography] Diacritic clipping scan complete (${hits} warnings).`);
