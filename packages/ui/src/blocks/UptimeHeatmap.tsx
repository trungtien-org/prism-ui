"use client";
/**
 * @registry
 * name="uptime-heatmap"
 * type="block"
 * title="UptimeHeatmap"
 * description="90-day optical reliability matrix with luminous status cells, hover specular inspection bar, and aggregate SLA percentage."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/Badge";

export interface UptimeDay {
  day: number;
  label: string;
  status: "operational" | "degraded" | "outage";
  latencyMs: number;
}

export interface UptimeHeatmapProps {
  serviceName?: string;
  days?: readonly UptimeDay[];
  className?: string;
}

function buildDefaultDays(): UptimeDay[] {
  return Array.from({ length: 90 }, (_, idx) => {
    const status: UptimeDay["status"] =
      idx === 23 || idx === 61 ? "degraded" : idx === 44 ? "outage" : "operational";
    const latencyMs =
      status === "outage" ? 412 : status === "degraded" ? 148 : 24 + ((idx * 7) % 19);
    return {
      day: idx + 1,
      label: `Day ${idx + 1}`,
      status,
      latencyMs,
    };
  });
}

export function UptimeHeatmap({
  serviceName = "Prism Registry CDN",
  days,
  className,
}: UptimeHeatmapProps) {
  const data = React.useMemo(() => days ?? buildDefaultDays(), [days]);
  const [hovered, setHovered] = React.useState<UptimeDay | null>(null);

  const operationalCount = data.filter((d) => d.status === "operational").length;
  const uptimePct = ((operationalCount / Math.max(1, data.length)) * 100).toFixed(2);

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-3.5 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
            {serviceName}
          </h3>
          <p className="text-xs text-[var(--prism-muted)]">
            90-day optical telemetry window
          </p>
        </div>
        <Badge variant="success" dot>
          {uptimePct}% uptime
        </Badge>
      </div>

      <div
        role="img"
        aria-label={`${serviceName} 90-day uptime ${uptimePct}%`}
        className="grid grid-cols-15 gap-1 sm:grid-cols-30"
      >
        {data.map((d) => {
          const color =
            d.status === "operational"
              ? "bg-[var(--prism-success)]/80 hover:bg-[var(--prism-success)]"
              : d.status === "degraded"
                ? "bg-[var(--prism-warning)]/85 hover:bg-[var(--prism-warning)]"
                : "bg-[var(--prism-danger)]/85 hover:bg-[var(--prism-danger)]";
          return (
            <button
              key={d.day}
              type="button"
              onMouseEnter={() => setHovered(d)}
              onFocus={() => setHovered(d)}
              onMouseLeave={() => setHovered(null)}
              aria-label={`${d.label}: ${d.status} (${d.latencyMs}ms)`}
              className={cn(
                "h-6 w-full cursor-pointer rounded-[4px] transition-transform hover:scale-110",
                color,
              )}
            />
          );
        })}
      </div>

      <div className="prism-inset flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-xs">
        {hovered ? (
          <>
            <span className="font-semibold text-[var(--prism-fg)]">
              {hovered.label} · {hovered.status}
            </span>
            <span className="prism-mono text-[var(--prism-accent)]">
              p95 {hovered.latencyMs}ms
            </span>
          </>
        ) : (
          <>
            <span className="text-[var(--prism-muted)]">90 days ago</span>
            <span className="text-[var(--prism-muted)]">
              Hover any cell to inspect latency
            </span>
            <span className="text-[var(--prism-muted)]">Today</span>
          </>
        )}
      </div>
    </div>
  );
}
