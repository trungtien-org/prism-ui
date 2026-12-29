import * as React from "react";
import {
  Badge,
  Button,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  CpuIcon,
  Input,
  OpticalCard,
  SearchIcon,
  TerminalIcon,
} from "@trungtien-org/prism-ui";
import skillsCatalog from "../../../../skills/catalog.json";
import { COPY, type Locale } from "../i18n/translations";

interface EcosystemPageProps {
  locale: Locale;
}

const MCP_SNIPPET = `{
  "mcpServers": {
    "prism-ui": {
      "command": "node",
      "args": ["/path/to/prism-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}`;

export function EcosystemPage({ locale }: EcosystemPageProps) {
  const t = COPY[locale];
  const [query, setQuery] = React.useState("");
  const [kindFilter, setKindFilter] = React.useState<"all" | "executable" | "playbook">("all");
  const [copiedId, setCopiedId] = React.useState<string>("");

  const copyText = (id: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(""), 1600);
  };

  const filteredSkills = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillsCatalog.skills.filter((sk) => {
      if (kindFilter !== "all" && sk.kind !== kindFilter) return false;
      if (!q) return true;
      return `${sk.name} ${sk.title} ${sk.titleVi} ${sk.summary} ${sk.summaryVi} ${sk.tags.join(" ")}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, kindFilter]);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 pt-8 pb-20">
      <div className="flex flex-col gap-2">
        <Badge variant="accent" className="w-fit">
          {locale === "vi"
            ? "SHADCN REGISTRY · CLI ĐỘC LẬP · STDIO MCP · 10 SKILLS"
            : "SHADCN REGISTRY · STANDALONE CLI · STDIO MCP · 10 SKILLS"}
        </Badge>
        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
          {t.skills.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
          {t.skills.subtitle}
        </p>
      </div>

      {/* Distribution + MCP Config */}
      <div className="grid gap-5 lg:grid-cols-2">
        <OpticalCard className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <TerminalIcon size={18} className="text-[var(--prism-accent)]" />
            <h2 className="prism-display text-xl font-semibold text-[var(--prism-fg)]">
              {t.skills.dualTitle}
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {[
              {
                id: "shadcn",
                label:
                  locale === "vi"
                    ? "1. shadcn Registry JSON (Khuyên dùng — Chạy thật ngay)"
                    : "1. shadcn Registry JSON (Recommended — Works Immediately)",
                cmd: "npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json",
              },
              {
                id: "cli",
                label:
                  locale === "vi"
                    ? "2. @trungtien-org/prism-ui-cli (Đóng gói offline qua GitHub/Tarball)"
                    : "2. @trungtien-org/prism-ui-cli (GitHub / Local Tarball)",
                cmd: "prism-ui init && prism-ui add prism-provider optical-card spatial-dock",
              },
              {
                id: "skills",
                label:
                  locale === "vi"
                    ? "3. Cài 10 kỹ năng AI (prism-*)"
                    : "3. Install 10 Modular AI Skills (prism-*)",
                cmd: "prism-ui skill add all --claude",
              },
            ].map((row) => (
              <div
                key={row.id}
                className="prism-inset flex flex-col gap-1.5 rounded-xl p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--prism-fg-secondary)]">
                    {row.label}
                  </span>
                  <Button
                    size="xs"
                    variant="soft"
                    onClick={() => copyText(row.id, row.cmd)}
                  >
                    {copiedId === row.id ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                    <span>
                      {copiedId === row.id
                        ? locale === "vi"
                          ? "Đã chép"
                          : "Copied"
                        : locale === "vi"
                          ? "Chép"
                          : "Copy"}
                    </span>
                  </Button>
                </div>
                <code className="prism-mono overflow-x-auto text-xs text-[var(--prism-fg)]">
                  {row.cmd}
                </code>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-[var(--prism-muted)]">
            {locale === "vi"
              ? "Ghi chú phân phối: @trungtien-org/prism-ui & @trungtien-org/prism-ui-cli hiện phân phối qua GitHub và local tarball (chưa publish lên npmjs.org). Không chạy npm install prism-ui."
              : "Distribution note: @trungtien-org/prism-ui & @trungtien-org/prism-ui-cli are currently distributed via GitHub / local tarball (not yet on npmjs.org). Do not run unscoped npm install prism-ui."}
          </p>
        </OpticalCard>

        <OpticalCard className="flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CpuIcon size={18} className="text-[var(--prism-accent)]" />
              <h2 className="prism-display text-xl font-semibold text-[var(--prism-fg)]">
                {t.skills.mcpTitle}
              </h2>
            </div>
            <Button
              size="xs"
              variant="soft"
              onClick={() => copyText("mcp", MCP_SNIPPET)}
            >
              {copiedId === "mcp" ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
              <span>
                {copiedId === "mcp"
                  ? locale === "vi"
                    ? "Đã chép"
                    : "Copied"
                  : locale === "vi"
                    ? "Chép JSON"
                    : "Copy JSON"}
              </span>
            </Button>
          </div>

          <pre className="prism-inset prism-mono overflow-x-auto rounded-xl p-4 text-xs leading-relaxed text-[var(--prism-fg)]">
            {MCP_SNIPPET}
          </pre>

          <div className="flex flex-wrap gap-1.5">
            {[
              "list_components",
              "search_components",
              "get_component",
              "list_materials_and_tokens",
              "get_optical_guide",
              "generate_light_rig_spec",
              "list_skills",
              "get_skill",
            ].map((tool) => (
              <Badge key={tool} variant="glass" className="prism-mono text-[11px]">
                {tool}
              </Badge>
            ))}
          </div>
        </OpticalCard>
      </div>

      {/* Modular AI Skills Catalog */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="prism-display text-2xl font-bold leading-[1.22] text-[var(--prism-fg)]">
              {t.skills.skillsTitle}
            </h2>
            <p className="mt-1 text-sm text-[var(--prism-fg-secondary)]">
              {locale === "vi"
                ? "Đóng gói sẵn trong @trungtien-org/prism-ui-cli (chạy độc lập ngoài monorepo, hỗ trợ .agents/skills và --claude)."
                : "Bundled inside @trungtien-org/prism-ui-cli (runs 100% standalone outside the monorepo; supports .agents/skills and --claude)."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["all", "executable", "playbook"] as const).map((k) => (
              <Button
                key={k}
                size="sm"
                variant={kindFilter === k ? "primary" : "glass"}
                onClick={() => setKindFilter(k)}
              >
                {k === "all"
                  ? locale === "vi"
                    ? "Tất cả"
                    : "All"
                  : k === "executable"
                    ? locale === "vi"
                      ? "Kiểm toán chạy được"
                      : "Executable"
                    : "Playbook"}
              </Button>
            ))}
            <div className="w-52">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale === "vi" ? "Tìm kỹ năng..." : "Search skills..."}
                leadingIcon={<SearchIcon size={14} />}
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((sk) => (
            <OpticalCard key={sk.name} className="flex flex-col justify-between gap-4 p-5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="prism-mono text-xs font-semibold text-[var(--prism-accent)]">
                    {sk.name}
                  </span>
                  <Badge variant={sk.kind === "executable" ? "accent" : "glass"}>
                    {sk.kind}
                  </Badge>
                </div>
                <h3 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
                  {locale === "vi" ? sk.titleVi : sk.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
                  {locale === "vi" ? sk.summaryVi : sk.summary}
                </p>
              </div>

              <div className="prism-inset flex items-center justify-between gap-2 rounded-xl px-3 py-2">
                <code className="prism-mono truncate text-[11px] text-[var(--prism-fg)]">
                  {sk.installCommand}
                </code>
                <button
                  type="button"
                  aria-label={`Copy install command for ${sk.name}`}
                  onClick={() => copyText(sk.name, sk.installCommand)}
                  className="prism-focus-ring cursor-pointer rounded text-[var(--prism-accent)] hover:opacity-80"
                >
                  {copiedId === sk.name ? <CheckIcon size={14} /> : <CodeIcon size={14} />}
                </button>
              </div>
            </OpticalCard>
          ))}
        </div>
      </section>
    </div>
  );
}
