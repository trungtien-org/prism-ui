#!/usr/bin/env node
/**
 * Prism UI Registry, Component Props, Sitemap & llms.txt Generator (v2.4.0)
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, combines them with core base items (prism-styles, prism-provider,
 * prism-icons), rewrites relative imports to shadcn aliases (@/lib/prism/* and
 * @/components/ui/prism/*), emits full-URL registryDependencies, extracts TS props
 * metadata for /docs/:slug, and writes apps/web/public/r/*.json, registry.json,
 * llms.txt, robots.txt, and sitemap.xml.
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
const WEB_DATA_DIR = path.join(ROOT, "apps", "web", "src", "data");

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";
const VERSION = "2.4.0";

const DEFAULT_BASE_URL = (
  process.env.PRISM_REGISTRY_BASE_URL ||
  "https://trungtien-org.github.io/prism-ui"
).replace(/\/+$/, "");

const EXTERNAL_PACKAGES = [
  "@base-ui/react",
  "class-variance-authority",
  "clsx",
  "tailwind-merge",
];

function toRegistryUrl(dep) {
  const clean = dep.trim().replace(/^@prism-ui\//, "").replace(/^@trungtien-org\//, "");
  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    return clean;
  }
  const slug = clean.replace(/\.json$/, "");
  return `${DEFAULT_BASE_URL}/r/${slug}.json`;
}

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

function detectExternalDeps(content, declared = []) {
  const deps = new Set(declared);
  for (const pkg of EXTERNAL_PACKAGES) {
    const escaped = pkg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?:from|import)\\s+["']${escaped}(?:/[^"']*)?["']`);
    if (re.test(content)) {
      deps.add(pkg);
    }
  }
  return Array.from(deps).sort();
}

/**
 * Rewrite relative TS/TSX imports to clean shadcn aliases:
 * - lib/* files live at @/lib/prism/*
 * - provider, icons, components, blocks live at @/components/ui/prism/*
 */
function rewriteImportsForShadcn(source, relPath) {
  const isLib = relPath.startsWith("lib/");
  const isIcons = relPath.startsWith("icons/");
  const isTsx = relPath.endsWith(".tsx");

  let rewritten = source.replace(
    /((?:from|import)\s+)(["'])(\.[^"']+)\2/g,
    (full, prefix, quote, spec) => {
      const cleanSpec = spec.replace(/\.(ts|tsx)$/, "");

      if (cleanSpec.startsWith("../lib/")) {
        const tail = cleanSpec.slice("../lib/".length);
        return `${prefix}${quote}@/lib/prism/${tail}${quote}`;
      }
      if (cleanSpec.startsWith("../provider/")) {
        const tail = cleanSpec.slice("../provider/".length);
        return `${prefix}${quote}@/components/ui/prism/${tail}${quote}`;
      }
      if (cleanSpec === "../icons" || cleanSpec.startsWith("../icons/")) {
        const tail =
          cleanSpec === "../icons" || cleanSpec === "../icons/index"
            ? "PrismIcon"
            : cleanSpec.slice("../icons/".length);
        return `${prefix}${quote}@/components/ui/prism/${tail}${quote}`;
      }
      if (cleanSpec.startsWith("../components/")) {
        const tail = cleanSpec.slice("../components/".length);
        return `${prefix}${quote}@/components/ui/prism/${tail}${quote}`;
      }
      if (cleanSpec.startsWith("../blocks/")) {
        const tail = cleanSpec.slice("../blocks/".length);
        return `${prefix}${quote}@/components/ui/prism/${tail}${quote}`;
      }
      if (cleanSpec.startsWith("./")) {
        const tail = cleanSpec.slice("./".length);
        if (isLib) {
          return `${prefix}${quote}@/lib/prism/${tail}${quote}`;
        }
        if (isIcons) {
          return `${prefix}${quote}@/components/ui/prism/${tail}${quote}`;
        }
        return `${prefix}${quote}@/components/ui/prism/${tail}${quote}`;
      }
      return full;
    },
  );

  // Prepend "use client"; for interactive React files (Next.js App Router compatibility)
  if (
    isTsx &&
    !rewritten.trimStart().startsWith('"use client"') &&
    !rewritten.trimStart().startsWith("'use client'")
  ) {
    rewritten = `"use client";\n${rewritten}`;
  }

  return rewritten;
}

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
  ].map((relPath) => {
    const sub = relPath.slice("styles/".length);
    return {
      path: `prism/styles/${sub}`,
      type: "registry:file",
      target: `src/styles/prism/${sub}`,
      content: readUiFile(relPath),
    };
  });

  const providerFiles = [
    { rel: "lib/types.ts", path: "lib/prism/types.ts", type: "registry:lib" },
    { rel: "lib/cn.ts", path: "lib/prism/cn.ts", type: "registry:lib" },
    { rel: "lib/sound.ts", path: "lib/prism/sound.ts", type: "registry:lib" },
    { rel: "lib/light-rig.ts", path: "lib/prism/light-rig.ts", type: "registry:lib" },
    {
      rel: "provider/PrismProvider.tsx",
      path: "ui/prism/PrismProvider.tsx",
      type: "registry:ui",
    },
  ].map((entry) => ({
    path: entry.path,
    type: entry.type,
    content: rewriteImportsForShadcn(readUiFile(entry.rel), entry.rel),
  }));

  const iconFiles = [
    {
      path: "ui/prism/PrismIcon.tsx",
      type: "registry:ui",
      content: rewriteImportsForShadcn(
        readUiFile("icons/PrismIcon.tsx"),
        "icons/PrismIcon.tsx",
      ),
    },
  ];

  return [
    {
      $schema: ITEM_SCHEMA,
      name: "prism-styles",
      type: "registry:style",
      title: "Prism Styles & 5 Architectural Materials",
      description:
        "Core --prism-* optical CSS tokens, specular rim primitives, WCAG AA contrast floors, reduced-transparency fallbacks, and all 5 physical materials (liquid-glass, acrylic, ceramic, anodized, obsidian) in Light & Dark modes.",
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
        "Context provider managing 5 optical materials, Light/Dark modes, rAF-throttled pointer/ambient/fixed Light Rig CSS variables, SVG refraction filters, OS reduced-motion/transparency listeners, and zero-asset glass/ceramic Web Audio cues.",
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: [toRegistryUrl("prism-styles")],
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

function buildFileSlugMap(subdirs) {
  const map = new Map();
  for (const subdir of subdirs) {
    const dir = path.join(UI_SRC, subdir);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".tsx") || file.endsWith(".test.tsx") || file.endsWith(".spec.tsx") || file === "index.tsx") {
        continue;
      }
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const pragma = parseRegistryPragma(raw);
      if (pragma?.name) {
        const baseName = file.replace(/\.(ts|tsx)$/, "");
        map.set(baseName, pragma.name);
        map.set(`${subdir}/${baseName}`, pragma.name);
      }
    }
  }
  return map;
}

function toKebabSlug(target, subdirHint, fileSlugMap) {
  const baseName = target.replace(/\.(ts|tsx)$/, "");
  if (fileSlugMap) {
    if (subdirHint && fileSlugMap.has(`${subdirHint}/${baseName}`)) {
      return fileSlugMap.get(`${subdirHint}/${baseName}`);
    }
    if (fileSlugMap.has(baseName)) {
      return fileSlugMap.get(baseName);
    }
  }
  return baseName.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function inferRegistryDeps(content, declared, fileSlugMap, currentSubdir) {
  const slugs = new Set(declared.map((d) => d.trim()).filter(Boolean));
  const importRe = /(?:from|import)\s+["'](\.[^"']+)["']/g;
  let match;
  while ((match = importRe.exec(content)) !== null) {
    const spec = match[1];
    if (spec.startsWith("../lib/") || spec.startsWith("../provider/")) {
      slugs.add("prism-provider");
    } else if (spec.startsWith("../icons")) {
      slugs.add("prism-icons");
    } else if (spec.startsWith("../components/")) {
      const target = spec.slice("../components/".length).split("/")[0];
      if (target && target !== "index") {
        slugs.add(toKebabSlug(target, "components", fileSlugMap));
      }
    } else if (spec.startsWith("../blocks/")) {
      const target = spec.slice("../blocks/".length).split("/")[0];
      if (target && target !== "index") {
        slugs.add(toKebabSlug(target, "blocks", fileSlugMap));
      }
    } else if (spec.startsWith("./")) {
      const target = spec.slice("./".length).split("/")[0];
      if (target && target !== "index") {
        slugs.add(toKebabSlug(target, currentSubdir, fileSlugMap));
      }
    }
  }
  return Array.from(slugs)
    .sort()
    .map((slug) => toRegistryUrl(slug));
}

/**
 * Lightweight TS interface extractor for /docs/:slug Props API tables.
 */
function extractPropsMetadata(source, title) {
  const props = [];
  const exportsList = [];

  const exportRe = /export\s+(?:const|function|class)\s+([A-Za-z0-9_]+)/g;
  let em;
  while ((em = exportRe.exec(source)) !== null) {
    exportsList.push(em[1]);
  }

  // Match exported *Props interfaces
  const ifaceRe = /export\s+interface\s+([A-Za-z0-9_]*Props)\b[^{]*\{([\s\S]*?)\n\}/g;
  let im;
  while ((im = ifaceRe.exec(source)) !== null) {
    const ifaceName = im[1];
    const body = im[2];
    const lines = body.split("\n");
    let pendingDoc = "";
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith("/**")) {
        pendingDoc = line
          .replace(/^\/\*\*\s*/, "")
          .replace(/\*\/$/, "")
          .trim();
        continue;
      }
      if (line.startsWith("*")) {
        const chunk = line
          .replace(/^\*+\s*/, "")
          .replace(/\*\/$/, "")
          .trim();
        if (chunk) pendingDoc = pendingDoc ? `${pendingDoc} ${chunk}` : chunk;
        continue;
      }
      if (line.startsWith("//")) continue;
      const propMatch = line.match(/^([A-Za-z0-9_]+)(\?)?:\s*(.+?);?$/);
      if (propMatch) {
        const propName = propMatch[1];
        const optional = Boolean(propMatch[2]);
        const propType = propMatch[3].replace(/;$/, "").trim();
        if (!props.some((p) => p.name === propName)) {
          props.push({
            name: propName,
            type: propType,
            required: !optional,
            description: pendingDoc || "",
            interfaceName: ifaceName,
          });
        }
        pendingDoc = "";
      }
    }
  }

  return {
    componentName: title,
    exports: exportsList.slice(0, 12),
    props: props.slice(0, 24),
  };
}

function scanDirectoryItems(subdir, defaultType, fileSlugMap) {
  const dir = path.join(UI_SRC, subdir);
  if (!fs.existsSync(dir)) return { items: [], propsMap: {} };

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
  const propsMap = {};

  for (const file of entries) {
    const relPath = `${subdir}/${file}`;
    const fullPath = path.join(dir, file);
    const rawContent = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(rawContent);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${relPath}: missing @registry pragma`);
      continue;
    }

    const type = toRegistryType(pragma.type || defaultType);
    const registryDependencies = inferRegistryDeps(
      rawContent,
      splitCsv(pragma.registryDependencies),
      fileSlugMap,
      subdir,
    );
    const dependencies = detectExternalDeps(
      rawContent,
      splitCsv(pragma.dependencies),
    );
    const rewrittenContent = rewriteImportsForShadcn(rawContent, relPath);

    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies,
      registryDependencies,
      files: [
        {
          path: `ui/prism/${file}`,
          type: "registry:ui",
          content: rewrittenContent,
        },
      ],
    });

    propsMap[pragma.name] = {
      ...extractPropsMetadata(rawContent, pragma.title || pragma.name),
      dependencies,
      registryDependencies: registryDependencies.map((u) =>
        u.replace(/^.*\/r\//, "").replace(/\.json$/, ""),
      ),
      sourcePath: `packages/ui/src/${relPath}`,
    };
  }

  return { items, propsMap };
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

  return `# Prism UI (v${VERSION})

> Open-source Optical Glass, Pointer-Reactive Lighting & Tactile Architectural Materials UI library for React 19 & Tailwind CSS v4. One unified accessible component API switching seamlessly across 5 physical materials (\`liquid-glass\`, \`acrylic\`, \`ceramic\`, \`anodized\`, \`obsidian\`) in Light & Dark modes, powered by a rAF-throttled Light Rig, optional SVG optical refraction, subtle ceramic/glass Web Audio acoustics, and ${PRISM_ICON_COUNT} geometric icons.

## Installation

### Option 1 (Recommended — Works Immediately): shadcn-compatible Registry JSON
Install any of the ${items.length} free items directly into your React 19 + Tailwind v4 project with full URL dependency resolution and \`@/components/ui/prism/*\` + \`@/lib/prism/*\` aliases:

\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/optical-card.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/spatial-dock.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/button.json
\`\`\`

Then import the generated material stylesheet in your \`src/index.css\`:

\`\`\`css
@import "./styles/prism/index.css";
\`\`\`

\`\`\`tsx
import { PrismProvider } from "@/components/ui/prism/PrismProvider";
import { OpticalCard } from "@/components/ui/prism/OpticalCard";
import { Button } from "@/components/ui/prism/Button";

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

### Option 2: Scoped Packages (\`@trungtien-org/prism-ui\` & \`@trungtien-org/prism-ui-cli\`)
> **Note:** \`@trungtien-org/prism-ui\` and \`@trungtien-org/prism-ui-cli\` are currently distributed via GitHub / local tarball (\`npm pack\`) and are not yet published to npmjs.org. Do not install the unscoped \`prism-ui\` name from npmjs.org (it belongs to an unrelated third-party package).

\`\`\`bash
# From a cloned repo or local tarball:
prism-ui init
prism-ui list
prism-ui add prism-provider optical-card spatial-dock
prism-ui skill add all
prism-ui mcp
\`\`\`

## Materials & HTML Attributes

Managed automatically by \`<PrismProvider>\` (or scoped with \`target="self"\`):

- \`data-prism-theme\`:
  - \`"liquid-glass"\`: Refractive optical crystal (blur 28px, card radius 26px, pill buttons)
  - \`"acrylic"\`: Frosted PMMA mica slab with micro-noise (blur 18px, card radius 14px, 10px buttons)
  - \`"ceramic"\`: 100% opaque Japanese matte porcelain (blur 0px, card radius 20px, 16px buttons)
  - \`"anodized"\`: 100% opaque CNC brushed titanium/aluminum (blur 0px, card radius 8px, 6px buttons)
  - \`"obsidian"\`: Volcanic piano black with 1px silver spotlight hairline (blur 10px, card radius 12px, 8px buttons)
- \`data-prism-mode\`: \`"light"\` | \`"dark"\`
- \`data-prism-refraction\`: \`"off"\` | \`"subtle"\` | \`"vivid"\`
- \`data-prism-reduced-motion\`: \`"true"\` | \`"false"\`
- \`data-prism-reduced-transparency\`: \`"true"\` | \`"false"\`

### Light Rig CSS Variables
\`--prism-light-x\`, \`--prism-light-y\`, \`--prism-light-angle\`, \`--prism-light-intensity\`.

### Core Surface Primitives
- \`.prism-canvas\`: ambient atmospheric backdrop + Vietnamese-safe typography
- \`.prism-surface\` / \`.prism-surface-elevated\`: WCAG AA calibrated translucent or solid surface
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
- Live Docs: \`${DEFAULT_BASE_URL}/\`
- Registry Index: \`${DEFAULT_BASE_URL}/r/registry.json\`
- LLMs Guide: \`${DEFAULT_BASE_URL}/llms.txt\`
- Sitemap: \`${DEFAULT_BASE_URL}/sitemap.xml\`
`;
}

function generateSitemap(items) {
  const today = new Date().toISOString().slice(0, 10);
  const staticPaths = [
    "/",
    "/components",
    "/blocks",
    "/studios",
    "/templates",
    "/icons",
    "/skills",
    "/releases",
  ];
  const docPaths = items.map((item) => `/docs/${item.name}`);
  const urls = [...staticPaths, ...docPaths]
    .map(
      (p) => `  <url>
    <loc>${DEFAULT_BASE_URL}${p === "/" ? "/" : p}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function main() {
  const fileSlugMap = buildFileSlugMap(["components", "blocks"]);
  const baseItems = collectBaseItems();
  const { items: componentItems, propsMap: compProps } = scanDirectoryItems(
    "components",
    "ui",
    fileSlugMap,
  );
  const { items: blockItems, propsMap: blockProps } = scanDirectoryItems(
    "blocks",
    "block",
    fileSlugMap,
  );
  const allItems = [...baseItems, ...componentItems, ...blockItems];

  const basePropsMap = {
    "prism-styles": {
      componentName: "Prism Styles",
      exports: ["styles.css"],
      props: [],
      dependencies: [],
      registryDependencies: [],
      sourcePath: "packages/ui/src/styles/index.css",
    },
    "prism-provider": {
      ...extractPropsMetadata(readUiFile("provider/PrismProvider.tsx"), "PrismProvider"),
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: ["prism-styles"],
      sourcePath: "packages/ui/src/provider/PrismProvider.tsx",
    },
    "prism-icons": {
      ...extractPropsMetadata(readUiFile("icons/PrismIcon.tsx"), "PrismIcon"),
      dependencies: [],
      registryDependencies: [],
      sourcePath: "packages/ui/src/icons/PrismIcon.tsx",
    },
  };

  const fullPropsMap = { ...basePropsMap, ...compProps, ...blockProps };

  fs.rmSync(REGISTRY_DIR, { recursive: true, force: true });
  fs.mkdirSync(REGISTRY_DIR, { recursive: true });

  for (const item of allItems) {
    const outPath = path.join(REGISTRY_DIR, `${item.name}.json`);
    fs.writeFileSync(outPath, `${JSON.stringify(item, null, 2)}\n`, "utf8");
  }

  const registryIndex = {
    $schema: REGISTRY_SCHEMA,
    name: "@trungtien-org/prism-ui",
    version: VERSION,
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

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "sitemap.xml"),
    generateSitemap(allItems),
    "utf8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${DEFAULT_BASE_URL}/sitemap.xml\n`,
    "utf8",
  );

  fs.mkdirSync(WEB_DATA_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(WEB_DATA_DIR, "component-props.json"),
    `${JSON.stringify(fullPropsMap, null, 2)}\n`,
    "utf8",
  );

  console.log(
    `[build-registry] Generated ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, llms.txt, sitemap.xml, robots.txt, and component-props.json (v${VERSION})`,
  );
}

main();
