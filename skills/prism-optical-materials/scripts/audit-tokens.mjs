#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const target = path.resolve(process.argv[2] || "packages/ui/src/components");
let files = 0;
let warnings = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".tsx")) {
      files += 1;
      const content = fs.readFileSync(full, "utf8");
      const matches = content.match(/bg-\[#[0-9a-fA-F]{3,8}\]/g);
      if (matches) {
        warnings += matches.length;
        console.log(`[warn] ${path.relative(process.cwd(), full)}: hardcoded hex ${matches.join(", ")}`);
      }
    }
  }
}

walk(target);
console.log(`[prism-optical-materials] Scanned ${files} files (${warnings} hardcoded bg hex warnings).`);
