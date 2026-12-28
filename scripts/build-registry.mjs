#!/usr/bin/env node
/**
 * Prism UI Registry & llms.txt Generator
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, combines them with core base items (prism-styles, prism-provider,
 * prism-icons), and emits shadcn-compatible JSON files plus llms.txt into apps/web/public/.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const UI_SRC = path.join(ROOT, "packages", "ui", "src");
const PUBLIC_DIR = path.join(ROOT, "apps", "web", "public");
const REGISTRY_DIR = path.join(PUBLIC_DIR, "r");

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";

const DEFAULT_BASE_URL = (
  process.env.PRISM_REGISTRY_BASE_URL ||
  "https://trungtien-org.github.io/prism-ui"
).replace(/\/+$/, "");

function parseRegistryPragma(source) {
  const blockMatch = source.match(/\/\*\*[\s\S]*?@registry([\s\S]*?)\*\//);
  if (!blockMatch) return null;

  const body = blockMatch[1];
  const attrs = {};
  const attrRegex = /(\w+)\s*=\s*"([^"]*)"/g;
  let match;
  while ((match = attrRegex.exec(body)) !== null) {
    attrs[match[1]] = match[2].trim();
  }

  if (!attrs.name) return null;
  return attrs;
}

function splitCsv(value) {
  if (!value) return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function toRegistryType(rawType) {
  switch (rawType) {
    case "block":
      return "registry:block";
    case "style":
      return "registry:style";
    case "lib":
      return "registry:lib";
    case "ui":
    default:
      return "registry:ui";
  }
}

function toFileType(relPath, fallback) {
  if (relPath.endsWith(".css")) return "registry:file";
  if (relPath.startsWith("lib/")) return "registry:lib";
  return fallback;
}

function readUiFile(relPath) {
  const fullPath = path.join(UI_SRC, relPath);
  return fs.readFileSync(fullPath, "utf8");
}

function countPrismIcons() {
  const source = readUiFile("icons/PrismIcon.tsx");
  const mapMatch = source.match(
    /export const PRISM_ICONS\s*=\s*\{([\s\S]*?)\}\s*as const;/,
  );
  if (!mapMatch) {
    throw new Error("Could not locate PRISM_ICONS map in icons/PrismIcon.tsx");
  }
  const entries = mapMatch[1].match(/^\s*[A-Za-z0-9_]+Icon\s*(?::|,)/gm);
  return entries ? entries.length : 0;
}

const PRISM_ICON_COUNT = countPrismIcons();

function collectBaseItems() {
  const themeNames = [
    "liquid-glass",
    "acrylic",
    "ceramic",
    "anodized",
    "obsidian",
  ];
  const styleFiles = [
    "styles/tokens.css",
    ...themeNames.map((t) => `styles/themes/${t}.css`),
    "styles/index.css",
  ].map((relPath) => ({
    path: `prism-ui/${relPath}`,
    type: "registry:file",
    target: `src/${relPath}`,
    content: readUiFile(relPath),
  }));

  const providerFiles = [
    "lib/types.ts",
    "lib/cn.ts",
    "lib/sound.ts",
    "lib/light-rig.ts",
    "provider/PrismProvider.tsx",
  ].map((relPath) => ({
    path: `prism-ui/${relPath}`,
    type: toFileType(relPath, "registry:ui"),
    content: readUiFile(relPath),
  }));

  const iconFiles = ["icons/PrismIcon.tsx", "icons/index.ts"].map((relPath) => ({
    path: `prism-ui/${relPath}`,
    type: "registry:ui",
    content: readUiFile(relPath),
  }));

  return [
    {
      $schema: ITEM_SCHEMA,
      name: "prism-styles",
      type: "registry:style",
      title: "Prism Styles & 5 Architectural Materials",
      description:
        "Core --prism-* optical CSS tokens, specular rim primitives, WCAG contrast floors, reduced-transparency fallbacks, and all 5 physical materials (liquid-glass, acrylic, ceramic, anodized, obsidian) in Light & Dark modes.",
      dependencies: [],
      registryDependencies: [],
      files: styleFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "prism-provider",
      type: "registry:ui",
      title: "PrismProvider, LightRig & Acoustic Synth",
      description:
        "Context provider managing 5 optical materials, Light/Dark modes, rAF-throttled pointer/ambient/fixed Light Rig CSS variables, SVG refraction filters, and zero-asset glass/ceramic Web Audio cues.",
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: ["prism-styles"],
      files: providerFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "prism-icons",
      type: "registry:ui",
      title: `Prism Geometric Icons (${PRISM_ICON_COUNT})`,
      description: `${PRISM_ICON_COUNT} sleek minimal 1.65px-stroke geometric SVG icons with PRISM_ICONS map and PRISM_ICON_NAMES export.`,
      dependencies: [],
      registryDependencies: [],
      files: iconFiles,
    },
  ];
}

function inferRegistryDeps(content, declared) {
  const deps = new Set(declared);
  const importRe = /(?:from|import)\s+["'](\.[^"']+)["']/g;
  let match;
  while ((match = importRe.exec(content)) !== null) {
    const spec = match[1];
    if (spec.startsWith("../lib/") || spec.startsWith("../provider/")) {
      deps.add("prism-provider");
    } else if (spec.startsWith("../icons")) {
      deps.add("prism-icons");
    } else if (spec.startsWith("../components/")) {
      const target = spec.slice("../components/".length).split("/")[0];
      if (target && target !== "index") {
        const kebab = target
          .replace(/\.(ts|tsx)$/, "")
          .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
          .toLowerCase();
        deps.add(kebab);
      }
    } else if (spec.startsWith("./")) {
      const target = spec.slice("./".length).split("/")[0];
      if (target && target !== "index") {
        const kebab = target
          .replace(/\.(ts|tsx)$/, "")
          .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
          .toLowerCase();
        deps.add(kebab);
      }
    }
  }
  return Array.from(deps);
}

function scanDirectoryItems(subdir, defaultType) {
  const dir = path.join(UI_SRC, subdir);
  if (!fs.existsSync(dir)) return [];

  const entries = fs
    .readdirSync(dir)
    .filter(
      (file) =>
        file.endsWith(".tsx") &&
        !file.endsWith(".test.tsx") &&
        !file.endsWith(".spec.tsx") &&
        file !== "index.tsx",
    )
    .sort();

  const items = [];
  for (const file of entries) {
    const fullPath = path.join(dir, file);
    const content = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(content);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${subdir}/${file}: missing @registry pragma`);
      continue;
    }

    const type = toRegistryType(pragma.type || defaultType);
    const registryDependencies = inferRegistryDeps(
      content,
      splitCsv(pragma.registryDependencies),
    );
    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies: splitCsv(pragma.dependencies),
      registryDependencies,
      files: [
        {
          path: `prism-ui/${subdir}/${file}`,
          type,
          content,
        },
      ],
    });
  }

  return items;
}

function generateLlmsTxt(items) {
  const baseItems = items.filter((item) =>
    ["prism-styles", "prism-provider", "prism-icons"].includes(item.name),
  );
  const uiItems = items.filter(
    (item) =>
      item.type === "registry:ui" &&
      !["prism-provider", "prism-icons"].includes(item.name),
  );
  const blockItems = items.filter((item) => item.type === "registry:block");

  const formatList = (list) => {
    if (list.length === 0) return "- (none)";
    return list
      .map(
        (item) =>
          `- **${item.title}** (\`${item.name}\`): ${item.description} — Registry: \`${DEFAULT_BASE_URL}/r/${item.name}.json\``,
      )
      .join("\n");
  };

  return `# Prism UI

> Optical Glass, Pointer-Reactive Lighting & Tactile Architectural Materials UI library for React 19 & Tailwind CSS v4. One unified accessible component API switching seamlessly across 5 physical materials (\`liquid-glass\`, \`acrylic\`, \`ceramic\`, \`anodized\`, \`obsidian\`) in Light & Dark modes, powered by a rAF-throttled Light Rig, optional SVG optical refraction, subtle ceramic/glass Web Audio acoustics, and ${PRISM_ICON_COUNT} geometric icons.

## Installation

### Option 1: Standalone npm package
\`\`\`bash
npm install prism-ui
\`\`\`

\`\`\`tsx
import { PrismProvider, OpticalCard, Button } from "prism-ui";
import "prism-ui/styles.css";

export function App() {
  return (
    <PrismProvider defaultTheme="liquid-glass" defaultMode="dark" defaultLightMode="pointer">
      <OpticalCard tilt>
        <Button variant="primary">Launch Light Rig</Button>
      </OpticalCard>
    </PrismProvider>
  );
}
\`\`\`

### Option 2: Prism UI CLI & Built-in MCP Server
\`\`\`bash
npx @prism-ui/cli init
npx @prism-ui/cli add prism-provider optical-card spatial-dock
npx @prism-ui/cli list
npx @prism-ui/cli skill add all
npx @prism-ui/cli mcp
\`\`\`

### Option 3: shadcn-compatible Registry JSON
\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/optical-card.json
\`\`\`

## Materials & HTML Attributes

Managed automatically by \`<PrismProvider>\` (or scoped with \`target="self"\`):

- \`data-prism-theme\`: \`"liquid-glass"\` | \`"acrylic"\` | \`"ceramic"\` | \`"anodized"\` | \`"obsidian"\`
- \`data-prism-mode\`: \`"light"\` | \`"dark"\`
- \`data-prism-refraction\`: \`"off"\` | \`"subtle"\` | \`"vivid"\`
- \`data-prism-reduced-motion\`: \`"true"\` | \`"false"\`

### Light Rig CSS Variables
\`--prism-light-x\`, \`--prism-light-y\`, \`--prism-light-angle\`, \`--prism-light-intensity\`.

### Core Surface Primitives
- \`.prism-canvas\`: ambient atmospheric backdrop + Vietnamese-safe typography
- \`.prism-surface\` / \`.prism-surface-elevated\`: WCAG-calibrated translucent or glazed surface
- \`.prism-specular-card\`: pointer-reactive radial highlight + 1px masked specular perimeter rim
- \`.prism-inset\`: recessed optical control cavity
- \`.prism-interactive\`: spring hover/press tactile physics

## Foundation Registry Items (${baseItems.length})
${formatList(baseItems)}

## Accessible Base Components (${uiItems.length})
${formatList(uiItems)}

## Signature Optical & Spatial Blocks (${blockItems.length})
${formatList(blockItems)}

## Endpoints
- Registry Index: \`${DEFAULT_BASE_URL}/r/registry.json\`
- LLMs Guide: \`${DEFAULT_BASE_URL}/llms.txt\`
`;
}

function main() {
  const baseItems = collectBaseItems();
  const componentItems = scanDirectoryItems("components", "ui");
  const blockItems = scanDirectoryItems("blocks", "block");
  const allItems = [...baseItems, ...componentItems, ...blockItems];

  fs.rmSync(REGISTRY_DIR, { recursive: true, force: true });
  fs.mkdirSync(REGISTRY_DIR, { recursive: true });

  for (const item of allItems) {
    const outPath = path.join(REGISTRY_DIR, `${item.name}.json`);
    fs.writeFileSync(outPath, `${JSON.stringify(item, null, 2)}\n`, "utf8");
  }

  const registryIndex = {
    $schema: REGISTRY_SCHEMA,
    name: "prism-ui",
    homepage: DEFAULT_BASE_URL,
    items: allItems.map(({ $schema: _s, files, ...meta }) => ({
      ...meta,
      files: files.map(({ path: filePath, type, target }) => ({
        path: filePath,
        type,
        ...(target ? { target } : {}),
      })),
    })),
  };

  fs.writeFileSync(
    path.join(REGISTRY_DIR, "registry.json"),
    `${JSON.stringify(registryIndex, null, 2)}\n`,
    "utf8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "llms.txt"),
    generateLlmsTxt(allItems),
    "utf8",
  );

  console.log(
    `[build-registry] Generated ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, and llms.txt`,
  );
}

main();
