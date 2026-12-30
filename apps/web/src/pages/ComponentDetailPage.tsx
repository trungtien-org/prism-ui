import * as React from "react";
import {
  AdaptiveSurface,
  ArrowRightIcon,
  Badge,
  Button,
  ChevronLeftIcon,
  CodeBlock,
  CopyField,
  LayersIcon,
  MaterialPicker,
  OpticalSegmentedControl,
  Switch,
  TerminalIcon,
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
  const {
    theme,
    setTheme,
    mode,
    setMode,
    toggleMode,
    reducedTransparency,
    setReducedTransparency,
  } = usePrism();
  const { navigate, hrefFor } = useRouter();
  const [resetEpoch, setResetEpoch] = React.useState(0);
  const [codeMode, setCodeMode] = React.useState<"synced" | "snippet">("synced");

  const index = SHOWCASE_ALL_ITEMS.findIndex((i) => i.slug === slug);
  const item = index >= 0 ? SHOWCASE_ALL_ITEMS[index] : undefined;
  const meta = PROPS_MAP[slug];

  if (!item) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 py-20 text-center">
        <Badge variant="warning">404</Badge>
        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)]">
          {locale === "vi" ? `Không tìm thấy mục "${slug}"` : `Item "${slug}" not found`}
        </h1>
        <Button variant="primary" onClick={() => navigate("/components")}>
          {locale === "vi" ? "Quay lại Danh mục Thành phần" : "Back to Catalog"}
        </Button>
      </div>
    );
  }

  const prevItem = index > 0 ? SHOWCASE_ALL_ITEMS[index - 1] : null;
  const nextItem =
    index < SHOWCASE_ALL_ITEMS.length - 1 ? SHOWCASE_ALL_ITEMS[index + 1] : null;

  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;
  const cliCmd = `prism-ui add ${item.slug}`;

  const syncedCode = `<PrismProvider\n  defaultTheme="${theme}"\n  defaultMode="${mode}"${reducedTransparency ? "\n  defaultReducedTransparency" : ""}\n>\n  ${item.code.replace(/\n/g, "\n  ")}\n</PrismProvider>`;
  const displayedCode = codeMode === "synced" ? syncedCode : item.code;

  const handleResetPlayground = () => {
    setTheme("liquid-glass");
    setMode("light");
    setReducedTransparency(false);
    setResetEpoch((n) => n + 1);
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
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 pt-8 pb-20">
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
          {locale === "vi" ? "Phòng sáng" : "Studio"}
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
        <span className="prism-mono font-medium text-[var(--prism-fg)]">{item.slug}</span>
      </nav>

      {/* Calm Documentation Header */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--prism-muted)]">
          <span className="prism-mono uppercase tracking-wider text-[var(--prism-accent)] font-semibold">
            {item.group}
          </span>
          <span>·</span>
          <span>{locale === "vi" ? item.categoryVi : item.category}</span>
          {meta?.sourcePath ? (
            <>
              <span>·</span>
              <span className="prism-mono">{meta.sourcePath}</span>
            </>
          ) : null}
        </div>

        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
          {locale === "vi" ? item.titleVi : item.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)] sm:text-base">
          {locale === "vi" ? item.descriptionVi : item.description}
        </p>
      </div>

      {/* Interactive Optical Preview Stage — cleanly separated from calm reading docs below */}
      <section className="prism-doc-surface overflow-hidden rounded-[var(--prism-radius-lg)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--prism-border)] px-4 py-3 sm:px-5">
          <MaterialPicker locale={locale} layout="compact" />
          <div className="flex flex-wrap items-center gap-3">
            <Switch
              checked={reducedTransparency}
              onCheckedChange={setReducedTransparency}
              label={locale === "vi" ? "Nền lì" : "Matte"}
            />
            <Button size="xs" variant="outline" onClick={toggleMode}>
              {mode === "dark"
                ? locale === "vi"
                  ? "Tối → Sáng"
                  : "Dark → Light"
                : locale === "vi"
                  ? "Sáng → Tối"
                  : "Light → Dark"}
            </Button>
            <Button size="xs" variant="ghost" onClick={handleResetPlayground}>
              {locale === "vi" ? "Đặt lại" : "Reset"}
            </Button>
          </div>
        </div>

        <div
          key={`${item.slug}-${resetEpoch}`}
          className="prism-canvas flex min-h-48 w-full min-w-0 items-center justify-center p-6 sm:p-8"
        >
          <div className="w-full min-w-0">{item.renderDemo(locale)}</div>
        </div>
      </section>

      {/* Usage Example on stable matte reading surface — live-synced with playground controls */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="prism-display text-xl font-semibold text-[var(--prism-fg)]">
            {locale === "vi" ? "Ví dụ sử dụng (đồng bộ trực tiếp)" : "Usage Example (live-synced)"}
          </h2>
          <OpticalSegmentedControl
            size="sm"
            value={codeMode}
            onValueChange={(next) => setCodeMode(next)}
            ariaLabel={locale === "vi" ? "Chế độ hiển thị mã" : "Code view mode"}
            options={[
              { value: "synced", label: locale === "vi" ? "Kèm Provider" : "With Provider" },
              { value: "snippet", label: "JSX" },
            ]}
          />
        </div>
        <CodeBlock code={displayedCode} language="tsx" filename={`${item.slug}.tsx`} />
      </section>

      {/* Install & Dependencies on calm solid reading surfaces */}
      <div className="grid gap-5 lg:grid-cols-12">
        <AdaptiveSurface surfaceRole="reading" padding="md" className="flex min-w-0 flex-col gap-4 lg:col-span-7">
          <div className="flex items-center gap-2">
            <TerminalIcon size={16} className="text-[var(--prism-accent)]" />
            <h2 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
              {locale === "vi" ? "Cài đặt qua shadcn Registry" : "Install via shadcn Registry"}
            </h2>
          </div>

          <CopyField
            value={shadcnCmd}
            label={locale === "vi" ? "1. shadcn CLI (Khuyên dùng)" : "1. shadcn CLI (Recommended)"}
            copyLabel={locale === "vi" ? "Chép" : "Copy"}
            copiedLabel={locale === "vi" ? "Đã chép" : "Copied"}
          />

          <CopyField
            value={cliCmd}
            label={
              locale === "vi"
                ? "2. @trungtien-org/prism-ui-cli (GitHub / Tarball)"
                : "2. @trungtien-org/prism-ui-cli (GitHub / Tarball)"
            }
            copyLabel={locale === "vi" ? "Chép" : "Copy"}
            copiedLabel={locale === "vi" ? "Đã chép" : "Copied"}
          />

          <p className="text-xs leading-relaxed text-[var(--prism-muted)]">
            {locale === "vi"
              ? "Mọi registryDependencies đều dùng HTTPS URL đầy đủ và tự ánh xạ sang @/components/ui/prism/* và @/lib/prism/*."
              : "All registryDependencies resolve via full HTTPS URLs and rewrite imports to @/components/ui/prism/* and @/lib/prism/*."}
          </p>
        </AdaptiveSurface>

        <AdaptiveSurface surfaceRole="reading" padding="md" className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <LayersIcon size={16} className="text-[var(--prism-accent)]" />
              <h2 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
                {locale === "vi" ? "Phụ thuộc & Xuất khẩu" : "Dependencies & Exports"}
              </h2>
            </div>

            <div>
              <span className="text-xs font-semibold text-[var(--prism-muted)]">
                {locale === "vi" ? "Gói npm" : "npm Dependencies"}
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

          <p className="border-t border-[var(--prism-border)] pt-3 text-xs leading-relaxed text-[var(--prism-muted)]">
            {locale === "vi"
              ? "Hỗ trợ :focus-visible, bàn phím và tự động tôn trọng prefers-reduced-motion & prefers-reduced-transparency."
              : "Supports keyboard focus, :focus-visible, prefers-reduced-motion, and prefers-reduced-transparency."}
          </p>
        </AdaptiveSurface>
      </div>

      {/* Props API Table on clean matte surface */}
      <AdaptiveSurface surfaceRole="reading" padding="md" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
            {locale === "vi" ? "Thuộc tính (Props API)" : "Props API"}
          </h2>
          {meta?.exports && meta.exports.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {meta.exports.slice(0, 6).map((exp) => (
                <span
                  key={exp}
                  className="prism-mono rounded border border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-2 py-0.5 text-xs text-[var(--prism-fg-secondary)]"
                >
                  {exp}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {meta?.props && meta.props.length > 0 ? (
          <div className="min-w-0 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <caption className="sr-only">
                {locale === "vi"
                  ? `Danh sách thuộc tính của ${item.titleVi}`
                  : `Props API table for ${item.title}`}
              </caption>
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
              ? "Thành phần kế thừa chuẩn HTML/Base UI attributes kèm prop className và tự động đồng bộ biến CSS --prism-*."
              : "Inherits standard HTML/Base UI attributes with className and responds automatically to --prism-* CSS variables."}
          </p>
        )}
      </AdaptiveSurface>

      {/* Prev / Next Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--prism-border)] pt-6">
        {prevItem ? (
          <Button variant="outline" size="sm" onClick={() => navigate(`/docs/${prevItem.slug}`)}>
            <ChevronLeftIcon size={14} />
            <span>{locale === "vi" ? prevItem.titleVi : prevItem.title}</span>
          </Button>
        ) : (
          <span />
        )}
        {nextItem ? (
          <Button variant="outline" size="sm" onClick={() => navigate(`/docs/${nextItem.slug}`)}>
            <span>{locale === "vi" ? nextItem.titleVi : nextItem.title}</span>
            <ArrowRightIcon size={14} />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
