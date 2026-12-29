import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type OpticalGuideTopic =
  | "overview"
  | "materials"
  | "light-rig"
  | "wcag-glass"
  | "typography"
  | "mcp";

export type SkillKind = "executable" | "playbook";

export interface ModularSkillEntry {
  name: string;
  slug: string;
  title: string;
  titleVi: string;
  summary: string;
  summaryVi: string;
  category: string;
  kind: SkillKind;
  featured: boolean;
  updated: string;
  path: string;
  script: string | null;
  scriptCommand: string | null;
  installCommand: string;
  tags: string[];
}

export interface SkillCatalog {
  version: string;
  updated: string;
  repo: string;
  total: number;
  counts: { executable: number; playbook: number };
  categories: Array<{ id: string; label: string; labelVi: string }>;
  skills: ModularSkillEntry[];
}

export interface SkillCommandOptions {
  registry: string;
  cwd: string;
  action?: string;
  skillArgs?: string[];
  out?: string;
  target?: string;
  install: boolean;
  claude: boolean;
  print: boolean;
  list: boolean;
  overwrite: boolean;
  format: "skill" | "llms";
}

function getModuleDir(): string {
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return process.cwd();
  }
}

export function findBundledAssetsDir(): string | null {
  const modDir = getModuleDir();
  const candidates = [
    path.join(modDir, "assets"),
    path.resolve(modDir, "..", "assets"),
    path.resolve(modDir, "..", "dist", "assets"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(dir)) return dir;
  }
  return null;
}

export function findSkillsRootDir(cwd: string = process.cwd()): string | null {
  const bundled = findBundledAssetsDir();
  if (bundled) {
    const bundledSkills = path.join(bundled, "skills");
    if (fs.existsSync(path.join(bundledSkills, "catalog.json"))) {
      return bundledSkills;
    }
  }

  const roots = [cwd, getModuleDir()];
  const visited = new Set<string>();

  for (const start of roots) {
    let current = path.resolve(start);
    for (let depth = 0; depth < 8; depth++) {
      if (visited.has(current)) break;
      visited.add(current);

      const candidate = path.join(current, "skills");
      if (fs.existsSync(path.join(candidate, "catalog.json"))) {
        return candidate;
      }

      const parent = path.dirname(current);
      if (parent === current) break;
      current = parent;
    }
  }
  return null;
}

export function findLocalRegistryDir(cwd: string = process.cwd()): string | null {
  const roots = [cwd, getModuleDir()];
  const visited = new Set<string>();

  for (const start of roots) {
    let current = path.resolve(start);
    for (let depth = 0; depth < 8; depth++) {
      if (visited.has(current)) break;
      visited.add(current);

      const candidate = path.join(current, "apps", "web", "public", "r");
      if (fs.existsSync(path.join(candidate, "registry.json"))) {
        return candidate;
      }

      const parent = path.dirname(current);
      if (parent === current) break;
      current = parent;
    }
  }

  const bundled = findBundledAssetsDir();
  if (bundled) {
    const bundledReg = path.join(bundled, "r");
    if (fs.existsSync(path.join(bundledReg, "registry.json"))) {
      return bundledReg;
    }
  }

  return null;
}

export function findBundledLlmsPath(): string | null {
  const bundled = findBundledAssetsDir();
  if (bundled) {
    const llms = path.join(bundled, "llms.txt");
    if (fs.existsSync(llms)) return llms;
  }
  return null;
}

export function normalizeSkillName(raw: string): string {
  const clean = raw.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  if (!clean) return "";
  return clean.startsWith("prism-") ? clean : `prism-${clean}`;
}

export function loadSkillCatalog(cwd: string = process.cwd()): {
  catalog: SkillCatalog;
  skillsRoot: string | null;
  repoRoot: string | null;
  source: "local" | "bundled" | "empty";
} {
  const skillsRoot = findSkillsRootDir(cwd);
  if (skillsRoot) {
    const catalogPath = path.join(skillsRoot, "catalog.json");
    const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8")) as SkillCatalog;
    const isBundled = skillsRoot.includes(`${path.sep}assets${path.sep}skills`);
    return {
      catalog,
      skillsRoot,
      repoRoot: path.dirname(skillsRoot),
      source: isBundled ? "bundled" : "local",
    };
  }
  return {
    catalog: {
      version: "2.3.0",
      updated: "2026-12-29",
      repo: "trungtien-org/prism-ui",
      total: 0,
      counts: { executable: 0, playbook: 0 },
      categories: [],
      skills: [],
    },
    skillsRoot: null,
    repoRoot: null,
    source: "empty",
  };
}

export function filterModularSkills(
  catalog: SkillCatalog,
  filters: { kind?: string; category?: string; query?: string } = {},
): ModularSkillEntry[] {
  const kind = (filters.kind ?? "all").trim().toLowerCase();
  const category = (filters.category ?? "").trim().toLowerCase();
  const query = (filters.query ?? "").trim().toLowerCase();

  return catalog.skills.filter((skill) => {
    if (kind !== "all" && kind !== "" && skill.kind !== kind) return false;
    if (category && category !== "all" && skill.category.toLowerCase() !== category) {
      return false;
    }
    if (query) {
      const hay = [
        skill.name,
        skill.slug,
        skill.title,
        skill.titleVi,
        skill.summary,
        skill.summaryVi,
        skill.category,
        skill.kind,
        ...skill.tags,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function loadModularSkill(
  rawName: string,
  options: { cwd?: string; includeScript?: boolean } = {},
): {
  entry: ModularSkillEntry;
  content: string;
  scriptPath: string | null;
  scriptSource: string | null;
  source: "local";
} {
  const { catalog, repoRoot } = loadSkillCatalog(options.cwd);
  const normalized = normalizeSkillName(rawName);
  const entry = catalog.skills.find(
    (item) => item.name === normalized || item.slug === rawName.trim().toLowerCase(),
  );
  if (!entry || !repoRoot) {
    const valid = catalog.skills.map((s) => s.slug).join(", ");
    throw new Error(
      `Skill "${rawName}" not found.${valid ? ` Available skills: ${valid}` : ""}`,
    );
  }

  const skillFilePath = path.resolve(repoRoot, entry.path);
  if (!fs.existsSync(skillFilePath)) {
    throw new Error(`Skill file missing on disk: ${skillFilePath}`);
  }
  const content = fs.readFileSync(skillFilePath, "utf8");

  let scriptSource: string | null = null;
  if (options.includeScript && entry.script) {
    const absScript = path.resolve(repoRoot, entry.script);
    if (fs.existsSync(absScript)) {
      scriptSource = fs.readFileSync(absScript, "utf8");
    }
  }

  return {
    entry,
    content,
    scriptPath: entry.script,
    scriptSource,
    source: "local",
  };
}

export function loadOpticalGuide(
  topic: OpticalGuideTopic = "overview",
  cwd: string = process.cwd(),
): { topic: OpticalGuideTopic; content: string; source: "local" | "embedded" } {
  const skillsRoot = findSkillsRootDir(cwd);
  const topicMap: Record<OpticalGuideTopic, string> = {
    overview: "prism-ui/SKILL.md",
    materials: "prism-optical-materials/SKILL.md",
    "light-rig": "prism-light-rig/SKILL.md",
    "wcag-glass": "prism-wcag-glass/SKILL.md",
    typography: "prism-bilingual-typography/SKILL.md",
    mcp: "prism-mcp-integration/SKILL.md",
  };

  if (skillsRoot) {
    const target = path.join(skillsRoot, topicMap[topic]);
    if (fs.existsSync(target)) {
      return {
        topic,
        content: fs.readFileSync(target, "utf8"),
        source: "local",
      };
    }
  }

  return {
    topic,
    source: "embedded",
    content: `# Prism UI Optical Guide (${topic})

Install via shadcn Registry: \`npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json\`.
Wrap your app in \`<PrismProvider defaultTheme="liquid-glass" defaultMode="dark" defaultLightMode="pointer">\` and import \`"./styles/prism/index.css"\` (or \`"@trungtien-org/prism-ui/styles.css"\`).
Supported materials: \`liquid-glass\`, \`acrylic\`, \`ceramic\`, \`anodized\`, \`obsidian\`.
Honor WCAG AA contrast floors (>= 4.5:1), \`prefers-reduced-transparency\`, \`prefers-reduced-motion\`, and Vietnamese diacritic-safe line-heights (>= 1.22 display, >= 1.5 body).
`,
  };
}

function printModularSkillsList(cwd: string): void {
  const { catalog, skillsRoot } = loadSkillCatalog(cwd);
  if (catalog.skills.length === 0) {
    console.log("Modular prism-* skills: (catalog.json not found locally)");
    return;
  }
  console.log(
    `Prism UI Modular Skills (${skillsRoot ?? "embedded"}) — ${catalog.total} skills (${catalog.counts.executable} executable, ${catalog.counts.playbook} playbook):`,
  );
  for (const skill of catalog.skills) {
    const badge = skill.kind === "executable" ? "[executable]" : "[playbook]  ";
    console.log(
      `  - ${skill.name.padEnd(28)} ${badge} ${skill.title} (${skill.category})`,
    );
  }
  console.log(
    "\nInstall: prism-ui skill add all | prism-ui skill add <slug...> [--claude | --target <dir>]",
  );
}

function handleSkillAdd(options: SkillCommandOptions): void {
  const requested = (options.skillArgs ?? []).map((s) => s.trim()).filter(Boolean);
  if (requested.length === 0) {
    console.error(
      "Usage: prism-ui skill add <all|slug...> [--claude | --target <dir>] [--cwd <dir>] [-o]",
    );
    process.exitCode = 1;
    return;
  }

  const { catalog, repoRoot } = loadSkillCatalog(options.cwd);
  if (!repoRoot || catalog.skills.length === 0) {
    throw new Error(
      "Modular skills catalog (skills/catalog.json) not found in local workspace.",
    );
  }

  let selected: ModularSkillEntry[];
  if (requested.some((r) => r.toLowerCase() === "all")) {
    selected = catalog.skills;
  } else {
    const unique = new Map<string, ModularSkillEntry>();
    for (const raw of requested) {
      const normalized = normalizeSkillName(raw);
      const match = catalog.skills.find(
        (s) => s.name === normalized || s.slug === raw.toLowerCase(),
      );
      if (!match) {
        const valid = catalog.skills.map((s) => s.slug).join(", ");
        throw new Error(`Unknown skill "${raw}". Valid slugs: ${valid}`);
      }
      unique.set(match.name, match);
    }
    selected = Array.from(unique.values());
  }

  const defaultBaseRel = options.claude ? ".claude/skills" : ".agents/skills";
  const targetBaseDir = options.target
    ? path.isAbsolute(options.target)
      ? path.resolve(options.target)
      : path.resolve(options.cwd, options.target)
    : path.resolve(options.cwd, defaultBaseRel);

  let filesWritten = 0;
  let filesSkipped = 0;
  let scriptsInstalled = 0;

  for (const skill of selected) {
    const srcSkillPath = path.resolve(repoRoot, skill.path);
    const destSkillDir = path.join(targetBaseDir, skill.name);
    const destSkillPath = path.join(destSkillDir, "SKILL.md");

    if (fs.existsSync(destSkillPath) && !options.overwrite) {
      filesSkipped += 1;
    } else {
      fs.mkdirSync(destSkillDir, { recursive: true });
      fs.copyFileSync(srcSkillPath, destSkillPath);
      filesWritten += 1;
    }

    if (skill.script) {
      const srcScriptPath = path.resolve(repoRoot, skill.script);
      if (fs.existsSync(srcScriptPath)) {
        const destScriptDir = path.join(destSkillDir, "scripts");
        const destScriptPath = path.join(destScriptDir, path.basename(srcScriptPath));
        if (fs.existsSync(destScriptPath) && !options.overwrite) {
          filesSkipped += 1;
        } else {
          fs.mkdirSync(destScriptDir, { recursive: true });
          fs.copyFileSync(srcScriptPath, destScriptPath);
          filesWritten += 1;
          scriptsInstalled += 1;
        }
      }
    }
  }

  console.log(
    `[prism-ui] Installed ${selected.length} modular skill(s) (${filesWritten} written, ${filesSkipped} skipped, ${scriptsInstalled} executable script(s)) at ${targetBaseDir}`,
  );
}

export async function handleSkillCommand(options: SkillCommandOptions): Promise<void> {
  const action = (options.action ?? "").trim().toLowerCase();

  if (action === "add") {
    handleSkillAdd(options);
    return;
  }

  if (action === "list" || options.list) {
    printModularSkillsList(options.cwd);
    return;
  }

  if (options.print || !options.install) {
    const guide = loadOpticalGuide("overview", options.cwd);
    process.stdout.write(guide.content.endsWith("\n") ? guide.content : `${guide.content}\n`);
    return;
  }

  // Install all skills when --install is passed
  handleSkillAdd({ ...options, skillArgs: ["all"] });
}
