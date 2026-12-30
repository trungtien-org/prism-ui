"use client";
/**
 * @registry
 * name="combobox"
 * type="ui"
 * title="Combobox"
 * description="Searchable single or multi-select optical combobox with grouped options, removable glass chips, clear button, and keyboard navigation."
 */
import * as React from "react";
import { CheckIcon, ChevronDownIcon, CloseIcon, SearchIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface ComboboxOption {
  value: string;
  label: string;
  group?: string;
  description?: string;
}

export interface ComboboxProps {
  options: readonly ComboboxOption[];
  multiple?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
  className?: string;
}

export function Combobox({
  options,
  multiple = false,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select option...",
  searchPlaceholder = "Filter options...",
  emptyLabel = "No matching items",
  className,
}: ComboboxProps) {
  const { playSound } = usePrism();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [internal, setInternal] = React.useState<string | string[]>(
    defaultValue ?? (multiple ? [] : ""),
  );
  const rootRef = React.useRef<HTMLDivElement | null>(null);

  const current = value !== undefined ? value : internal;
  const selectedValues = React.useMemo(
    () => (Array.isArray(current) ? current : current ? [current] : []),
    [current],
  );

  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) =>
      `${o.label} ${o.group ?? ""} ${o.description ?? ""}`.toLowerCase().includes(q),
    );
  }, [options, query]);

  const toggleOption = (val: string) => {
    playSound("tap");
    if (multiple) {
      const next = selectedValues.includes(val)
        ? selectedValues.filter((v) => v !== val)
        : [...selectedValues, val];
      setInternal(next);
      onValueChange?.(next);
    } else {
      setInternal(val);
      onValueChange?.(val);
      setOpen(false);
    }
  };

  const clearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSound("soft");
    const next = multiple ? [] : "";
    setInternal(next);
    onValueChange?.(next);
  };

  const selectedOptions = options.filter((o) => selectedValues.includes(o.value));

  const handleTriggerClick = () => {
    playSound(open ? "close" : "open");
    setOpen((p) => !p);
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((p) => !p);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative w-full max-w-sm", className)}>
      <div
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        tabIndex={0}
        onKeyDown={handleTriggerKeyDown}
        onClick={handleTriggerClick}
        className="prism-inset prism-focus-ring flex min-h-10 w-full cursor-pointer flex-wrap items-center justify-between gap-1.5 rounded-[var(--prism-radius-sm)] px-3 py-1.5 text-sm transition-colors hover:border-[var(--prism-border-strong)]"
      >
        <div className="flex flex-1 flex-wrap items-center gap-1.5">
          {selectedOptions.length === 0 ? (
            <span className="text-[var(--prism-muted)]">{placeholder}</span>
          ) : multiple ? (
            selectedOptions.map((opt) => (
              <span
                key={opt.value}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--prism-accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--prism-accent)]"
              >
                <span>{opt.label}</span>
                <button
                  type="button"
                  aria-label={`Remove ${opt.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleOption(opt.value);
                  }}
                  className="cursor-pointer rounded-full hover:text-[var(--prism-fg)]"
                >
                  <CloseIcon size={11} />
                </button>
              </span>
            ))
          ) : (
            <span className="font-medium text-[var(--prism-fg)]">
              {selectedOptions[0]?.label}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 text-[var(--prism-muted)]">
          {selectedOptions.length > 0 ? (
            <button
              type="button"
              aria-label="Clear selection"
              onClick={clearAll}
              className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--prism-surface-subtle)] hover:text-[var(--prism-fg)]"
            >
              <CloseIcon size={12} />
            </button>
          ) : null}
          <ChevronDownIcon
            size={15}
            className={cn("transition-transform", open && "rotate-180")}
          />
        </div>
      </div>

      {open ? (
        <div
          role="listbox"
          aria-multiselectable={multiple}
          className="prism-surface-elevated absolute right-0 left-0 z-40 mt-2 overflow-hidden rounded-[var(--prism-radius-lg)] p-2 shadow-[var(--prism-shadow-lg)]"
        >
          <div className="mb-2 flex items-center gap-2 rounded-xl border border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-2.5 py-1.5">
            <SearchIcon size={14} className="text-[var(--prism-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded bg-transparent px-1 text-base sm:text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] focus-visible:outline-2 focus-visible:outline-[var(--prism-ring)]"
            />
          </div>

          <div className="max-h-52 overflow-y-auto">
            {filtered.length === 0 ? (
              <p className="py-4 text-center text-xs text-[var(--prism-muted)]">
                {emptyLabel}
              </p>
            ) : (
              filtered.map((opt) => {
                const active = selectedValues.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => toggleOption(opt.value)}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors",
                      active
                        ? "bg-[var(--prism-accent-soft)] font-semibold text-[var(--prism-accent)]"
                        : "text-[var(--prism-fg)] hover:bg-[var(--prism-surface-inset)]",
                    )}
                  >
                    <div className="flex flex-col">
                      <span>{opt.label}</span>
                      {opt.description ? (
                        <span className="text-[11px] font-normal text-[var(--prism-muted)]">
                          {opt.description}
                        </span>
                      ) : null}
                    </div>
                    {active ? <CheckIcon size={14} /> : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
