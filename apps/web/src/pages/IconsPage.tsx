import * as React from "react";
import {
  Badge,
  Button,
  CheckIcon,
  CopyIcon,
  Input,
  PRISM_ICONS,
  PRISM_ICON_NAMES,
  SearchIcon,
  TerminalIcon,
  usePrism,
  type PrismIconName,
} from "@trungtien-org/prism-ui";
import { COPY, type Locale } from "../i18n/translations";

interface IconsPageProps {
  locale: Locale;
}

const SHADCN_ICONS_CMD =
  "npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/prism-icons.json";

export function IconsPage({ locale }: IconsPageProps) {
  const t = COPY[locale];
  const { playSound } = usePrism();
  const [query, setQuery] = React.useState("");
  const [size, setSize] = React.useState<16 | 20 | 24 | 28>(20);
  const [copied, setCopied] = React.useState<string>("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRISM_ICON_NAMES;
    return PRISM_ICON_NAMES.filter((name) => name.toLowerCase().includes(q));
  }, [query]);

  const copyValue = (id: string, value: string) => {
    void navigator.clipboard?.writeText(value);
    playSound("confirm");
    setCopied(id);
    window.setTimeout(() => setCopied(""), 1500);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 pt-8 pb-20">
      <div className="flex flex-col gap-3">
        <Badge variant="accent" dot className="w-fit">
          {PRISM_ICON_NAMES.length}{" "}
          {locale === "vi" ? "BIỂU TƯỢNG HÌNH HỌC · NÉT 1.65PX" : "GEOMETRIC ICONS · 1.65PX STROKE"}
        </Badge>
        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
          {t.icons.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
          {t.icons.subtitle}
        </p>

        {/* Install pill */}
        <div className="prism-surface mt-1 flex w-full max-w-2xl items-center justify-between gap-3 rounded-[var(--prism-radius-md)] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5 overflow-x-auto">
            <TerminalIcon size={15} className="shrink-0 text-[var(--prism-accent)]" />
            <code className="prism-mono text-xs text-[var(--prism-fg)]">
              {SHADCN_ICONS_CMD}
            </code>
          </div>
          <Button
            size="xs"
            variant="soft"
            onClick={() => copyValue("__install", SHADCN_ICONS_CMD)}
          >
            {copied === "__install" ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
            <span>
              {copied === "__install"
                ? locale === "vi"
                  ? "Đã chép"
                  : "Copied"
                : locale === "vi"
                  ? "Sao chép"
                  : "Copy"}
            </span>
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="prism-surface-elevated flex flex-wrap items-center justify-between gap-4 rounded-[var(--prism-radius-xl)] p-4">
        <div className="w-full sm:w-80">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === "vi" ? "Tìm biểu tượng theo tên..." : "Search 76 geometric icons..."
            }
            leadingIcon={<SearchIcon size={15} />}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[var(--prism-muted)]">
            {locale === "vi" ? "Kích thước:" : "Size:"}
          </span>
          {([16, 20, 24, 28] as const).map((px) => (
            <Button
              key={px}
              size="xs"
              variant={size === px ? "primary" : "glass"}
              onClick={() => {
                playSound("tick");
                setSize(px);
              }}
            >
              {px}px
            </Button>
          ))}
          <span className="prism-mono ml-2 text-xs text-[var(--prism-muted)]">
            {filtered.length} / {PRISM_ICON_NAMES.length}
          </span>
        </div>
      </div>

      {/* Icons Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filtered.map((iconName: PrismIconName) => {
          const IconComponent = PRISM_ICONS[iconName];
          const jsx = `<${iconName} size={${size}} />`;
          const isCopied = copied === iconName;
          return (
            <button
              key={iconName}
              type="button"
              onClick={() => copyValue(iconName, jsx)}
              title={jsx}
              className="prism-surface prism-interactive prism-focus-ring flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[var(--prism-radius-lg)] p-4 text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--prism-surface-inset)] text-[var(--prism-fg)]">
                <IconComponent size={size} />
              </span>
              <span className="prism-mono w-full truncate text-[11px] font-medium text-[var(--prism-fg-secondary)]">
                {isCopied
                  ? locale === "vi"
                    ? "Đã chép JSX"
                    : "Copied JSX"
                  : iconName.replace(/Icon$/, "")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
