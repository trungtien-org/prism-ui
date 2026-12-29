"use client";
/**
 * @registry
 * name="toggle-group"
 * type="ui"
 * title="ToggleGroup"
 * description="Segmented optical toggle group supporting single or multiple active pills with tactile glass elevation."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface ToggleGroupItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  items: readonly ToggleGroupItem[];
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  size?: "sm" | "md";
  className?: string;
}

export function ToggleGroup({
  items,
  type = "single",
  value,
  defaultValue,
  onValueChange,
  size = "md",
  className,
}: ToggleGroupProps) {
  const { playSound } = usePrism();
  const [internal, setInternal] = React.useState<string | string[]>(
    defaultValue ?? (type === "multiple" ? [] : items[0]?.value ?? ""),
  );

  const activeValue = value !== undefined ? value : internal;
  const activeSet = React.useMemo(
    () =>
      new Set(
        Array.isArray(activeValue) ? activeValue : activeValue ? [activeValue] : [],
      ),
    [activeValue],
  );

  const toggle = (val: string) => {
    playSound("toggle");
    if (type === "multiple") {
      const next = activeSet.has(val)
        ? Array.from(activeSet).filter((v) => v !== val)
        : [...Array.from(activeSet), val];
      setInternal(next);
      onValueChange?.(next);
    } else {
      setInternal(val);
      onValueChange?.(val);
    }
  };

  return (
    <div
      role="group"
      className={cn(
        "prism-inset inline-flex items-center gap-1 rounded-[var(--prism-radius-md)] p-1",
        className,
      )}
    >
      {items.map((item) => {
        const pressed = activeSet.has(item.value);
        return (
          <button
            key={item.value}
            type="button"
            disabled={item.disabled}
            aria-pressed={pressed}
            onClick={() => toggle(item.value)}
            className={cn(
              "prism-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--prism-radius-sm)] font-medium transition-[transform,opacity,background-color,border-color,box-shadow] disabled:pointer-events-none disabled:opacity-40",
              size === "sm" ? "h-7.5 px-2.5 text-xs" : "h-8.5 px-3.5 text-xs",
              pressed
                ? "prism-surface-elevated text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)]"
                : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
            )}
          >
            {item.icon ? <span className="opacity-85">{item.icon}</span> : null}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
