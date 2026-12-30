"use client";
/**
 * @registry
 * name="command-palette"
 * type="ui"
 * title="CommandPalette"
 * description="Raycast-inspired optical command palette with live search filtering, keyboard shortcuts, and grouped commands."
 */
import * as React from "react";
import { SearchIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Kbd } from "./Kbd";

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  description?: string;
  shortcut?: string;
  icon?: React.ReactNode;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  items: readonly CommandItem[];
  placeholder?: string;
  emptyLabel?: string;
  className?: string;
}

export function CommandPalette({
  items,
  placeholder = "Search commands, materials, components...",
  emptyLabel = "No matching commands.",
  className,
}: CommandPaletteProps) {
  const { playSound } = usePrism();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.group ?? ""} ${item.description ?? ""}`
        .toLowerCase()
        .includes(q),
    );
  }, [items, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      playSound("confirm");
      filtered[activeIndex].onSelect();
    }
  };

  return (
    <div
      className={cn(
        "prism-surface-elevated prism-specular-card flex w-full flex-col overflow-hidden rounded-[var(--prism-radius-xl)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-[var(--prism-border)] px-4 py-3">
        <SearchIcon size={17} className="text-[var(--prism-muted)] shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full bg-transparent text-base sm:text-sm text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
        />
        <Kbd>ESC</Kbd>
      </div>
      <div className="max-h-72 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <div className="py-8 text-center text-xs text-[var(--prism-muted)]">
            {emptyLabel}
          </div>
        ) : (
          <ul role="listbox" className="flex flex-col gap-1">
            {filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      playSound("confirm");
                      item.onSelect();
                    }}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--prism-radius-sm)] px-3 py-2.5 text-left transition-colors",
                      active
                        ? "bg-[var(--prism-accent-soft)] text-[var(--prism-fg)]"
                        : "text-[var(--prism-fg-secondary)] hover:bg-[var(--prism-surface-subtle)]",
                    )}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      {item.icon ? (
                        <span className="text-[var(--prism-accent)] shrink-0">
                          {item.icon}
                        </span>
                      ) : null}
                      <span className="flex flex-col min-w-0">
                        <span className="truncate text-sm font-medium text-[var(--prism-fg)]">
                          {item.label}
                        </span>
                        {item.description ? (
                          <span className="truncate text-xs text-[var(--prism-muted)]">
                            {item.description}
                          </span>
                        ) : null}
                      </span>
                    </span>
                    {item.shortcut ? <Kbd>{item.shortcut}</Kbd> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
