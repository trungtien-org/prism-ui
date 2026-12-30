#!/usr/bin/env node
/**
 * Prism UI — Static Route Pre-Renderer (Zero-404 Direct Links on GitHub Pages)
 *
 * Emits real static HTML entrypoints into apps/web/dist/ for every public route
 * and every /docs/:slug (plus /components/:slug) from apps/web/public/r/registry.json,
 * with route-specific <title>, <meta name="description">, OpenGraph, and <link rel="canonical">.
 *
 * Result:
 * - Every valid direct URL (/prism-ui/components, /prism-ui/docs/button, etc.) returns HTTP 200
 *   from any static HTTP server or GitHub Pages WITHOUT requiring SPA fallback rewrites.
 * - Unknown routes (/prism-ui/unknown, /prism-ui/docs/does-not-exist) have no static file
 *   and therefore return a real HTTP 404.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "apps", "web", "dist");
const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");

const SITE_ORIGIN = "https://trungtien-org.github.io/prism-ui";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHtml(template, { title, description, canonicalUrl }) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeCanon = escapeHtml(canonicalUrl);

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${safeCanon}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${safeCanon}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    );
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  if (!clean) return;

  // Emit both <route>/index.html and <route>.html so extensionless URLs and trailing-slash URLs
  // both resolve cleanly with HTTP 200 on GitHub Pages and strict static HTTP servers.
  const dirFile = path.join(DIST_DIR, clean, "index.html");
  fs.mkdirSync(path.dirname(dirFile), { recursive: true });
  fs.writeFileSync(dirFile, html, "utf8");

  const flatFile = path.join(DIST_DIR, `${clean}.html`);
  fs.mkdirSync(path.dirname(flatFile), { recursive: true });
  fs.writeFileSync(flatFile, html, "utf8");
}

function main() {
  const indexPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    console.error(`[generate-static-routes] Missing ${indexPath}. Run vite build first.`);
    process.exit(1);
  }
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error(`[generate-static-routes] Missing ${REGISTRY_PATH}. Run npm run build:registry first.`);
    process.exit(1);
  }

  const template = fs.readFileSync(indexPath, "utf8");
  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const items = registry.items || [];

  const staticPages = [
    {
      path: "/components",
      title: "Components · Prism UI",
      description:
        "Interactive previews for all Prism UI primitives, blocks, and foundation kits across 5 physical materials.",
    },
    {
      path: "/blocks",
      title: "Blocks · Prism UI",
      description:
        "Optical, spatial, AI, and workspace blocks crafted for Liquid Glass, Acrylic, Ceramic, Anodized, and Obsidian.",
    },
    {
      path: "/studios",
      title: "Labs · Prism UI",
      description:
        "Interactive optical calibration labs for directional key light, lens refraction, AI surfaces, and CSS/JSON export.",
    },
    {
      path: "/templates",
      title: "Templates · Prism UI",
      description:
        "Complete interactive application templates for AI workspaces, wealth dashboards, and connected living.",
    },
    {
      path: "/icons",
      title: "Icons · Prism UI",
      description:
        "76 fine-stroke geometric SVG icons designed for optical glass, matte ceramic, and machined metal interfaces.",
    },
    {
      path: "/skills",
      title: "CLI & MCP · Prism UI",
      description:
        "Install via shadcn Registry JSON or run @trungtien-org/prism-ui-cli standalone with stdio MCP and 10 AI skills.",
    },
    {
      path: "/ecosystem",
      title: "CLI & MCP · Prism UI",
      description:
        "Install via shadcn Registry JSON or run @trungtien-org/prism-ui-cli standalone with stdio MCP and 10 AI skills.",
    },
    {
      path: "/releases",
      title: "Releases · Prism UI",
      description:
        "Versioned engineering history for @trungtien-org/prism-ui, @trungtien-org/prism-ui-cli, and the shadcn Registry.",
    },
  ];

  let count = 0;

  for (const page of staticPages) {
    const canonicalPath = page.path === "/ecosystem" ? "/skills" : page.path;
    const html = renderHtml(template, {
      title: page.title,
      description: page.description,
      canonicalUrl: `${SITE_ORIGIN}${canonicalPath}`,
    });
    writeRoute(page.path, html);
    count += 1;
  }

  for (const item of items) {
    const canonicalUrl = `${SITE_ORIGIN}/docs/${item.name}`;
    const title = `${item.title || item.name} · Docs · Prism UI`;
    const description =
      item.description ||
      `Interactive preview, props API, and shadcn Registry install for ${item.name} in Prism UI.`;
    const html = renderHtml(template, { title, description, canonicalUrl });

    writeRoute(`/docs/${item.name}`, html);
    writeRoute(`/components/${item.name}`, html);
    count += 2;
  }

  // Emit non-redirecting 404.html so unknown URLs stay HTTP 404 while rendering Optical404 cleanly.
  const notFoundHtml = renderHtml(template, {
    title: "404 · Prism UI",
    description: "Requested Prism UI page could not be found.",
    canonicalUrl: `${SITE_ORIGIN}/`,
  });
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf8");

  console.log(
    `[generate-static-routes] Generated ${count} static route entrypoints (${items.length} /docs/:slug + /components/:slug + ${staticPages.length} top-level pages) + 404.html.`,
  );
}

main();
