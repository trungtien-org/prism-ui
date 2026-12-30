import * as React from "react";
import {
  Button,
  CopyField,
  EmptyState,
  Input,
  OpticalSegmentedControl,
  PRISM_ICONS,
  PRISM_ICON_NAMES,
  SearchIcon,
  usePrism,
  type PrismIconName,
} from "@trungtien-org/prism-ui";
import { COPY, type Locale } from "../i18n/translations";
import { copyTextSafely } from "../lib/clipboard";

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
  const [copyState, setCopyState] = React.useState<{
    id: string;
    status: "copied" | "error";
  } | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRISM_ICON_NAMES;
    return PRISM_ICON_NAMES.filter((name) => name.toLowerCase().includes(q));
  }, [query]);

  const copyValue = async (id: string, value: string) => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const ok = await copyTextSafely(value);
    if (ok) {
      playSound("confirm");
      setCopyState({ id, status: "copied" });
      timerRef.current = setTimeout(() => setCopyState(null), 1500);
    } else {
      playSound("error");
      setCopyState({ id, status: "error" });
      timerRef.current = setTimeout(() => setCopyState(null), 3000);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 pt-8 pb-20">
      <div className="flex flex-col gap-2">
        <p className="prism-mono text-xs font-medium text-[var(--prism-muted)]">
          {PRISM_ICON_NAMES.length}{" "}
          {locale === "vi" ? "biểu tượng hình học nét mảnh 1.65px" : "fine-stroke 1.65px geometric SVG icons"}
        </p>
        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
          {t.icons.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
          {t.icons.subtitle}
        </p>

        {/* Install pill */}
        <CopyField
          value={SHADCN_ICONS_CMD}
          copyLabel={locale === "vi" ? "Sao chép" : "Copy"}
          copiedLabel={locale === "vi" ? "Đã chép" : "Copied"}
          className="mt-1 w-full max-w-2xl"
        />
      </div>

      {/* Controls */}
      <div className="prism-doc-surface flex flex-wrap items-center justify-between gap-4 rounded-[var(--prism-radius-lg)] p-4">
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

        <div className="flex flex-wrap items-center gap-3">
          <OpticalSegmentedControl
            size="sm"
            value={String(size)}
            onValueChange={(next) => setSize(Number(next) as 16 | 20 | 24 | 28)}
            ariaLabel={locale === "vi" ? "Kích thước biểu tượng" : "Icon size"}
            options={([16, 20, 24, 28] as const).map((px) => ({
              value: String(px),
              label: `${px}px`,
            }))}
          />
          <span className="prism-mono text-xs tabular-nums text-[var(--prism-muted)]">
            {filtered.length} / {PRISM_ICON_NAMES.length}
          </span>
        </div>
      </div>

      {/* Icons Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<SearchIcon size={20} />}
          title={locale === "vi" ? "Không tìm thấy biểu tượng" : "No icons matched"}
          description={
            locale === "vi"
              ? "Thử từ khóa khác hoặc đặt lại bộ lọc."
              : "Try another keyword or reset the search query."
          }
          action={
            <Button size="sm" variant="primary" onClick={() => setQuery("")}>
              {locale === "vi" ? "Xóa tìm kiếm" : "Clear search"}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filtered.map((iconName: PrismIconName) => {
            const IconComponent = PRISM_ICONS[iconName];
            const jsx = `<${iconName} size={${size}} />`;
            const itemStatus = copyState?.id === iconName ? copyState.status : "idle";
            return (
              <button
                key={iconName}
                type="button"
                onClick={() => {
                  void copyValue(iconName, jsx);
                }}
                title={jsx}
                className="prism-doc-surface prism-interactive prism-press-chip prism-focus-ring flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[var(--prism-radius-md)] p-4 text-center"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--prism-surface-inset)] text-[var(--prism-fg)]">
                  <IconComponent size={size} />
                </span>
                <span className="prism-mono w-full truncate text-[11px] font-medium text-[var(--prism-fg-secondary)]">
                  {itemStatus === "copied"
                    ? locale === "vi"
                      ? "Đã chép JSX"
                      : "Copied JSX"
                    : itemStatus === "error"
                      ? locale === "vi"
                        ? "Lỗi sao chép"
                        : "Copy failed"
                      : iconName.replace(/Icon$/, "")}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
