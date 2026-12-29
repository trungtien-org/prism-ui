"use client";
/**
 * @registry
 * name="glass-metric-strip"
 * type="block"
 * title="GlassMetricStrip"
 * description="Multi-metric optical KPI strip with crisp SVG sparklines and tabular numerals."
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/Badge";
import { OpticalCard } from "./OpticalCard";

export interface GlassMetricItem {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
  sparkline: readonly number[];
}

export interface GlassMetricStripProps {
  items: readonly GlassMetricItem[];
  className?: string;
}

function buildSparklinePath(points: readonly number[]): string {
  if (points.length === 0) return "";
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = Math.max(1, max - min);
  return points
    .map((val, idx) => {
      const x = (idx / Math.max(1, points.length - 1)) * 100;
      const y = 26 - ((val - min) / span) * 22;
      return `${idx === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export function GlassMetricStrip({ items, className }: GlassMetricStripProps) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {items.map((item) => (
        <OpticalCard key={item.id} className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--prism-muted)]">
              {item.label}
            </span>
            <Badge variant={item.positive === false ? "danger" : "success"}>
              {item.delta}
            </Badge>
          </div>
          <div className="mt-3 flex items-end justify-between gap-3">
            <span className="prism-display prism-mono text-2xl font-semibold text-[var(--prism-fg)]">
              {item.value}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 100 30"
              className="h-8 w-24 shrink-0 overflow-visible"
            >
              <path
                d={buildSparklinePath(item.sparkline)}
                fill="none"
                stroke={
                  item.positive === false
                    ? "var(--prism-danger)"
                    : "var(--prism-accent)"
                }
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </OpticalCard>
      ))}
    </div>
  );
}
