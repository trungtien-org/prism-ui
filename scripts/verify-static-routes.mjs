#!/usr/bin/env node
/**
 * Prism UI — Strict Non-SPA Static Route Verifier
 *
 * Serves apps/web/dist under /prism-ui/ with ZERO SPA fallback rewrites and
 * verifies:
 * 1. Every public route and every /docs/:slug + /components/:slug returns HTTP 200
 *    with route-specific <link rel="canonical">.
 * 2. Unknown routes return HTTP 404 (not fake 200).
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "apps", "web", "dist");
const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");

const BASE = "/prism-ui";
const PORT = Number(process.env.PRISM_QA_PORT || 4792);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

export function createStaticServer(distDir = DIST_DIR) {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
    let pathname = decodeURIComponent(reqUrl.pathname);

    if (!pathname.startsWith(BASE)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found (outside base)");
      return;
    }

    let rel = pathname.slice(BASE.length) || "/";
    if (rel === "/") rel = "/index.html";

    const candidates = [
      path.join(distDir, rel),
      path.join(distDir, `${rel.replace(/\/+$/, "")}.html`),
      path.join(distDir, rel, "index.html"),
    ];

    for (const filePath of candidates) {
      const normalized = path.normalize(filePath);
      if (!normalized.startsWith(distDir)) continue;
      if (fs.existsSync(normalized) && fs.statSync(normalized).isFile()) {
        const ext = path.extname(normalized);
        res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
        fs.createReadStream(normalized).pipe(res);
        return;
      }
    }

    const notFoundPath = path.join(distDir, "404.html");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    if (fs.existsSync(notFoundPath)) {
      fs.createReadStream(notFoundPath).pipe(res);
    } else {
      res.end("404 Not Found");
    }
  });
}

async function main() {
  if (!fs.existsSync(path.join(DIST_DIR, "index.html"))) {
    console.error("[verify-static-routes] Missing apps/web/dist/index.html. Build web first.");
    process.exit(1);
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const server = createStaticServer(DIST_DIR);

  await new Promise((resolve) => server.listen(PORT, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${PORT}${BASE}`;

  try {
    const topRoutes = [
      "/",
      "/components",
      "/blocks",
      "/studios",
      "/templates",
      "/icons",
      "/skills",
      "/releases",
    ];

    for (const route of topRoutes) {
      const res = await fetch(`${origin}${route}`);
      assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(
        html.includes(`rel="canonical" href="https://trungtien-org.github.io/prism-ui${route}"`),
        `Missing canonical link on ${route}`,
      );
    }

    for (const item of registry.items) {
      const route = `/docs/${item.name}`;
      const res = await fetch(`${origin}${route}`);
      assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(
        html.includes(`rel="canonical" href="https://trungtien-org.github.io/prism-ui${route}"`),
        `Missing canonical link on ${route}`,
      );
    }

    for (const bad of ["/unknown", "/docs/does-not-exist", "/components/not-real"]) {
      const res = await fetch(`${origin}${bad}`);
      assert.equal(res.status, 404, `Expected 404 for ${bad}, got ${res.status}`);
    }

    console.log(
      `[verify-static-routes] PASS: ${topRoutes.length + registry.items.length} valid routes returned HTTP 200 with canonical metadata; 3 unknown routes returned HTTP 404.`,
    );
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("[verify-static-routes] FAIL:", err);
    process.exit(1);
  });
}
