import fs from "node:fs";
import path from "node:path";
import { runMcpServer } from "./commands/mcp";
import { findLocalRegistryDir, handleSkillCommand } from "./commands/skill";

const CLI_VERSION = "2.2.0";
const DEFAULT_REGISTRY_URL = "https://trungtien-org.github.io/prism-ui/r";
const COMPONENTS_CONFIG_FILE = "components.json";
const BASE_ITEM_NAMES = new Set([
  "prism-styles",
  "prism-provider",
  "prism-icons",
]);

interface ParsedArgs {
  command: string;
  positionals: string[];
  registry?: string;
  cwd: string;
  yes: boolean;
  overwrite: boolean;
  dryRun: boolean;
  out?: string;
  target?: string;
  install: boolean;
  claude: boolean;
  print: boolean;
  list: boolean;
  format: "skill" | "llms";
}

interface RegistryIndexItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
}

interface RegistryFile {
  path: string;
  type: string;
  target?: string;
  content: string;
}

interface RegistryItemPayload extends RegistryIndexItem {
  dependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFile[];
}

interface ComponentsConfig {
  $schema?: string;
  style?: string;
  rsc?: boolean;
  tsx?: boolean;
  tailwind?: {
    config?: string;
    css?: string;
    baseColor?: string;
    cssVariables?: boolean;
  };
  aliases?: Record<string, string>;
  registries?: Record<string, string>;
  [key: string]: unknown;
}

function parseArgs(argv: string[]): ParsedArgs {
  const positionals: string[] = [];
  const envBase = process.env.PRISM_REGISTRY_BASE_URL?.replace(/\/+$/, "");
  let registry =
    process.env.PRISM_REGISTRY_URL ||
    (envBase ? `${envBase}/r` : undefined);
  let cwd = process.cwd();
  let yes = false;
  let overwrite = false;
  let dryRun = false;
  let out: string | undefined;
  let target: string | undefined;
  let install = false;
  let claude = false;
  let print = false;
  let list = false;
  let format: "skill" | "llms" = "skill";

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if ((arg === "--registry" || arg === "-r") && argv[i + 1]) {
      registry = argv[++i];
    } else if (arg === "--cwd" && argv[i + 1]) {
      cwd = path.resolve(argv[++i]);
    } else if (arg === "--out" && argv[i + 1]) {
      out = argv[++i];
    } else if (arg === "--target" && argv[i + 1]) {
      target = argv[++i];
    } else if (arg === "--format" && argv[i + 1]) {
      const value = argv[++i].toLowerCase();
      format = value === "llms" || value === "llms.txt" ? "llms" : "skill";
    } else if (arg === "--yes" || arg === "-y") {
      yes = true;
    } else if (arg === "--overwrite" || arg === "-o") {
      overwrite = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--install") {
      install = true;
    } else if (arg === "--claude") {
      claude = true;
    } else if (arg === "--print") {
      print = true;
    } else if (arg === "--list") {
      list = true;
    } else if (arg === "--help" || arg === "-h") {
      return {
        command: "help",
        positionals: [],
        registry,
        cwd,
        yes,
        overwrite,
        dryRun,
        out,
        target,
        install,
        claude,
        print,
        list,
        format,
      };
    } else if (arg === "--version" || arg === "-v") {
      return {
        command: "version",
        positionals: [],
        registry,
        cwd,
        yes,
        overwrite,
        dryRun,
        out,
        target,
        install,
        claude,
        print,
        list,
        format,
      };
    } else if (!arg.startsWith("-")) {
      positionals.push(arg);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  const command = positionals.shift() || "help";
  return {
    command,
    positionals,
    registry,
    cwd,
    yes,
    overwrite,
    dryRun,
    out,
    target,
    install,
    claude,
    print,
    list,
    format,
  };
}

function isRemoteRegistry(registry: string): boolean {
  return registry.startsWith("http://") || registry.startsWith("https://");
}

function normalizeRegistryEntry(registry: string): string {
  const trimmed = registry.replace(/\/+$/, "");
  if (isRemoteRegistry(trimmed)) {
    return trimmed.endsWith("/{name}.json") ? trimmed : `${trimmed}/{name}.json`;
  }
  return trimmed;
}

function stripTemplateFromRegistry(value: string): string {
  return value.replace(/\/\{name\}\.json$/, "").replace(/\/+$/, "");
}

function readComponentsConfig(cwd: string): ComponentsConfig | null {
  const configPath = path.join(cwd, COMPONENTS_CONFIG_FILE);
  if (!fs.existsSync(configPath)) return null;
  return JSON.parse(fs.readFileSync(configPath, "utf8")) as ComponentsConfig;
}

function resolveRegistry(args: ParsedArgs): string {
  if (args.registry) return stripTemplateFromRegistry(args.registry);
  const config = readComponentsConfig(args.cwd);
  const configured =
    config?.registries?.["@trungtien-org/prism-ui"] ??
    config?.registries?.["@prism-ui"];
  if (configured) return stripTemplateFromRegistry(configured);
  const bundledOrLocal = findLocalRegistryDir(args.cwd);
  if (bundledOrLocal) return bundledOrLocal;
  return DEFAULT_REGISTRY_URL;
}

function normalizeItemName(raw: string): string {
  const trimmed = raw.trim();
  if (/^https?:\/\/.+\/r\/[^/]+\.json$/.test(trimmed)) {
    return trimmed.replace(/^.*\/r\//, "").replace(/\.json$/, "");
  }
  return trimmed
    .replace(/^@trungtien-org\/prism-ui\//, "")
    .replace(/^@prism-ui\//, "")
    .replace(/\.json$/, "");
}

function resolveSafeOutputPath(cwd: string, targetRel: string): string {
  const resolvedCwd = path.resolve(cwd);
  const resolvedOut = path.resolve(resolvedCwd, targetRel);
  const relative = path.relative(resolvedCwd, resolvedOut);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Refusing to write outside project root: ${targetRel}`);
  }
  return resolvedOut;
}

async function fetchJson<T>(registry: string, filename: string): Promise<T> {
  if (!isRemoteRegistry(registry)) {
    const filePath = path.resolve(registry, filename);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Local registry file not found: ${filePath}`);
    }
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  }

  const url = `${registry.replace(/\/+$/, "")}/${filename}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url} (HTTP ${response.status})`);
  }
  return (await response.json()) as T;
}

function printHelp(): void {
  console.log(`@trungtien-org/prism-ui-cli v${CLI_VERSION}

Usage:
  prism-ui init [--cwd <dir>] [--registry <url|path>] [-y] [-o]
  prism-ui add <name...> [--cwd <dir>] [--registry <url|path>] [--dry-run] [-y] [-o]
  prism-ui list [--cwd <dir>] [--registry <url|path>]
  prism-ui skill add <all|slug...> [--target <dir> | --claude] [--cwd <dir>] [-o]
  prism-ui skill list [--cwd <dir>]
  prism-ui mcp [--registry <url|path>] [--cwd <dir>]
  prism-ui --version | --help
`);
}

function handleInit(args: ParsedArgs): void {
  const configPath = path.join(args.cwd, COMPONENTS_CONFIG_FILE);
  const registryValue = normalizeRegistryEntry(resolveRegistry(args));
  const exists = fs.existsSync(configPath);

  fs.mkdirSync(args.cwd, { recursive: true });

  if (exists && !args.overwrite) {
    const existing = readComponentsConfig(args.cwd) ?? {};
    const updated: ComponentsConfig = {
      ...existing,
      registries: {
        ...(existing.registries ?? {}),
        "@prism-ui": registryValue,
      },
    };
    fs.writeFileSync(configPath, `${JSON.stringify(updated, null, 2)}\n`, "utf8");
    console.log(`[prism-ui] Updated ${COMPONENTS_CONFIG_FILE} with @prism-ui registry`);
  } else {
    const config: ComponentsConfig = {
      $schema: "https://ui.shadcn.com/schema.json",
      style: "new-york",
      rsc: false,
      tsx: true,
      tailwind: {
        config: "",
        css: "src/styles/index.css",
        baseColor: "slate",
        cssVariables: true,
      },
      aliases: {
        components: "@/components",
        utils: "@/lib/utils",
        ui: "@/components/ui",
        lib: "@/lib",
        hooks: "@/hooks",
      },
      registries: {
        "@prism-ui": registryValue,
      },
    };
    fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
    console.log(`[prism-ui] ${exists ? "Overwrote" : "Created"} ${configPath}`);
  }
}

function classifyGroup(item: RegistryIndexItem): "base" | "ui" | "block" {
  if (item.type === "registry:block") return "block";
  if (item.type === "registry:style" || BASE_ITEM_NAMES.has(item.name)) {
    return "base";
  }
  return "ui";
}

async function handleList(args: ParsedArgs): Promise<void> {
  const registry = resolveRegistry(args);
  const index = await fetchJson<{ items: RegistryIndexItem[] }>(
    registry,
    "registry.json",
  );
  const groups: Record<"base" | "ui" | "block", RegistryIndexItem[]> = {
    base: [],
    ui: [],
    block: [],
  };
  for (const item of index.items) {
    groups[classifyGroup(item)].push(item);
  }
  console.log(`Prism UI registry (${registry}) — ${index.items.length} items:`);
  for (const key of ["base", "ui", "block"] as const) {
    console.log(`\n[${key}] (${groups[key].length})`);
    for (const item of groups[key]) {
      console.log(`  - ${item.name.padEnd(26)} ${item.description ?? ""}`);
    }
  }
}

async function handleAdd(args: ParsedArgs): Promise<void> {
  if (args.positionals.length === 0) {
    console.error("Usage: prism-ui add <name...> [--registry <url|path>] [--dry-run] [-o]");
    process.exitCode = 1;
    return;
  }

  const registry = resolveRegistry(args);
  const visited = new Set<string>();
  const requiredDeps = new Set<string>();
  let written = 0;
  let skipped = 0;

  const installItem = async (rawName: string): Promise<void> => {
    const name = normalizeItemName(rawName);
    if (!name || visited.has(name)) return;
    visited.add(name);

    const payload = await fetchJson<RegistryItemPayload>(registry, `${name}.json`);
    for (const dep of payload.registryDependencies ?? []) {
      await installItem(dep);
    }

    for (const file of payload.files ?? []) {
      const strippedPath = file.path.replace(/^(?:ui|lib)\//, "");
      const targetRel =
        file.target ??
        (file.type === "registry:lib"
          ? path.join("src/lib", strippedPath)
          : path.join("src/components/ui", strippedPath));
      const outPath = resolveSafeOutputPath(args.cwd, targetRel);
      const exists = fs.existsSync(outPath);

      if (exists && !args.overwrite) {
        skipped += 1;
        continue;
      }

      if (args.dryRun) {
        console.log(`[prism-ui] [dry-run] Would write ${targetRel}`);
        written += 1;
        continue;
      }

      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, file.content, "utf8");
      console.log(`[prism-ui] Added ${targetRel}`);
      written += 1;
    }

    for (const dep of payload.dependencies ?? []) {
      requiredDeps.add(dep);
    }
  };

  for (const name of args.positionals) {
    await installItem(name);
  }

  console.log(
    `[prism-ui] ${args.dryRun ? "Dry run" : "Done"} (${written} written, ${skipped} skipped, ${visited.size} items resolved).`,
  );
  if (requiredDeps.size > 0) {
    console.log(
      `[prism-ui] Required npm packages: ${Array.from(requiredDeps).sort().join(", ")}`,
    );
  }
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  switch (args.command) {
    case "init":
      handleInit(args);
      break;
    case "add":
      await handleAdd(args);
      break;
    case "list":
      await handleList(args);
      break;
    case "skill": {
      const registry = resolveRegistry(args);
      const [action, ...skillArgs] = args.positionals;
      await handleSkillCommand({
        registry,
        cwd: args.cwd,
        action,
        skillArgs,
        out: args.out,
        target: args.target,
        install: args.install,
        claude: args.claude,
        print: args.print,
        list: args.list,
        overwrite: args.overwrite,
        format: args.format,
      });
      break;
    }
    case "mcp":
      await runMcpServer({ registry: args.registry, cwd: args.cwd });
      break;
    case "version":
      console.log(CLI_VERSION);
      break;
    case "help":
    default:
      printHelp();
      break;
  }
}

main().catch((error: unknown) => {
  console.error(`[prism-ui] Error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
