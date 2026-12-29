import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "tsup";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node22",
  clean: true,
  sourcemap: false,
  banner: {
    js: "#!/usr/bin/env node",
  },
  async onSuccess() {
    const assetsDir = path.join(__dirname, "dist", "assets");
    fs.rmSync(assetsDir, { recursive: true, force: true });
    fs.mkdirSync(assetsDir, { recursive: true });

    const registrySrc = path.join(REPO_ROOT, "apps", "web", "public", "r");
    const llmsSrc = path.join(REPO_ROOT, "apps", "web", "public", "llms.txt");
    const skillsSrc = path.join(REPO_ROOT, "skills");

    copyDirRecursive(registrySrc, path.join(assetsDir, "r"));
    if (fs.existsSync(llmsSrc)) {
      fs.copyFileSync(llmsSrc, path.join(assetsDir, "llms.txt"));
    }
    copyDirRecursive(skillsSrc, path.join(assetsDir, "skills"));
  },
});
