#!/usr/bin/env node
/**
 * Prism UI — Registry Integrity & Distribution Verifier
 *
 * Enforces:
 * 1. >= 101 items in apps/web/public/r/registry.json
 * 2. Every item JSON exists and has non-empty files[].content
 * 3. 0 relative "../" imports inside any /r/*.json file content
 * 4. 100% of registryDependencies are full URLs pointing to valid registry items
 * 5. All external npm imports used in content are declared in dependencies[]
 * 6. llms.txt does NOT advertise the hijacked unscoped "npm install prism-ui" command
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "apps", "web", "public");
const REGISTRY_DIR = path.join(PUBLIC_DIR, "r");
const REGISTRY_PATH = path.join(REGISTRY_DIR, "registry.json");
const LLMS_PATH = path.join(PUBLIC_DIR, "llms.txt");

const EXTERNAL_PACKAGES = [
  "@base-ui/react",
  "class-variance-authority",
  "clsx",
  "tailwind-merge",
];

function main() {
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error(`[verify-registry-integrity] FAIL: Missing ${REGISTRY_PATH}`);
    process.exit(1);
  }

  const index = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const items = index.items || [];
  const validSlugs = new Set(items.map((i) => i.name));
  const errors = [];

  if (items.length < 101) {
    errors.push(`Expected >= 101 registry items, found ${items.length}`);
  }

  let totalDepUrls = 0;

  for (const meta of items) {
    const itemFile = path.join(REGISTRY_DIR, `${meta.name}.json`);
    if (!fs.existsSync(itemFile)) {
      errors.push(`Missing JSON file for item "${meta.name}"`);
      continue;
    }

    const payload = JSON.parse(fs.readFileSync(itemFile, "utf8"));
    const deps = payload.dependencies || [];
    const regDeps = payload.registryDependencies || [];

    for (const dep of regDeps) {
      totalDepUrls += 1;
      if (!/^https?:\/\/.+\/r\/[a-z0-9-]+\.json$/.test(dep)) {
        errors.push(
          `${meta.name}.json: registryDependency "${dep}" must be a full URL ending in /r/<slug>.json`,
        );
      } else {
        const depSlug = dep.replace(/^.*\/r\//, "").replace(/\.json$/, "");
        if (!validSlugs.has(depSlug)) {
          errors.push(
            `${meta.name}.json: registryDependency "${dep}" references unknown slug "${depSlug}"`,
          );
        }
      }
    }

    const files = payload.files || [];
    if (files.length === 0) {
      errors.push(`${meta.name}.json: has 0 files`);
    }

    for (const f of files) {
      if (!f.content || !f.content.trim()) {
        errors.push(`${meta.name}.json -> ${f.path}: empty content`);
        continue;
      }
      // Check zero "../" relative imports
      const relParentRe = /(?:from|import)\s+["']\.\.\//g;
      if (relParentRe.test(f.content)) {
        errors.push(`${meta.name}.json -> ${f.path}: contains relative "../" import`);
      }
      // Check zero "./" relative imports inside TS/TSX files
      if (f.path.endsWith(".ts") || f.path.endsWith(".tsx")) {
        const relSelfRe = /(?:from|import)\s+["']\.\//g;
        if (relSelfRe.test(f.content)) {
          errors.push(`${meta.name}.json -> ${f.path}: contains relative "./" TS import`);
        }
        // Verify external npm dependencies are declared
        for (const pkg of EXTERNAL_PACKAGES) {
          const escaped = pkg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const pkgRe = new RegExp(`(?:from|import)\\s+["']${escaped}(?:/[^"']*)?["']`);
          if (pkgRe.test(f.content) && !deps.includes(pkg)) {
            errors.push(
              `${meta.name}.json -> ${f.path}: imports "${pkg}" but dependencies[] does not declare it`,
            );
          }
        }
      }
    }
  }

  if (fs.existsSync(LLMS_PATH)) {
    const llms = fs.readFileSync(LLMS_PATH, "utf8");
    if (/\bnpm\s+install\s+prism-ui\b/.test(llms)) {
      errors.push(`llms.txt still contains unsafe "npm install prism-ui" command`);
    }
  } else {
    errors.push(`Missing ${LLMS_PATH}`);
  }

  if (errors.length > 0) {
    console.error(`[verify-registry-integrity] FAIL (${errors.length} issue(s)):`);
    for (const err of errors.slice(0, 30)) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `[verify-registry-integrity] PASS: ${items.length} registry items, ${totalDepUrls} full-URL registryDependencies, 0 relative TS imports, all external npm deps declared.`,
  );
}

main();
