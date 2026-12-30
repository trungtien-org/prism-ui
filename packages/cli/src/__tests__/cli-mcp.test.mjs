import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_BIN = path.resolve(__dirname, "../../dist/index.js");
const REPO_ROOT = path.resolve(__dirname, "../../../..");
const LOCAL_REGISTRY = path.join(REPO_ROOT, "apps/web/public/r");

function runCli(args, cwd = REPO_ROOT) {
  return execFileSync(process.execPath, [CLI_BIN, ...args], {
    cwd,
    encoding: "utf8",
  });
}

test("CLI init, list, add --dry-run, and skill list work against local registry", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "prism-cli-test-"));
  try {
    const versionOut = runCli(["--version"], tmpDir).trim();
    assert.equal(versionOut, "2.4.0");

    const initOut = runCli(["init", "--cwd", tmpDir, "--registry", LOCAL_REGISTRY]);
    assert.match(initOut, /Created/);
    assert.ok(fs.existsSync(path.join(tmpDir, "components.json")));

    const listOut = runCli(["list", "--registry", LOCAL_REGISTRY]);
    assert.match(listOut, /optical-card/);
    assert.match(listOut, /spatial-dock/);
    assert.match(listOut, /action-button/);
    assert.match(listOut, /data-table/);
    assert.match(listOut, /optical-404/);

    const dryOut = runCli([
      "add",
      "optical-card",
      "--cwd",
      tmpDir,
      "--registry",
      LOCAL_REGISTRY,
      "--dry-run",
    ]);
    assert.match(dryOut, /Would write/);

    const skillOut = runCli(["skill", "list", "--cwd", REPO_ROOT]);
    assert.match(skillOut, /prism-optical-materials/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI & MCP run 100% standalone from outside the monorepo (os.tmpdir) using bundled dist/assets", async () => {
  const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "prism-outside-"));
  try {
    // 1. CLI list from outside repo with NO --registry flag
    const listOut = runCli(["list"], outsideDir);
    assert.match(listOut, /\b118 items\b/);
    assert.match(listOut, /optical-card/);
    assert.match(listOut, /spatial-dock/);
    assert.match(listOut, /spatial-toolbar/);
    assert.match(listOut, /glass-inspector/);
    assert.match(listOut, /material-picker/);
    assert.match(listOut, /adaptive-surface/);
    assert.match(listOut, /depth-slider/);
    assert.match(listOut, /segmented-control/);
    assert.match(listOut, /slide-to-confirm/);
    assert.match(listOut, /sparkline/);

    // 2. CLI skill list & skill add from outside repo
    const skillListOut = runCli(["skill", "list"], outsideDir);
    assert.match(skillListOut, /10 skills/);
    assert.match(skillListOut, /prism-wcag-glass/);

    const skillAddOut = runCli(["skill", "add", "all", "--cwd", outsideDir], outsideDir);
    assert.match(skillAddOut, /Installed 10 modular skill/);
    assert.ok(
      fs.existsSync(
        path.join(outsideDir, ".agents/skills/prism-wcag-glass/SKILL.md"),
      ),
    );
    assert.ok(
      fs.existsSync(
        path.join(
          outsideDir,
          ".agents/skills/prism-wcag-glass/scripts/audit-contrast.mjs",
        ),
      ),
    );

    // 3. CLI add resolving full-URL registryDependencies from outside repo
    const addOut = runCli(["add", "optical-card", "--cwd", outsideDir], outsideDir);
    assert.match(addOut, /items resolved/);
    assert.ok(
      fs.existsSync(path.join(outsideDir, "src/components/ui/prism/OpticalCard.tsx")),
    );
    assert.ok(
      fs.existsSync(path.join(outsideDir, "src/components/ui/prism/PrismProvider.tsx")),
    );
    assert.ok(
      fs.existsSync(path.join(outsideDir, "src/styles/prism/tokens.css")),
    );

    // 4. MCP server started from outsideDir with NO --registry flag
    const child = spawn(process.execPath, [CLI_BIN, "mcp"], {
      cwd: outsideDir,
      stdio: ["pipe", "pipe", "pipe"],
    });

    const requests = [
      { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
      { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
      {
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: { name: "list_components", arguments: { type: "all" } },
      },
      {
        jsonrpc: "2.0",
        id: 4,
        method: "tools/call",
        params: { name: "list_skills", arguments: { kind: "all" } },
      },
      {
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: { name: "get_skill", arguments: { name: "wcag-glass", includeScript: true } },
      },
      {
        jsonrpc: "2.0",
        id: 6,
        method: "tools/call",
        params: { name: "list_materials_and_tokens", arguments: {} },
      },
      {
        jsonrpc: "2.0",
        id: 7,
        method: "resources/read",
        params: { uri: "prism://llms.txt" },
      },
    ];

    const responses = await new Promise((resolve, reject) => {
      let stdout = "";
      child.stdout.on("data", (chunk) => {
        stdout += chunk.toString("utf8");
      });
      child.on("error", reject);
      child.on("close", () => {
        const lines = stdout
          .trim()
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line));
        resolve(lines);
      });

      for (const req of requests) {
        child.stdin.write(`${JSON.stringify(req)}\n`);
      }
      child.stdin.end();
    });

    assert.equal(responses.length, 7);
    assert.equal(responses[0].result.serverInfo.version, "2.4.0");
    assert.equal(responses[1].result.tools.length, 8);

    const compPayload = JSON.parse(responses[2].result.content[0].text);
    assert.equal(compPayload.degraded, false);
    assert.ok(compPayload.total >= 113, `Expected >= 113 items, got ${compPayload.total}`);

    const skillPayload = JSON.parse(responses[3].result.content[0].text);
    assert.equal(skillPayload.total, 10);

    const oneSkill = JSON.parse(responses[4].result.content[0].text);
    assert.equal(oneSkill.entry.name, "prism-wcag-glass");
    assert.ok(oneSkill.scriptSource.includes("contrastRatio"));

    const materials = JSON.parse(responses[5].result.content[0].text);
    assert.equal(materials.materials.length, 5);
    assert.equal(materials.materials[0].blur, "28px");

    const llmsText = responses[6].result.contents[0].text;
    assert.match(llmsText, /shadcn@latest add/);
    assert.doesNotMatch(llmsText, /\bnpm install prism-ui\b/);
  } finally {
    fs.rmSync(outsideDir, { recursive: true, force: true });
  }
});
