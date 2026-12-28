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

test("CLI stdio MCP server handles initialize, tools/list, tools/call, and resources/read", async () => {
  const child = spawn(
    process.execPath,
    [CLI_BIN, "mcp", "--registry", LOCAL_REGISTRY, "--cwd", REPO_ROOT],
    { stdio: ["pipe", "pipe", "pipe"] },
  );

  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
    { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "list_materials_and_tokens", arguments: {} },
    },
    {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: {
        name: "generate_light_rig_spec",
        arguments: { theme: "liquid-glass", mode: "dark", angle: 120 },
      },
    },
    {
      jsonrpc: "2.0",
      id: 5,
      method: "resources/read",
      params: { uri: "prism://registry.json" },
    },
    {
      jsonrpc: "2.0",
      id: 6,
      method: "tools/call",
      params: { name: "list_components", arguments: { type: "all" } },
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

  assert.equal(responses.length, 6);
  assert.equal(responses[0].result.serverInfo.name, "prism-ui-mcp");
  assert.equal(responses[1].result.tools.length, 8);
  assert.match(responses[2].result.content[0].text, /liquid-glass/);
  assert.match(responses[3].result.content[0].text, /--prism-light-angle/);
  assert.match(responses[4].result.contents[0].text, /prism-ui/);
  const listPayload = JSON.parse(responses[5].result.content[0].text);
  assert.ok(listPayload.total >= 96, `Expected >= 96 registry items, got ${listPayload.total}`);
});
