import * as React from "react";
import {
  ArrowRightIcon,
  CloseIcon,
  PRISM_THEMES,
  SearchIcon,
  cn,
  usePrism,
} from "@trungtien-org/prism-ui";
import { SHOWCASE_ALL_ITEMS } from "./ShowcaseCatalog";
import { rankShowcaseItems } from "../lib/search";
import type { Locale, PageId } from "../i18n/translations";
import { pageToPath, useRouter } from "../lib/router";

interface SpotlightDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: Locale;
}

export function SpotlightDialog({ open, onOpenChange, locale }: SpotlightDialogProps) {
  const { setTheme, toggleMode, mode, playSound } = usePrism();
  const { navigate } = useRouter();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const rankedItems = React.useMemo(
    () => rankShowcaseItems(SHOWCASE_ALL_ITEMS, query).slice(0, 8),
    [query],
  );

  const quickPages: Array<{ id: PageId; label: string; path: string }> = [
    { id: "components", label: locale === "vi" ? "Danh mục Thành phần" : "Components Catalog", path: pageToPath("components") },
    { id: "blocks", label: locale === "vi" ? "Khối Quang học & Ứng dụng" : "Optical & App Blocks", path: pageToPath("blocks") },
    { id: "templates", label: locale === "vi" ? "Mẫu Ứng dụng" : "App Templates", path: pageToPath("templates") },
    { id: "icons", label: locale === "vi" ? "76 Biểu tượng Hình học" : "76 Geometric Icons", path: pageToPath("icons") },
    { id: "skills", label: "CLI, MCP & AI Skills", path: pageToPath("skills") },
  ];

  const handleSelectItem = (slug: string) => {
    playSound("soft");
    onOpenChange(false);
    navigate(`/docs/${slug}`);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={locale === "vi" ? "Tìm kiếm nhanh thành phần" : "Quick component search"}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div className="prism-doc-surface flex w-full max-w-xl flex-col overflow-hidden rounded-[var(--prism-radius-lg)] shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-[var(--prism-border)] px-4 py-3">
          <SearchIcon size={16} className="shrink-0 text-[var(--prism-muted)]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((i) => Math.min(rankedItems.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && rankedItems[activeIndex]) {
                e.preventDefault();
                handleSelectItem(rankedItems[activeIndex].slug);
              }
            }}
            placeholder={
              locale === "vi"
                ? "Tìm Button, SpatialToolbar, GlassInspector, Input..."
                : "Search Button, SpatialToolbar, GlassInspector, Input..."
            }
            className="w-full bg-transparent text-base text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            aria-label={locale === "vi" ? "Đóng tìm kiếm" : "Close search"}
            onClick={() => onOpenChange(false)}
            className="prism-focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]"
          >
            <CloseIcon size={15} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {rankedItems.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--prism-muted)]">
              {locale === "vi"
                ? `Không tìm thấy mục nào khớp "${query}".`
                : `No items matching "${query}".`}
            </div>
          ) : (
            <div className="flex flex-col gap-0.5">
              <span className="prism-mono px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--prism-muted)]">
                {query.trim()
                  ? locale === "vi"
                    ? "Kết quả phù hợp nhất"
                    : "Top Matches"
                  : locale === "vi"
                    ? "Thành phần & Khối phổ biến"
                    : "Components & Blocks"}
              </span>
              {rankedItems.map((item, idx) => (
                <button
                  key={item.slug}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelectItem(item.slug)}
                  className={cn(
                    "prism-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--prism-radius-sm)] px-3 py-2 text-left text-sm transition-colors",
                    idx === activeIndex
                      ? "bg-[var(--prism-accent-soft)] text-[var(--prism-fg)]"
                      : "text-[var(--prism-fg-secondary)] hover:bg-[var(--prism-surface-inset)]",
                  )}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[var(--prism-fg)]">
                        {locale === "vi" ? item.titleVi : item.title}
                      </span>
                      <span className="prism-mono text-xs text-[var(--prism-muted)]">
                        {item.slug}
                      </span>
                    </div>
                    <p className="truncate text-xs text-[var(--prism-muted)]">
                      {locale === "vi" ? item.descriptionVi : item.description}
                    </p>
                  </div>
                  <ArrowRightIcon size={14} className="shrink-0 text-[var(--prism-muted)]" />
                </button>
              ))}
            </div>
          )}

          {!query.trim() ? (
            <div className="mt-2 border-t border-[var(--prism-border)] pt-2">
              <span className="prism-mono px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--prism-muted)]">
                {locale === "vi" ? "Chuyển nhanh chất liệu & trang" : "Quick Switch & Pages"}
              </span>
              <div className="flex flex-wrap gap-1.5 px-3 py-2">
                {PRISM_THEMES.map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => {
                      setTheme(mat.id);
                      playSound(mat.id === "ceramic" ? "ceramic" : "glass");
                    }}
                    className="prism-focus-ring cursor-pointer rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-2.5 py-1 text-xs font-medium text-[var(--prism-fg)] hover:border-[var(--prism-accent)]"
                  >
                    {locale === "vi" ? mat.nameVi : mat.name}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => toggleMode()}
                  className="prism-focus-ring cursor-pointer rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-2.5 py-1 text-xs font-medium text-[var(--prism-fg)] hover:border-[var(--prism-accent)]"
                >
                  {mode === "dark"
                    ? locale === "vi"
                      ? "Đổi Phòng sáng"
                      : "Switch to Light"
                    : locale === "vi"
                      ? "Đổi Phòng tối"
                      : "Switch to Dark"}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1 px-2 pb-1">
                {quickPages.map((pg) => (
                  <button
                    key={pg.id}
                    type="button"
                    onClick={() => {
                      onOpenChange(false);
                      navigate(pg.path);
                    }}
                    className="prism-focus-ring cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-[var(--prism-fg-secondary)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]"
                  >
                    {pg.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
