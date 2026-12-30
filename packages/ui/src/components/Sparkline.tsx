"use client";
/**
 * @registry
 * name="sparkline"
 * type="ui"
 * title="OpticalSparkline"
 * description="Zero-dependency smooth SVG sparkline with pointer and keyboard scrubbing, unique gradient fills, and fixed-height tabular readout."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SparklinePoint {
  value: number;
  label?: string;
}

export interface OpticalSparklineProps {
  data: readonly (number | SparklinePoint)[];
  width?: number;
  height?: number;
  tone?: "accent" | "success" | "warning" | "danger";
  filled?: boolean;
  interactive?: boolean;
  valueFormatter?: (value: number) => string;
  ariaLabel?: string;
  className?: string;
}

const TONE_COLOR = {
  accent: "var(--prism-accent)",
  success: "var(--prism-success)",
  warning: "var(--prism-warning)",
  danger: "var(--prism-danger)",
} as const;

function buildSmoothPath(points: ReadonlyArray<{ x: number; y: number }>): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0]!.x} ${points[0]!.y}`;
  if (points.length === 2) {
    return `M ${points[0]!.x} ${points[0]!.y} L ${points[1]!.x} ${points[1]!.y}`;
  }
  let d = `M ${points[0]!.x.toFixed(2)} ${points[0]!.y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]!;
    const p1 = points[i + 1]!;
    const midX = ((p0.x + p1.x) / 2).toFixed(2);
    const midY = ((p0.y + p1.y) / 2).toFixed(2);
    if (i === 0) {
      d += ` Q ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} ${midX} ${midY}`;
    } else {
      d += ` T ${midX} ${midY}`;
    }
  }
  const last = points[points.length - 1]!;
  d += ` L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
  return d;
}

export function OpticalSparkline({
  data,
  width = 220,
  height = 56,
  tone = "accent",
  filled = true,
  interactive = true,
  valueFormatter = (v) => String(v),
  ariaLabel = "Sparkline trend chart",
  className,
}: OpticalSparklineProps) {
  const { theme } = usePrism();
  const gradientId = React.useId().replace(/:/g, "");
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const normalized = React.useMemo(
    () =>
      data.map((entry, idx) =>
        typeof entry === "number"
          ? { value: entry, label: `#${idx + 1}` }
          : { value: entry.value, label: entry.label ?? `#${idx + 1}` },
      ),
    [data],
  );

  const padX = 4;
  const padY = 6;
  const innerW = Math.max(1, width - padX * 2);
  const innerH = Math.max(1, height - padY * 2);

  const values = normalized.map((p) => p.value);
  const minVal = values.length ? Math.min(...values) : 0;
  const maxVal = values.length ? Math.max(...values) : 0;
  const range = maxVal - minVal || 1;
  const latestVal = values[values.length - 1] ?? 0;

  const coords = React.useMemo(
    () =>
      normalized.map((point, idx) => {
        const x =
          normalized.length <= 1
            ? padX + innerW / 2
            : padX + (idx / (normalized.length - 1)) * innerW;
        const y = padY + innerH - ((point.value - minVal) / range) * innerH;
        return { x, y, ...point };
      }),
    [normalized, innerW, innerH, minVal, range],
  );

  const linePath = React.useMemo(() => buildSmoothPath(coords), [coords]);
  const areaPath = React.useMemo(() => {
    if (coords.length < 2) return "";
    const first = coords[0]!;
    const last = coords[coords.length - 1]!;
    const baseline = height - padY;
    return `${linePath} L ${last.x.toFixed(2)} ${baseline} L ${first.x.toFixed(2)} ${baseline} Z`;
  }, [coords, linePath, height]);

  const color = TONE_COLOR[tone];
  const fillOpacity = theme === "ceramic" || theme === "anodized" ? 0.16 : 0.24;
  const activeCoord =
    activeIndex !== null && coords[activeIndex] ? coords[activeIndex] : null;
  const summaryLabel = `${ariaLabel}: min ${valueFormatter(minVal)}, max ${valueFormatter(maxVal)}, latest ${valueFormatter(latestVal)}`;

  const updateFromPointer = (clientX: number) => {
    if (!interactive || coords.length === 0) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (coords.length - 1));
    setActiveIndex(idx);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || coords.length === 0) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev === null ? coords.length - 1 : Math.min(coords.length - 1, prev + 1),
      );
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev === null ? coords.length - 1 : Math.max(0, prev - 1),
      );
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(coords.length - 1);
    } else if (event.key === "Escape") {
      setActiveIndex(null);
    }
  };

  const displayPoint = activeCoord ?? coords[coords.length - 1] ?? null;

  return (
    <div
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? "application" : "img"}
      aria-label={summaryLabel}
      aria-valuetext={
        interactive && displayPoint
          ? `${displayPoint.label}: ${valueFormatter(displayPoint.value)}`
          : undefined
      }
      onKeyDown={handleKeyDown}
      onPointerLeave={() => setActiveIndex(null)}
      className={cn(
        "prism-focus-ring inline-flex max-w-full flex-col gap-1 rounded-[var(--prism-radius-xs)]",
        className,
      )}
    >
      {interactive ? (
        <div className="flex h-5 items-center justify-between gap-3 text-xs leading-snug">
          <span className="truncate text-[var(--prism-muted)]">
            {displayPoint ? displayPoint.label : ""}
          </span>
          <span
            className="prism-mono shrink-0 font-semibold tabular-nums"
            style={{ color }}
          >
            {displayPoint ? valueFormatter(displayPoint.value) : ""}
          </span>
        </div>
      ) : null}

      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        onPointerMove={(e) => updateFromPointer(e.clientX)}
        onPointerDown={(e) => updateFromPointer(e.clientX)}
        className="block max-w-full overflow-visible"
        aria-hidden="true"
      >
        {filled && areaPath ? (
          <>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={fillOpacity} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <path d={areaPath} fill={`url(#${gradientId})`} />
          </>
        ) : null}

        {linePath ? (
          <path
            d={linePath}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}

        {activeCoord ? (
          <g>
            <line
              x1={activeCoord.x}
              y1={padY}
              x2={activeCoord.x}
              y2={height - padY}
              stroke="var(--prism-border-strong)"
              strokeWidth={1}
              strokeDasharray="2 2"
            />
            {theme === "liquid-glass" || theme === "obsidian" ? (
              <circle
                cx={activeCoord.x}
                cy={activeCoord.y}
                r={6}
                fill={color}
                opacity={0.22}
              />
            ) : null}
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r={3}
              fill={color}
              stroke="var(--prism-surface-solid)"
              strokeWidth={1.5}
            />
          </g>
        ) : null}
      </svg>
    </div>
  );
}
