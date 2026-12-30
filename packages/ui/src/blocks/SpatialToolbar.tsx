"use client";
/**
 * @registry
 * name="spatial-toolbar"
 * type="block"
 * title="SpatialToolbar"
 * description="Slim floating optical studio toolbar with active tool states, grouped dividers, trailing telemetry readout, and reduced-transparency fallback."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SpatialToolbarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  dividerBefore?: boolean;
  onSelect?: () => void;
}

export interface SpatialToolbarProps {
  items: SpatialToolbarItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  trailing?: React.ReactNode;
  ariaLabel?: string;
  compact?: boolean;
  className?: string;
}

export function SpatialToolbar({
  items,
  activeId,
  onSelect,
  trailing,
  ariaLabel = "Spatial toolbar",
  compact = false,
  className,
}: SpatialToolbarProps) {
  const { playSound } = usePrism();

  return (
    <div
      role="toolbar"
      aria-label={ariaLabel}
      className={cn(
        "prism-surface-elevated prism-specular-card inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-[var(--prism-radius-lg)] px-1.5 py-1 sm:gap-1 sm:px-2 sm:py-1.5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-0.5 sm:gap-1">
        {items.map((item) => {
          const isActive = item.active ?? item.id === activeId;
          return (
            <React.Fragment key={item.id}>
              {item.dividerBefore ? (
                <span
                  aria-hidden="true"
                  className="mx-0.5 hidden h-5 w-px bg-[var(--prism-border)] sm:inline-block"
                />
              ) : null}
              <button
                type="button"
                disabled={item.disabled}
                aria-pressed={isActive}
                title={item.label}
                onClick={() => {
                  playSound("soft");
                  item.onSelect?.();
                  onSelect?.(item.id);
                }}
                className={cn(
                  "prism-btn prism-press-chip prism-touch-target prism-focus-ring inline-flex h-8 cursor-pointer items-center gap-1 px-2 text-xs font-medium transition-colors disabled:pointer-events-none disabled:opacity-45 sm:gap-1.5 sm:px-2.5",
                  isActive
                    ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                    : "text-[var(--prism-fg-secondary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--prism-surface-inset)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]",
                )}
              >
                <span className="shrink-0">{item.icon}</span>
                {!compact ? <span className="whitespace-nowrap">{item.label}</span> : null}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {trailing ? (
        <div className="ml-1 flex items-center gap-2 border-l border-[var(--prism-border)] pl-2.5">
          {trailing}
        </div>
      ) : null}
    </div>
  );
}
