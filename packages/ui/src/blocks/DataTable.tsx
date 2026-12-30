"use client";
/**
 * @registry
 * name="data-table"
 * type="block"
 * title="DataTable"
 * description="Full optical glass and matte ceramic data table with live search filtering, column sorting, multi-row selection, status pills, and pagination."
 */
import * as React from "react";
import { CheckIcon, SearchIcon, SortIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";
import { Pagination } from "../components/Pagination";

export interface DataTableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: "left" | "right";
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T extends { id: string }> {
  columns: readonly DataTableColumn<T>[];
  data: readonly T[];
  pageSize?: number;
  searchable?: boolean;
  selectable?: boolean;
  searchPlaceholder?: string;
  title?: string;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  pageSize = 5,
  searchable = true,
  selectable = true,
  searchPlaceholder = "Filter rows...",
  title,
  className,
}: DataTableProps<T>) {
  const { playSound } = usePrism();
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...data];
    return data.filter((row) =>
      Object.values(row).some((val) => String(val).toLowerCase().includes(q)),
    );
  }, [data, query]);

  const sorted = React.useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortKey as keyof T];
      const bv = b[sortKey as keyof T];
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    playSound("tick");
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const toggleRow = (id: string) => {
    playSound("tap");
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const allOnPageSelected =
    pageRows.length > 0 && pageRows.every((r) => selectedIds.includes(r.id));

  const toggleAllOnPage = () => {
    playSound("toggle");
    if (allOnPageSelected) {
      const pageSet = new Set(pageRows.map((r) => r.id));
      setSelectedIds((prev) => prev.filter((id) => !pageSet.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...pageRows.map((r) => r.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {title ? (
            <h3 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
              {title}
            </h3>
          ) : null}
          <Badge variant="glass">{sorted.length} rows</Badge>
          {selectedIds.length > 0 ? (
            <Badge variant="accent">{selectedIds.length} selected</Badge>
          ) : null}
        </div>
        {searchable ? (
          <div className="prism-inset flex h-9 w-full items-center gap-2 rounded-xl px-3 sm:w-64">
            <SearchIcon size={14} className="text-[var(--prism-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-base sm:text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
            />
          </div>
        ) : null}
      </div>

      <div className="overflow-x-auto rounded-[var(--prism-radius-md)] border border-[var(--prism-border)]">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--prism-border)] bg-[var(--prism-surface-subtle)]">
              {selectable ? (
                <th className="w-10 px-3 py-2.5">
                  <button
                    type="button"
                    aria-label="Select all visible rows"
                    onClick={toggleAllOnPage}
                    className={cn(
                      "flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded-md border transition-colors",
                      allOnPageSelected
                        ? "border-[var(--prism-accent)] bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                        : "border-[var(--prism-border-strong)] bg-[var(--prism-surface-inset)]",
                    )}
                  >
                    {allOnPageSelected ? <CheckIcon size={11} /> : null}
                  </button>
                </th>
              ) : null}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-3.5 py-2.5 font-semibold tracking-wide text-[var(--prism-muted)] uppercase",
                    col.align === "right" && "text-right",
                  )}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1 hover:text-[var(--prism-fg)]",
                        sortKey === col.key && "text-[var(--prism-accent)]",
                      )}
                    >
                      <span>{col.header}</span>
                      <SortIcon size={12} />
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="py-8 text-center text-[var(--prism-muted)]"
                >
                  No matching records found.
                </td>
              </tr>
            ) : (
              pageRows.map((row) => {
                const checked = selectedIds.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    className={cn(
                      "border-b border-[var(--prism-border)]/70 last:border-b-0 transition-colors hover:bg-[var(--prism-surface-subtle)]",
                      checked && "bg-[var(--prism-accent-soft)]/50",
                    )}
                  >
                    {selectable ? (
                      <td className="px-3 py-2.5">
                        <button
                          type="button"
                          aria-label={`Select row ${row.id}`}
                          onClick={() => toggleRow(row.id)}
                          className={cn(
                            "flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded-md border transition-colors",
                            checked
                              ? "border-[var(--prism-accent)] bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                              : "border-[var(--prism-border-strong)] bg-[var(--prism-surface-inset)]",
                          )}
                        >
                          {checked ? <CheckIcon size={11} /> : null}
                        </button>
                      </td>
                    ) : null}
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          "px-3.5 py-2.5 text-[var(--prism-fg)]",
                          col.align === "right" && "text-right",
                        )}
                      >
                        {col.render ? col.render(row) : String(row[col.key] ?? "")}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--prism-muted)]">
        <span className="prism-mono">
          Page {safePage} / {totalPages}
        </span>
        <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
}
