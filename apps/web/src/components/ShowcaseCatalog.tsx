import * as React from "react";
import {
  Badge,
  Button,
  EmptyState,
  Input,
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
    const q = query.trim().toLowerCase();
    return groupItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return `${item.slug} ${item.title} ${item.titleVi} ${item.description} ${item.descriptionVi} ${item.category} ${item.categoryVi}`
        .toLowerCase()
        .includes(q);
    });
  }, [groupItems, category, query]);

  const totalRegistryCount = registryIndex.items.length;
  const totalLiveCount = SHOWCASE_ALL_ITEMS.length;

  const groupTabs: ReadonlyArray<{
    id: "all" | ShowcaseGroup;
    label: string;
    count: number;
  }> = [
    {
      id: "all",
      label: locale === "vi" ? "Tất cả" : "All Items",
      count: SHOWCASE_ALL_ITEMS.length,
    },
    {
      id: "ui",
      label: locale === "vi" ? "Thành phần UI" : "Base UI",
      count: SHOWCASE_UI_ITEMS.length,
    },
    {
      id: "block",
      label: locale === "vi" ? "Khối Giao diện" : "Optical Blocks",
      count: SHOWCASE_BLOCK_ITEMS.length,
    },
    {
      id: "base",
      label: locale === "vi" ? "Nền tảng & Biểu tượng" : "Foundation & Icons",
      count: SHOWCASE_BASE_ITEMS.length,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 pt-8 pb-20">
      {/* Header + 100% Live Coverage Badge */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent" dot>
            {totalLiveCount} / {totalRegistryCount}{" "}
            {locale === "vi" ? "MỤC CHẠY TRỰC TIẾP (100%)" : "ITEMS LIVE (100%)"}
          </Badge>
          <Badge variant="success">
            {locale === "vi"
              ? `${SHOWCASE_UI_ITEMS.length} THÀNH PHẦN · ${SHOWCASE_BLOCK_ITEMS.length} KHỐI · 76 BIỂU TƯỢNG`
              : `${SHOWCASE_UI_ITEMS.length} BASE UI · ${SHOWCASE_BLOCK_ITEMS.length} BLOCKS · 76 ICONS`}
          </Badge>
        </div>

        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
          {subtitle}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="prism-surface-elevated flex flex-col gap-3 rounded-[var(--prism-radius-xl)] p-4">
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
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === "vi"
                    ? "Tìm theo tên, slug hoặc danh mục..."
                    : "Search by name, slug, or category..."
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
              "prism-focus-ring cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
              category === "all"
                ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                : "text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]",
            )}
          >
            {locale === "vi" ? "Tất cả nhóm" : "All Categories"}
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
                "prism-focus-ring cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
                category === key
                  ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                  : "text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Demo Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<SearchIcon size={20} />}
          title={
            locale === "vi"
              ? "Không tìm thấy thành phần phù hợp"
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
              {locale === "vi" ? "Xóa bộ lọc" : "Reset filters"}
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
