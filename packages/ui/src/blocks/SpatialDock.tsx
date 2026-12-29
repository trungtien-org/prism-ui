"use client";
/**
 * @registry
 * name="spatial-dock"
 * type="block"
 * title="SpatialDock"
 * description="Floating visionOS-inspired optical glass dock with smooth pointer proximity spring magnification."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SpatialDockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
  active?: boolean;
  onSelect?: () => void;
}

export interface SpatialDockProps {
  items: readonly SpatialDockItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export function SpatialDock({
  items,
  activeId,
  onSelect,
  className,
}: SpatialDockProps) {
  const { playSound, reducedMotion } = usePrism();
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  return (
    <div
      role="toolbar"
      aria-label="Spatial dock"
      onMouseLeave={() => setHoveredIdx(null)}
      className={cn(
        "prism-surface-elevated prism-specular-card inline-flex max-w-full items-end gap-2 rounded-[var(--prism-radius-xl)] px-3 py-2.5",
        className,
      )}
    >
      {items.map((item, idx) => {
        const isActive = item.active ?? item.id === activeId;
        const distance = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
        const scale =
          reducedMotion || hoveredIdx === null
            ? 1
            : distance === 0
              ? 1.24
              : distance === 1
                ? 1.11
                : 1;
        const lift =
          reducedMotion || hoveredIdx === null
            ? 0
            : distance === 0
              ? -6
              : distance === 1
                ? -2.5
                : 0;

        return (
          <div
            key={item.id}
            className="relative flex flex-col items-center"
            onMouseEnter={() => setHoveredIdx(idx)}
          >
            {hoveredIdx === idx ? (
              <span className="prism-surface-elevated pointer-events-none absolute -top-9 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)]">
                {item.label}
              </span>
            ) : null}
            <button
              type="button"
              aria-label={item.label}
              aria-pressed={isActive}
              onClick={() => {
                playSound("glass");
                item.onSelect?.();
                onSelect?.(item.id);
              }}
              style={{
                transform: `translateY(${lift}px) scale(${scale})`,
              }}
              className={cn(
                "prism-focus-ring relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--prism-radius-md)] border transition-[transform,background-color,border-color,box-shadow] duration-200 ease-[var(--prism-ease-spring)]",
                isActive
                  ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] border-transparent shadow-[0_8px_20px_-4px_var(--prism-accent-glow)]"
                  : "bg-[var(--prism-surface-subtle)] text-[var(--prism-fg)] border-[var(--prism-border)] hover:border-[var(--prism-border-strong)]",
              )}
            >
              {item.icon}
              {item.badge !== undefined ? (
                <span className="prism-mono absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[var(--prism-danger)] px-1 text-[11px] font-semibold text-white">
                  {item.badge}
                </span>
              ) : null}
            </button>
            <span
              aria-hidden="true"
              className={cn(
                "mt-1 h-1 w-1 rounded-full transition-opacity",
                isActive ? "bg-[var(--prism-accent)] opacity-100" : "opacity-0",
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
