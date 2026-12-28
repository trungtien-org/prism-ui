#!/usr/bin/env node
/**
 * Prism UI — 100% Live Showcase Coverage Verifier
 *
 * Verifies that every single item in apps/web/public/r/registry.json
 * (100% of registry:ui, registry:block, and registry:style) is registered
 * with a live interactive demo in apps/web/src/data/showcase-*.tsx.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");
const SHOWCASE_DATA_DIR = path.join(ROOT, "apps", "web", "src", "data");

function main() {
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error(`[verify-showcase-coverage] ERROR: Missing ${REGISTRY_PATH}. Run npm run build:registry first.`);
    process.exit(1);
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const registryItems = registry.items || [];
  const registrySlugs = new Set(registryItems.map((i) => i.name));

  const dataFiles = fs
    .readdirSync(SHOWCASE_DATA_DIR)
    .filter((f) => f.startsWith("showcase-") && f.endsWith(".tsx"))
    .sort();

  const showcaseSlugs = [];
  for (const file of dataFiles) {
    const content = fs.readFileSync(path.join(SHOWCASE_DATA_DIR, file), "utf8");
    const slugRe = /\bslug:\s*"([a-z0-9-]+)"/g;
    let m;
    while ((m = slugRe.exec(content)) !== null) {
      showcaseSlugs.push(m[1]);
    }
  }

  const seen = new Set();
  const duplicates = [];
  for (const slug of showcaseSlugs) {
    if (seen.has(slug)) duplicates.push(slug);
    seen.add(slug);
  }

  const missingFromShowcase = [];
  for (const item of registryItems) {
    if (!seen.has(item.name)) {
      missingFromShowcase.push(`${item.name} (${item.type})`);
    }
  }

  const unknownInShowcase = [];
  for (const slug of seen) {
    if (!registrySlugs.has(slug)) {
      unknownInShowcase.push(slug);
    }
  }

  const uiBlockItems = registryItems.filter(
    (i) =>
      (i.type === "registry:ui" || i.type === "registry:block") &&
      !["prism-provider", "prism-icons"].includes(i.name),
  );
  const coveredUiBlocks = uiBlockItems.filter((i) => seen.has(i.name)).length;

  if (
    missingFromShowcase.length > 0 ||
    unknownInShowcase.length > 0 ||
    duplicates.length > 0
  ) {
    console.error("[verify-showcase-coverage] FAIL:");
    if (missingFromShowcase.length > 0) {
      console.error(`  Missing live demos (${missingFromShowcase.length}): ${missingFromShowcase.join(", ")}`);
    }
    if (unknownInShowcase.length > 0) {
      console.error(`  Unknown showcase slugs (${unknownInShowcase.length}): ${unknownInShowcase.join(", ")}`);
    }
    if (duplicates.length > 0) {
      console.error(`  Duplicate showcase slugs (${duplicates.length}): ${duplicates.join(", ")}`);
    }
    process.exit(1);
  }

  console.log(
    `[verify-showcase-coverage] PASS: ${coveredUiBlocks}/${uiBlockItems.length} ui & block items (${seen.size}/${registryItems.length} total registry items = 100%) have live interactive demos in apps/web.`,
  );
}

main();
