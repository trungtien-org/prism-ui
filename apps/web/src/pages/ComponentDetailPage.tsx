import * as React from "react";
import {
  ArrowRightIcon,
  Badge,
  Button,
  CheckIcon,
  ChevronLeftIcon,
  CodeBlock,
  CopyIcon,
  LayersIcon,
  PRISM_THEMES,
  ShieldIcon,
  TerminalIcon,
  cn,
  usePrism,
} from "@trungtien-org/prism-ui";
import propsCatalog from "../data/component-props.json";
import { SHOWCASE_ALL_ITEMS } from "../components/ShowcaseCatalog";
import type { Locale } from "../i18n/translations";
import { useRouter } from "../lib/router";

interface PropRow {
  name: string;
  type: string;
  required: boolean;
  description: string;
  interfaceName?: string;
}

interface ComponentMetaEntry {
  componentName: string;
  exports: string[];
  props: PropRow[];
  dependencies: string[];
  registryDependencies: string[];
  sourcePath: string;
}

const PROPS_MAP = propsCatalog as Record<string, ComponentMetaEntry>;
const REGISTRY_BASE = "https://trungtien-org.github.io/prism-ui/r";

interface ComponentDetailPageProps {
  slug: string;
  locale: Locale;
}

export function ComponentDetailPage({ slug, locale }: ComponentDetailPageProps) {
  const { theme, setTheme, mode, toggleMode, playSound } = usePrism();
  const { navigate, hrefFor } = useRouter();
  const [copiedId, setCopiedId] = React.useState("");

  const index = SHOWCASE_ALL_ITEMS.findIndex((i) => i.slug === slug);
  const item = index >= 0 ? SHOWCASE_ALL_ITEMS[index] : undefined;
  const meta = PROPS_MAP[slug];

  if (!item) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 py-20 text-center">
        <Badge variant="warning">404</Badge>
        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)]">
          {locale === "vi" ? `Không tìm thấy mục "${slug}"` : `Component "${slug}" not found`}
        </h1>
        <Button variant="primary" onClick={() => navigate("/components")}>
          {locale === "vi" ? "Quay lại Danh mục Thành phần" : "Back to Component Catalog"}
        </Button>
      </div>
    );
  }

  const prevItem = index > 0 ? SHOWCASE_ALL_ITEMS[index - 1] : null;
  const nextItem =
    index < SHOWCASE_ALL_ITEMS.length - 1 ? SHOWCASE_ALL_ITEMS[index + 1] : null;

  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;
  const cliCmd = `prism-ui add ${item.slug}`;

  const copy = (id: string, value: string) => {
    void navigator.clipboard?.writeText(value);
    playSound("confirm");
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(""), 1600);
  };

  const parentRoute = item.group === "block" ? "/blocks" : "/components";
  const parentLabel =
    item.group === "block"
      ? locale === "vi"
        ? "Khối UI"
        : "Blocks"
      : locale === "vi"
        ? "Thành phần"
        : "Components";

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 pt-8 pb-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[var(--prism-muted)]">
        <a
          href={hrefFor("/")}
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
          className="prism-focus-ring rounded hover:text-[var(--prism-fg)]"
        >
          {locale === "vi" ? "Tổng quan" : "Showcase"}
        </a>
        <span>/</span>
        <a
          href={hrefFor(parentRoute)}
          onClick={(e) => {
            e.preventDefault();
            navigate(parentRoute);
          }}
          className="prism-focus-ring rounded hover:text-[var(--prism-fg)]"
        >
          {parentLabel}
        </a>
        <span>/</span>
        <span className="prism-mono font-semibold text-[var(--prism-accent)]">{item.slug}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent" dot>
            {item.group.toUpperCase()}
          </Badge>
          <Badge variant="glass">
            {locale === "vi" ? item.categoryVi : item.category}
          </Badge>
          {meta?.sourcePath ? (
            <span className="prism-mono text-xs text-[var(--prism-muted)]">
              {meta.sourcePath}
            </span>
          ) : null}
        </div>

        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
          {locale === "vi" ? item.titleVi : item.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)] sm:text-base">
          {locale === "vi" ? item.descriptionVi : item.description}
        </p>
      </div>

      {/* Live Preview with Inline Material & Mode Switcher */}
      <section className="prism-surface-elevated prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="prism-mono text-xs font-semibold uppercase tracking-wider text-[var(--prism-accent)]">
            {locale === "vi" ? "Bản xem trước tương tác trực tiếp" : "Live Interactive Preview"}
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {PRISM_THEMES.map((mat) => (
              <button
                key={mat.id}
                type="button"
                onClick={() => {
                  playSound(mat.id === "ceramic" ? "ceramic" : "glass");
                  setTheme(mat.id);
                }}
                className={cn(
                  "prism-btn prism-focus-ring cursor-pointer px-2.5 py-1 text-xs font-medium transition-colors",
                  theme === mat.id
                    ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                    : "prism-inset text-[var(--prism-fg-secondary)] hover:text-[var(--prism-fg)]",
                )}
              >
                {locale === "vi" ? mat.nameVi : mat.name}
              </button>
            ))}
            <Button size="xs" variant="glass" onClick={toggleMode}>
              {mode === "dark"
                ? locale === "vi"
                  ? "Chế độ Tối"
                  : "Dark"
                : locale === "vi"
                  ? "Chế độ Sáng"
                  : "Light"}
            </Button>
          </div>
        </div>

        <div className="prism-inset flex min-h-40 w-full items-center justify-center rounded-[var(--prism-radius-md)] p-5 sm:p-7">
          <div className="w-full">{item.renderDemo(locale)}</div>
        </div>
      </section>

      {/* Install & Dependencies Grid */}
      <div className="grid gap-5 lg:grid-cols-12">
        <section className="prism-surface flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5 lg:col-span-7">
          <div className="flex items-center gap-2">
            <TerminalIcon size={17} className="text-[var(--prism-accent)]" />
            <h2 className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
              {locale === "vi" ? "Cài đặt qua shadcn Registry" : "Install via shadcn Registry"}
            </h2>
          </div>

          <div className="prism-inset flex flex-col gap-2 rounded-xl p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--prism-fg-secondary)]">
                {locale === "vi" ? "1. shadcn CLI (Chạy thật ngay)" : "1. shadcn CLI (Recommended)"}
              </span>
              <Button size="xs" variant="soft" onClick={() => copy("shadcn", shadcnCmd)}>
                {copiedId === "shadcn" ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                <span>
                  {copiedId === "shadcn"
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
              {shadcnCmd}
            </code>
          </div>

          <div className="prism-inset flex flex-col gap-2 rounded-xl p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--prism-fg-secondary)]">
                {locale === "vi"
                  ? "2. @trungtien-org/prism-ui-cli (GitHub / Tarball nội bộ)"
                  : "2. @trungtien-org/prism-ui-cli (GitHub / Local Tarball)"}
              </span>
              <Button size="xs" variant="soft" onClick={() => copy("cli", cliCmd)}>
                {copiedId === "cli" ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                <span>
                  {copiedId === "cli"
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
              {cliCmd}
            </code>
          </div>

          <p className="text-xs leading-relaxed text-[var(--prism-muted)]">
            {locale === "vi"
              ? "Lưu ý: Mọi phụ thuộc trong registryDependencies đều dùng full URL và import tự động chuyển sang alias @/components/ui/prism/* và @/lib/prism/*. Gói @trungtien-org/prism-ui hiện chưa publish lên npmjs.org."
              : "All registryDependencies resolve via full HTTPS URLs and rewrite internal imports to @/components/ui/prism/* and @/lib/prism/*. Scoped package @trungtien-org/prism-ui is currently distributed via GitHub/tarball (not yet on npmjs.org)."}
          </p>
        </section>

        <section className="prism-surface flex flex-col justify-between gap-4 rounded-[var(--prism-radius-xl)] p-5 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <LayersIcon size={17} className="text-[var(--prism-accent)]" />
              <h2 className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
                {locale === "vi" ? "Phụ thuộc & Xuất khẩu" : "Dependencies & Exports"}
              </h2>
            </div>

            <div>
              <span className="text-xs font-semibold text-[var(--prism-muted)]">
                {locale === "vi" ? "Gói npm phụ thuộc" : "npm Dependencies"}
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {meta?.dependencies && meta.dependencies.length > 0 ? (
                  meta.dependencies.map((dep) => (
                    <Badge key={dep} variant="glass" className="prism-mono text-xs">
                      {dep}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-[var(--prism-muted)]">
                    {locale === "vi" ? "Không có phụ thuộc ngoài" : "Zero extra npm deps"}
                  </span>
                )}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-[var(--prism-muted)]">
                {locale === "vi" ? "Phụ thuộc Registry" : "Registry Dependencies"}
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {meta?.registryDependencies && meta.registryDependencies.length > 0 ? (
                  meta.registryDependencies.map((dep) => (
                    <a
                      key={dep}
                      href={hrefFor(`/docs/${dep}`)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/docs/${dep}`);
                      }}
                      className="prism-focus-ring prism-mono rounded-full border border-[var(--prism-border)] bg-[var(--prism-accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--prism-accent)] hover:border-[var(--prism-accent)]"
                    >
                      {dep}
                    </a>
                  ))
                ) : (
                  <span className="text-xs text-[var(--prism-muted)]">
                    {locale === "vi" ? "Độc lập" : "Standalone"}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="prism-inset flex items-start gap-2.5 rounded-xl p-3">
            <ShieldIcon size={16} className="mt-0.5 shrink-0 text-[var(--prism-success)]" />
            <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
              {locale === "vi"
                ? "Hỗ trợ đầy đủ :focus-visible trên 10 tổ hợp chất liệu × chế độ, tự động tôn trọng prefers-reduced-motion và prefers-reduced-transparency."
                : "Verified :focus-visible across all 10 material × mode combinations, honoring OS prefers-reduced-motion and prefers-reduced-transparency automatically."}
            </p>
          </div>
        </section>
      </div>

      {/* JSX Code Example */}
      <section className="flex flex-col gap-3">
        <h2 className="prism-display text-xl font-semibold text-[var(--prism-fg)]">
          {locale === "vi" ? "Ví dụ sử dụng (React JSX)" : "Usage Example (React JSX)"}
        </h2>
        <CodeBlock code={item.code} language="tsx" filename={`${item.slug}.tsx`} />
      </section>

      {/* Auto-generated Props API Table */}
      <section className="prism-surface flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="prism-display text-xl font-semibold text-[var(--prism-fg)]">
            {locale === "vi" ? "Bảng Thuộc tính (Props API)" : "Props API Reference"}
          </h2>
          {meta?.exports && meta.exports.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {meta.exports.slice(0, 6).map((exp) => (
                <Badge key={exp} variant="glass" className="prism-mono text-xs">
                  {exp}
                </Badge>
              ))}
            </div>
          ) : null}
        </div>

        {meta?.props && meta.props.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--prism-border)] text-[var(--prism-muted)]">
                  <th className="py-2.5 pr-4 font-semibold">Prop</th>
                  <th className="py-2.5 pr-4 font-semibold">
                    {locale === "vi" ? "Kiểu dữ liệu" : "Type"}
                  </th>
                  <th className="py-2.5 pr-4 font-semibold">
                    {locale === "vi" ? "Bắt buộc" : "Required"}
                  </th>
                  <th className="py-2.5 font-semibold">
                    {locale === "vi" ? "Mô tả" : "Description"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {meta.props.map((prop) => (
                  <tr
                    key={`${prop.interfaceName ?? "p"}-${prop.name}`}
                    className="border-b border-[var(--prism-border)]/60 last:border-0"
                  >
                    <td className="prism-mono py-2.5 pr-4 font-semibold text-[var(--prism-accent)]">
                      {prop.name}
                    </td>
                    <td className="prism-mono py-2.5 pr-4 text-[var(--prism-fg)]">
                      {prop.type}
                    </td>
                    <td className="py-2.5 pr-4">
                      {prop.required ? (
                        <Badge variant="warning">
                          {locale === "vi" ? "Có" : "Yes"}
                        </Badge>
                      ) : (
                        <span className="text-[var(--prism-muted)]">
                          {locale === "vi" ? "Tùy chọn" : "Optional"}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 text-[var(--prism-fg-secondary)]">
                      {prop.description || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-[var(--prism-muted)]">
            {locale === "vi"
              ? "Thành phần này kế thừa chuẩn HTML/Base UI attributes kèm prop className và tự động đồng bộ biến CSS --prism-*."
              : "This item inherits standard HTML/Base UI attributes with className and responds automatically to --prism-* CSS variables."}
          </p>
        )}
      </section>

      {/* Prev / Next Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--prism-border)] pt-6">
        {prevItem ? (
          <Button variant="glass" size="sm" onClick={() => navigate(`/docs/${prevItem.slug}`)}>
            <ChevronLeftIcon size={14} />
            <span>{locale === "vi" ? prevItem.titleVi : prevItem.title}</span>
          </Button>
        ) : (
          <span />
        )}
        {nextItem ? (
          <Button variant="glass" size="sm" onClick={() => navigate(`/docs/${nextItem.slug}`)}>
            <span>{locale === "vi" ? nextItem.titleVi : nextItem.title}</span>
            <ArrowRightIcon size={14} />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
