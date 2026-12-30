import fs from "node:fs";
import path from "node:path";
import {
  filterModularSkills,
  findBundledLlmsPath,
  findLocalRegistryDir,
  loadModularSkill,
  loadOpticalGuide,
  loadSkillCatalog,
  type OpticalGuideTopic,
} from "./skill";

const MCP_PROTOCOL_VERSION = "2024-11-05";
const SERVER_INFO = {
  name: "prism-ui-mcp",
  version: "2.4.0",
};

const BASE_ITEM_NAMES = new Set([
  "prism-styles",
  "prism-provider",
  "prism-icons",
]);

type FramingMode = "ndjson" | "content-length";

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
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

interface RegistryIndex {
  name?: string;
  homepage?: string;
  items: RegistryIndexItem[];
}

const OFFLINE_FALLBACK_ITEMS: RegistryIndexItem[] = [
  {
    name: "prism-styles",
    type: "registry:style",
    title: "Prism Styles & 5 Architectural Materials",
    description: "Core --prism-* optical tokens and 5 Light/Dark material themes.",
  },
  {
    name: "prism-provider",
    type: "registry:ui",
    title: "PrismProvider, LightRig & Acoustic Synth",
    description: "Theme, mode, pointer Light Rig, refraction, and Web Audio acoustics.",
  },
  {
    name: "prism-icons",
    type: "registry:ui",
    title: "Prism Geometric Icons",
    description: "76 minimal geometric 1.65px-stroke SVG icons.",
  },
];

const VALID_TOPICS: readonly OpticalGuideTopic[] = [
  "overview",
  "materials",
  "light-rig",
  "wcag-glass",
  "typography",
  "mcp",
];

const MATERIALS_AND_TOKENS_PAYLOAD = {
  materials: [
    {
      id: "liquid-glass",
      name: "Liquid Glass",
      optics: "visionOS optical crystal with chromatic specular rim and SVG refraction",
      blur: "28px",
      cardRadius: "26px",
      lightAccent: "#1d4ed8",
      darkAccent: "#38bdf8",
    },
    {
      id: "acrylic",
      name: "Acrylic",
      optics: "Architectural frosted PMMA mica slab with fine micro-noise diffusion",
      blur: "18px",
      cardRadius: "14px",
      lightAccent: "#4f46e5",
      darkAccent: "#818cf8",
    },
    {
      id: "ceramic",
      name: "Ceramic",
      optics: "100% opaque Japanese matte glazed porcelain with warm sculpted clay elevation",
      blur: "0px",
      cardRadius: "20px",
      lightAccent: "#a23f1d",
      darkAccent: "#e0764e",
    },
    {
      id: "anodized",
      name: "Anodized",
      optics: "100% opaque CNC brushed aluminum & liquid-metal titanium anisotropic sheen",
      blur: "0px",
      cardRadius: "8px",
      lightAccent: "#0c5e73",
      darkAccent: "#22d3ee",
    },
    {
      id: "obsidian",
      name: "Obsidian",
      optics: "Volcanic piano black with razor 1px white-silver spotlight hairline",
      blur: "10px",
      cardRadius: "12px",
      lightAccent: "#14141c",
      darkAccent: "#e6e6f2",
    },
  ],
  lightModes: ["pointer", "ambient", "fixed"],
  refractionLevels: ["off", "subtle", "vivid"],
  cssTokens: [
    "--prism-bg",
    "--prism-surface",
    "--prism-surface-elevated",
    "--prism-surface-inset",
    "--prism-fg",
    "--prism-fg-secondary",
    "--prism-muted",
    "--prism-border",
    "--prism-border-strong",
    "--prism-specular",
    "--prism-accent",
    "--prism-light-x",
    "--prism-light-y",
    "--prism-light-angle",
    "--prism-light-intensity",
    "--prism-blur",
    "--prism-inset-pad",
    "--prism-radius-inner",
    "--prism-radius-inner-sm",
  ],
  primitives: [
    ".prism-canvas",
    ".prism-surface",
    ".prism-surface-elevated",
    ".prism-specular-card",
    ".prism-well",
    ".prism-inset",
    ".prism-fold",
    ".prism-popup-surface",
    ".prism-touch-target",
    ".prism-interactive",
    ".prism-refract-lens",
  ],
  sounds: [
    "tap",
    "glass",
    "ceramic",
    "toggle",
    "confirm",
    "soft",
    "tick",
    "open",
    "close",
    "error",
  ],
};

const MCP_TOOLS = [
  {
    name: "list_components",
    description: "List Prism UI registry components and signature optical blocks, optionally filtered by type.",
    inputSchema: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: ["all", "base", "ui", "block"],
          description: "Filter items by group (default: all).",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "search_components",
    description: "Search Prism UI components and optical blocks by name, title, or description.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Case-insensitive search keyword.",
        },
      },
      required: ["query"],
      additionalProperties: false,
    },
  },
  {
    name: "get_component",
    description: "Fetch metadata, dependencies, file paths, and optional source code for one registry item.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Registry item name (e.g. optical-card, spatial-dock, button).",
        },
        includeCode: {
          type: "boolean",
          description: "Include full source code when true (default: false).",
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
  {
    name: "list_materials_and_tokens",
    description: "Return Prism UI's 5 optical materials, Light Rig modes, refraction levels, CSS tokens, primitives, and acoustic cues.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_optical_guide",
    description: "Read Prism UI optical design, Light Rig, WCAG glass contrast, Vietnamese typography, or MCP setup guides.",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          enum: ["overview", "materials", "light-rig", "wcag-glass", "typography", "mcp"],
          description: "Guide topic (default: overview).",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "generate_light_rig_spec",
    description: "Generate calibrated Light Rig CSS variables and a ready-to-paste <PrismProvider> + <OpticalCard> JSX snippet.",
    inputSchema: {
      type: "object",
      properties: {
        theme: {
          type: "string",
          enum: ["liquid-glass", "acrylic", "ceramic", "anodized", "obsidian"],
          description: "Material theme.",
        },
        mode: {
          type: "string",
          enum: ["light", "dark"],
          description: "Color mode (default: dark).",
        },
        angle: {
          type: "number",
          description: "Specular light azimuth in degrees 0-360 (default: 135).",
        },
        refraction: {
          type: "string",
          enum: ["off", "subtle", "vivid"],
          description: "Lens refraction mode (default: subtle).",
        },
      },
      required: ["theme"],
      additionalProperties: false,
    },
  },
  {
    name: "list_skills",
    description: "List Prism UI's modular prism-* AI skills, filtered by kind, category, or search query.",
    inputSchema: {
      type: "object",
      properties: {
        kind: {
          type: "string",
          enum: ["all", "executable", "playbook"],
        },
        category: { type: "string" },
        query: { type: "string" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "get_skill",
    description: "Read the full SKILL.md and optional executable audit script for a prism-* skill.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
        includeScript: { type: "boolean" },
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
] as const;

const MCP_RESOURCES = [
  {
    uri: "prism://llms.txt",
    name: "Prism UI llms.txt",
    description: "Generated Prism UI overview and full component registry catalog.",
    mimeType: "text/markdown",
  },
  {
    uri: "prism://registry.json",
    name: "Prism UI Registry Index",
    description: "shadcn-compatible registry JSON index of all Prism UI items.",
    mimeType: "application/json",
  },
  {
    uri: "prism://skills/SKILL.md",
    name: "Prism UI AI Skill",
    description: "Open-source Prism UI optical design and engineering skill guide.",
    mimeType: "text/markdown",
  },
] as const;

function isRemote(target: string): boolean {
  return target.startsWith("http://") || target.startsWith("https://");
}

function classifyGroup(item: RegistryIndexItem): "base" | "ui" | "block" {
  if (item.type === "registry:block") return "block";
  if (item.type === "registry:style" || BASE_ITEM_NAMES.has(item.name)) {
    return "base";
  }
  return "ui";
}

function normalizeName(raw: string): string {
  return raw.trim().replace(/^@prism-ui\//, "").replace(/\.json$/, "");
}

function resolveRegistrySource(explicitRegistry: string | undefined, cwd: string): string {
  if (explicitRegistry) {
    return explicitRegistry.replace(/\/\{name\}\.json$/, "").replace(/\/+$/, "");
  }
  const local = findLocalRegistryDir(cwd);
  if (local) return local;
  return "https://trungtien-org.github.io/prism-ui/r";
}

async function readRegistryJson<T>(source: string, filename: string): Promise<T> {
  if (!isRemote(source)) {
    const filePath = path.resolve(source, filename);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Local registry file not found: ${filePath}`);
    }
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  }
  const url = `${source.replace(/\/+$/, "")}/${filename}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url} (HTTP ${response.status})`);
  }
  return (await response.json()) as T;
}

async function loadRegistryIndex(
  source: string,
): Promise<{ index: RegistryIndex; origin: string; degraded?: boolean }> {
  try {
    const index = await readRegistryJson<RegistryIndex>(source, "registry.json");
    return { index, origin: source };
  } catch {
    return {
      index: { name: "prism-ui", items: OFFLINE_FALLBACK_ITEMS },
      origin: "offline-fallback",
      degraded: true,
    };
  }
}

async function loadLlmsText(source: string, cwd: string): Promise<string> {
  try {
    if (!isRemote(source)) {
      const candidate = path.resolve(source, "..", "llms.txt");
      if (fs.existsSync(candidate)) {
        return fs.readFileSync(candidate, "utf8");
      }
    } else {
      const url = `${source.replace(/\/+$/, "")}/../llms.txt`;
      const response = await fetch(url);
      if (response.ok) return await response.text();
    }
  } catch {
    // fallback below
  }
  const bundledLlms = findBundledLlmsPath();
  if (bundledLlms) {
    return fs.readFileSync(bundledLlms, "utf8");
  }
  return loadOpticalGuide("overview", cwd).content;
}

function generateLightRigSpec(args: Record<string, unknown>) {
  const theme = String(args.theme ?? "liquid-glass");
  const mode = String(args.mode ?? "dark");
  const refraction = String(args.refraction ?? "subtle");
  const rawAngle = typeof args.angle === "number" && Number.isFinite(args.angle) ? args.angle : 135;
  const angle = ((rawAngle % 360) + 360) % 360;
  const rad = ((angle - 90) * Math.PI) / 180;
  const x = Number((50 + Math.cos(rad) * 38).toFixed(1));
  const y = Number((50 + Math.sin(rad) * 38).toFixed(1));

  return {
    theme,
    mode,
    refraction,
    cssVariables: {
      "--prism-light-x": `${x}%`,
      "--prism-light-y": `${y}%`,
      "--prism-light-angle": `${angle}deg`,
      "--prism-light-intensity": "0.82",
    },
    jsxSnippet: `<PrismProvider defaultTheme="${theme}" defaultMode="${mode}" defaultLightMode="pointer" defaultRefraction="${refraction}">
  <OpticalCard tilt chromatic>
    <h3>Optical Surface</h3>
  </OpticalCard>
</PrismProvider>`,
  };
}

function writeResponse(
  framing: FramingMode,
  payload: Record<string, unknown>,
): void {
  const json = JSON.stringify(payload);
  if (framing === "content-length") {
    const byteLength = Buffer.byteLength(json, "utf8");
    process.stdout.write(`Content-Length: ${byteLength}\r\n\r\n${json}`);
  } else {
    process.stdout.write(`${json}\n`);
  }
}

export interface McpServerOptions {
  registry?: string;
  cwd: string;
}

export async function runMcpServer(options: McpServerOptions): Promise<void> {
  const registrySource = resolveRegistrySource(options.registry, options.cwd);
  let framing: FramingMode = "ndjson";

  const handleToolCall = async (
    toolName: string,
    args: Record<string, unknown>,
  ): Promise<{ content: Array<{ type: "text"; text: string }>; isError?: boolean }> => {
    const textResult = (data: unknown) => ({
      content: [
        {
          type: "text" as const,
          text: typeof data === "string" ? data : JSON.stringify(data, null, 2),
        },
      ],
    });

    switch (toolName) {
      case "list_components": {
        const filterType = String(args.type ?? "all");
        const { index, origin, degraded } = await loadRegistryIndex(registrySource);
        const mapped = index.items
          .map((item) => ({
            name: item.name,
            group: classifyGroup(item),
            type: item.type,
            title: item.title ?? item.name,
            description: item.description ?? "",
          }))
          .filter((item) => filterType === "all" || item.group === filterType);
        return textResult({
          source: origin,
          degraded: Boolean(degraded),
          filter: filterType,
          total: mapped.length,
          items: mapped,
        });
      }

      case "search_components": {
        const query = String(args.query ?? "").trim().toLowerCase();
        if (!query) {
          return {
            content: [{ type: "text", text: "Parameter 'query' must be non-empty." }],
            isError: true,
          };
        }
        const { index, origin } = await loadRegistryIndex(registrySource);
        const matches = index.items
          .filter((item) =>
            `${item.name} ${item.title ?? ""} ${item.description ?? ""}`
              .toLowerCase()
              .includes(query),
          )
          .map((item) => ({
            name: item.name,
            group: classifyGroup(item),
            title: item.title ?? item.name,
            description: item.description ?? "",
          }));
        return textResult({ source: origin, query, total: matches.length, matches });
      }

      case "get_component": {
        const name = normalizeName(String(args.name ?? ""));
        if (!name) {
          return {
            content: [{ type: "text", text: "Parameter 'name' is required." }],
            isError: true,
          };
        }
        const includeCode = Boolean(args.includeCode);
        const payload = await readRegistryJson<RegistryItemPayload>(
          registrySource,
          `${name}.json`,
        );
        const files = (payload.files ?? []).map((file) =>
          includeCode
            ? file
            : {
                path: file.path,
                type: file.type,
                target: file.target,
                bytes: Buffer.byteLength(file.content ?? "", "utf8"),
              },
        );
        return textResult({
          name: payload.name,
          group: classifyGroup(payload),
          type: payload.type,
          title: payload.title,
          description: payload.description,
          dependencies: payload.dependencies ?? [],
          registryDependencies: payload.registryDependencies ?? [],
          files,
        });
      }

      case "list_materials_and_tokens":
        return textResult(MATERIALS_AND_TOKENS_PAYLOAD);

      case "get_optical_guide": {
        const rawTopic = typeof args.topic === "string" ? args.topic : "overview";
        const topic: OpticalGuideTopic = VALID_TOPICS.includes(rawTopic as OpticalGuideTopic)
          ? (rawTopic as OpticalGuideTopic)
          : "overview";
        const guide = loadOpticalGuide(topic, options.cwd);
        return textResult(guide.content);
      }

      case "generate_light_rig_spec":
        return textResult(generateLightRigSpec(args));

      case "list_skills": {
        const { catalog, source } = loadSkillCatalog(options.cwd);
        const skills = filterModularSkills(catalog, {
          kind: typeof args.kind === "string" ? args.kind : "all",
          category: typeof args.category === "string" ? args.category : undefined,
          query: typeof args.query === "string" ? args.query : undefined,
        });
        return textResult({
          source,
          total: skills.length,
          catalogTotal: catalog.total,
          counts: catalog.counts,
          categories: catalog.categories,
          skills,
        });
      }

      case "get_skill": {
        const rawName = String(args.name ?? "").trim();
        if (!rawName) {
          return {
            content: [{ type: "text", text: "Parameter 'name' is required." }],
            isError: true,
          };
        }
        const loaded = loadModularSkill(rawName, {
          cwd: options.cwd,
          includeScript: Boolean(args.includeScript),
        });
        return textResult(loaded);
      }

      default:
        return {
          content: [{ type: "text", text: `Unknown tool: ${toolName}` }],
          isError: true,
        };
    }
  };

  const handleRequest = async (req: JsonRpcRequest): Promise<void> => {
    const { id, method, params = {} } = req;

    if (id === undefined || method.startsWith("notifications/")) {
      return;
    }

    try {
      switch (method) {
        case "initialize":
          writeResponse(framing, {
            jsonrpc: "2.0",
            id,
            result: {
              protocolVersion: MCP_PROTOCOL_VERSION,
              capabilities: {
                tools: { listChanged: false },
                resources: { subscribe: false, listChanged: false },
              },
              serverInfo: SERVER_INFO,
            },
          });
          return;

        case "ping":
          writeResponse(framing, { jsonrpc: "2.0", id, result: {} });
          return;

        case "tools/list":
          writeResponse(framing, {
            jsonrpc: "2.0",
            id,
            result: { tools: MCP_TOOLS },
          });
          return;

        case "tools/call": {
          const toolName = String(params.name ?? "");
          const toolArgs =
            params.arguments && typeof params.arguments === "object"
              ? (params.arguments as Record<string, unknown>)
              : {};
          const result = await handleToolCall(toolName, toolArgs);
          writeResponse(framing, { jsonrpc: "2.0", id, result });
          return;
        }

        case "resources/list":
          writeResponse(framing, {
            jsonrpc: "2.0",
            id,
            result: { resources: MCP_RESOURCES },
          });
          return;

        case "resources/read": {
          const uri = String(params.uri ?? "");
          if (uri === "prism://llms.txt") {
            const text = await loadLlmsText(registrySource, options.cwd);
            writeResponse(framing, {
              jsonrpc: "2.0",
              id,
              result: { contents: [{ uri, mimeType: "text/markdown", text }] },
            });
            return;
          }
          if (uri === "prism://registry.json") {
            const { index } = await loadRegistryIndex(registrySource);
            writeResponse(framing, {
              jsonrpc: "2.0",
              id,
              result: {
                contents: [
                  {
                    uri,
                    mimeType: "application/json",
                    text: JSON.stringify(index, null, 2),
                  },
                ],
              },
            });
            return;
          }
          if (uri === "prism://skills/SKILL.md") {
            const guide = loadOpticalGuide("overview", options.cwd);
            writeResponse(framing, {
              jsonrpc: "2.0",
              id,
              result: {
                contents: [{ uri, mimeType: "text/markdown", text: guide.content }],
              },
            });
            return;
          }
          writeResponse(framing, {
            jsonrpc: "2.0",
            id,
            error: { code: -32602, message: `Unknown resource URI: ${uri}` },
          });
          return;
        }

        default:
          writeResponse(framing, {
            jsonrpc: "2.0",
            id,
            error: { code: -32601, message: `Method not found: ${method}` },
          });
      }
    } catch (err) {
      writeResponse(framing, {
        jsonrpc: "2.0",
        id,
        error: {
          code: -32000,
          message: err instanceof Error ? err.message : String(err),
        },
      });
    }
  };

  let buffer = Buffer.alloc(0);

  const processBuffer = async (): Promise<void> => {
    while (buffer.length > 0) {
      const asText = buffer.toString("utf8");
      if (/^Content-Length:\s*\d+/i.test(asText)) {
        framing = "content-length";
        const sepIdx = buffer.indexOf("\r\n\r\n");
        if (sepIdx === -1) return;
        const header = buffer.subarray(0, sepIdx).toString("utf8");
        const lenMatch = header.match(/Content-Length:\s*(\d+)/i);
        if (!lenMatch) {
          buffer = buffer.subarray(sepIdx + 4);
          continue;
        }
        const contentLength = Number(lenMatch[1]);
        const bodyStart = sepIdx + 4;
        if (buffer.length < bodyStart + contentLength) return;
        const bodyBuf = buffer.subarray(bodyStart, bodyStart + contentLength);
        buffer = buffer.subarray(bodyStart + contentLength);
        const parsed = JSON.parse(bodyBuf.toString("utf8")) as JsonRpcRequest;
        await handleRequest(parsed);
      } else {
        const nlIdx = buffer.indexOf("\n");
        if (nlIdx === -1) return;
        const line = buffer.subarray(0, nlIdx).toString("utf8").trim();
        buffer = buffer.subarray(nlIdx + 1);
        if (!line) continue;
        framing = "ndjson";
        const parsed = JSON.parse(line) as JsonRpcRequest;
        await handleRequest(parsed);
      }
    }
  };

  await new Promise<void>((resolve) => {
    let queue = Promise.resolve();
    process.stdin.on("data", (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk]);
      queue = queue.then(() => processBuffer());
    });
    process.stdin.on("end", () => {
      void queue.finally(resolve);
    });
  });
}
