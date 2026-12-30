import * as React from "react";
import {
  AdaptiveSurface,
  Button,
  EmptyState,
  Input,
  MaterialPicker,
  OpticalSegmentedControl,
  SearchIcon,
  cn,
  usePrism,
} from "@trungtien-org/prism-ui";
import registryIndex from "../../public/r/registry.json";
import { SHOWCASE_BLOCK_ITEMS } from "../data/showcase-blocks";
import { SHOWCASE_BASE_ITEMS, SHOWCASE_UI_ITEMS } from "../data/showcase-ui";
import type { ShowcaseGroup, ShowcaseItem } from "../data/showcase-types";
import type { Locale } from "../i18n/translations";
import { rankShowcaseItems } from "../lib/search";
import { ShowcaseCard } from "./ShowcaseCard";

export const SHOWCASE_ALL_ITEMS: readonly ShowcaseItem[] = [
  ...SHOWCASE_BASE_ITEMS,
  ...SHOWCASE_UI_ITEMS,
  ...SHOWCASE_BLOCK_ITEMS,
];

interface ShowcaseCatalogProps {
  locale: Locale;
  defaultGroup?: "all" | ShowcaseGroup;
  title: string;
  subtitle: string;
}

export function ShowcaseCatalog({
  locale,
  defaultGroup = "all",
  title,
  subtitle,
}: ShowcaseCatalogProps) {
  const { playSound } = usePrism();
  const [group, setGroup] = React.useState<"all" | ShowcaseGroup>(defaultGroup);
  const [category, setCategory] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    setGroup(defaultGroup);
    setCategory("all");
  }, [defaultGroup]);

  const groupItems = React.useMemo(() => {
    if (group === "all") return SHOWCASE_ALL_ITEMS;
    return SHOWCASE_ALL_ITEMS.filter((item) => item.group === group);
  }, [group]);

  const categories = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const item of groupItems) {
      if (!map.has(item.category)) {
        map.set(item.category, locale === "vi" ? item.categoryVi : item.category);
      }
    }
    return Array.from(map.entries());
  }, [groupItems, locale]);

  const filtered = React.useMemo(() => {
    const byCat =
      category === "all"
        ? groupItems
        : groupItems.filter((item) => item.category === category);
    return rankShowcaseItems(byCat, query);
  }, [groupItems, category, query]);

  const totalRegistryCount = registryIndex.items.length;

  const groupTabs: ReadonlyArray<{
    id: "all" | ShowcaseGroup;
    label: string;
    count: number;
  }> = [
    {
      id: "all",
      label: locale === "vi" ? "Tất cả" : "All",
      count: SHOWCASE_ALL_ITEMS.length,
    },
    {
      id: "ui",
      label: locale === "vi" ? "Thành phần UI" : "UI Primitives",
      count: SHOWCASE_UI_ITEMS.length,
    },
    {
      id: "block",
      label: locale === "vi" ? "Khối Giao diện" : "Blocks",
      count: SHOWCASE_BLOCK_ITEMS.length,
    },
    {
      id: "base",
      label: locale === "vi" ? "Nền tảng" : "Foundation",
      count: SHOWCASE_BASE_ITEMS.length,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-7 pt-8 pb-20">
      {/* Calm Editorial Catalog Header — zero heavy badge soup */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="flex max-w-3xl flex-col gap-2">
          <p className="prism-mono text-xs font-medium text-[var(--prism-muted)]">
            {locale === "vi"
              ? `${totalRegistryCount} mục registry: ${SHOWCASE_UI_ITEMS.length} UI · ${SHOWCASE_BLOCK_ITEMS.length} khối · ${SHOWCASE_BASE_ITEMS.length} nền tảng · 76 biểu tượng`
              : `${totalRegistryCount} registry items: ${SHOWCASE_UI_ITEMS.length} UI · ${SHOWCASE_BLOCK_ITEMS.length} blocks · ${SHOWCASE_BASE_ITEMS.length} foundation · 76 icons`}
          </p>
          <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
            {subtitle}
          </p>
        </div>

        <div className="w-full lg:w-auto lg:shrink-0">
          <MaterialPicker locale={locale} layout="compact" />
        </div>
      </div>

      {/* Calm Solid Filter Bar (not glass-on-glass) */}
      <AdaptiveSurface surfaceRole="reading" padding="md" className="flex flex-col gap-3">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <OpticalSegmentedControl
            options={groupTabs.map((tab) => ({
              value: tab.id,
              label: tab.label,
              badge: tab.count,
            }))}
            value={group}
            onValueChange={(next) => {
              setGroup(next);
              setCategory("all");
            }}
            size="md"
            ariaLabel={locale === "vi" ? "Lọc theo nhóm" : "Filter by group"}
          />

          <div className="flex items-center gap-3">
            <span className="prism-mono hidden text-xs tabular-nums text-[var(--prism-muted)] sm:inline">
              {filtered.length} / {groupItems.length}
            </span>
            <div className="w-full md:w-72">
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === "vi"
                    ? "Tìm theo tên (vd: Button, Toolbar, Dialog)..."
                    : "Search by name (e.g. Button, Toolbar, Dialog)..."
                }
                leadingIcon={<SearchIcon size={15} />}
              />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--prism-border)] pt-3">
          <button
            type="button"
            onClick={() => {
              playSound("soft");
              setCategory("all");
            }}
            className={cn(
              "prism-focus-ring cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
              category === "all"
                ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                : "text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]",
            )}
          >
            {locale === "vi" ? "Tất cả danh mục" : "All Categories"}
          </button>
          {categories.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                playSound("soft");
                setCategory(key);
              }}
              className={cn(
                "prism-focus-ring cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                category === key
                  ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                  : "text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </AdaptiveSurface>

      {/* Live Demo Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<SearchIcon size={20} />}
          title={
            locale === "vi"
              ? "Không tìm thấy mục phù hợp"
              : "No matching registry items found"
          }
          description={
            locale === "vi"
              ? "Thử xóa bộ lọc hoặc tìm từ khóa khác."
              : "Clear the search query or pick another category."
          }
          action={
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setGroup("all");
              }}
            >
              {locale === "vi" ? "Đặt lại bộ lọc" : "Reset filters"}
            </Button>
          }
        />
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-2">
          {filtered.map((item) => (
            <ShowcaseCard key={item.slug} item={item} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
