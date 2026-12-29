"use client";
/**
 * @registry
 * name="stat-metric"
 * type="ui"
 * title="StatMetric"
 * description="Tabular-numeral optical KPI metric card with delta pill and subtle trend indicator."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "./Badge";

export interface StatMetricProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "success" | "danger" | "info" | "glass";
  footnote?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function StatMetric({
  label,
  value,
  delta,
  deltaTone = "success",
  footnote,
  icon,
  className,
}: StatMetricProps) {
  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-3 rounded-[var(--prism-radius-lg)] p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--prism-muted)]">{label}</span>
        {icon ? (
          <span className="text-[var(--prism-accent)] opacity-90">{icon}</span>
        ) : null}
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="prism-display prism-mono text-2xl font-semibold text-[var(--prism-fg)]">
          {value}
        </span>
        {delta ? <Badge variant={deltaTone}>{delta}</Badge> : null}
      </div>
      {footnote ? (
        <span className="text-xs text-[var(--prism-muted)]">{footnote}</span>
      ) : null}
    </div>
  );
}
