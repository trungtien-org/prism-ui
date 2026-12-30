"use client";
/**
 * @registry
 * name="glass-inspector"
 * type="block"
 * title="GlassInspector"
 * description="Minimal studio inspector panel pairing a calm matte reading surface with grouped optical controls and live telemetry footer."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface GlassInspectorSection {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface GlassInspectorProps {
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  sections: GlassInspectorSection[];
  footer?: React.ReactNode;
  surface?: "reading" | "optical";
  className?: string;
}

export function GlassInspector({
  title,
  subtitle,
  badge,
  sections,
  footer,
  surface = "reading",
  className,
}: GlassInspectorProps) {
  return (
    <aside
      aria-label={title}
      className={cn(
        surface === "optical" ? "prism-surface prism-specular-card" : "prism-doc-surface",
        "flex min-w-0 flex-col overflow-hidden rounded-[var(--prism-radius-lg)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--prism-border)] px-4 py-3">
        <div className="min-w-0">
          <h2 className="prism-display truncate text-sm font-semibold text-[var(--prism-fg)]">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-[var(--prism-muted)]">{subtitle}</p>
          ) : null}
        </div>
        {badge ? <div className="shrink-0">{badge}</div> : null}
      </div>

      <div className="flex flex-1 flex-col divide-y divide-[var(--prism-border)]">
        {sections.map((section) => (
          <div key={section.id} className="flex flex-col gap-2.5 px-4 py-3">
            <span className="prism-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--prism-muted)]">
              {section.label}
            </span>
            <div className="min-w-0">{section.content}</div>
          </div>
        ))}
      </div>

      {footer ? (
        <div className="border-t border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-4 py-2 text-xs text-[var(--prism-muted)]">
          {footer}
        </div>
      ) : null}
    </aside>
  );
}
