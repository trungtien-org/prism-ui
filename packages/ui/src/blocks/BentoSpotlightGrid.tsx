"use client";
/**
 * @registry
 * name="bento-spotlight-grid"
 * type="block"
 * title="BentoSpotlightGrid"
 * description="Multi-column architectural Bento layout projecting synchronized pointer specular spotlights across tiles."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { OpticalCard } from "./OpticalCard";

export interface BentoSpotlightItem {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
  metric?: string;
  icon?: React.ReactNode;
  span?: "1" | "2";
  footer?: React.ReactNode;
}

export interface BentoSpotlightGridProps {
  items: readonly BentoSpotlightItem[];
  className?: string;
}

export function BentoSpotlightGrid({ items, className }: BentoSpotlightGridProps) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-3", className)}>
      {items.map((item) => (
        <OpticalCard
          key={item.id}
          interactiveLight
          className={cn(
            "flex flex-col justify-between gap-5",
            item.span === "2" ? "md:col-span-2" : "md:col-span-1",
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1.5">
              {item.eyebrow ? (
                <span className="prism-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--prism-accent)]">
                  {item.eyebrow}
                </span>
              ) : null}
              <h3 className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
                {item.title}
              </h3>
            </div>
            {item.icon ? (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--prism-border)] bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
                {item.icon}
              </span>
            ) : null}
          </div>

          <p className="text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
            {item.description}
          </p>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--prism-border)] pt-3.5">
            {item.metric ? (
              <span className="prism-mono text-sm font-semibold text-[var(--prism-fg)]">
                {item.metric}
              </span>
            ) : (
              <span />
            )}
            {item.footer}
          </div>
        </OpticalCard>
      ))}
    </div>
  );
}
