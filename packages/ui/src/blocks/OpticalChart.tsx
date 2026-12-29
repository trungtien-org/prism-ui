"use client";
/**
 * @registry
 * name="optical-chart"
 * type="block"
 * title="OpticalChart"
 * description="Translucent Apple Health and Linear inspired SVG chart supporting area, line, and bar views with luminous gradients and hover readout."
 */
import * as React from "react";
import { BarChartIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface OpticalChartPoint {
  label: string;
  value: number;
}

export interface OpticalChartProps {
  title?: string;
  unit?: string;
  data?: readonly OpticalChartPoint[];
  defaultVariant?: "area" | "bar" | "line";
  className?: string;
}

const DEFAULT_DATA: readonly OpticalChartPoint[] = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 58 },
  { label: "Wed", value: 51 },
  { label: "Thu", value: 74 },
  { label: "Fri", value: 86 },
  { label: "Sat", value: 79 },
  { label: "Sun", value: 94 },
];

export function OpticalChart({
  title = "Optical Frame Budget",
  unit = "fps",
  data = DEFAULT_DATA,
  defaultVariant = "area",
  className,
}: OpticalChartProps) {
  const { playSound } = usePrism();
  const [variant, setVariant] = React.useState<"area" | "bar" | "line">(defaultVariant);
  const [activeIdx, setActiveIdx] = React.useState<number>(data.length - 1);

  const maxVal = Math.max(1, ...data.map((d) => d.value));
  const width = 320;
  const height = 130;
  const padX = 16;
  const padY = 14;

  const coords = data.map((d, idx) => {
    const x =
      padX +
      (idx / Math.max(1, data.length - 1)) * (width - padX * 2);
    const y =
      height - padY - (d.value / maxVal) * (height - padY * 2);
    return { ...d, x, y };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1]?.x ?? width} ${height - padY} L ${coords[0]?.x ?? padX} ${height - padY} Z`;

  const activePoint = coords[activeIdx] ?? coords[coords.length - 1];

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BarChartIcon size={16} className="text-[var(--prism-accent)]" />
          <div>
            <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
              {title}
            </h3>
            {activePoint ? (
              <p className="prism-mono text-xs text-[var(--prism-accent)]">
                {activePoint.label}: {activePoint.value} {unit}
              </p>
            ) : null}
          </div>
        </div>

        <div className="prism-inset inline-flex rounded-xl p-0.5 text-[11px]">
          {(["area", "line", "bar"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                playSound("tick");
                setVariant(mode);
              }}
              className={cn(
                "cursor-pointer rounded-lg px-2.5 py-1 font-medium capitalize transition-colors",
                variant === mode
                  ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                  : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="prism-inset rounded-[var(--prism-radius-lg)] p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-36 w-full overflow-visible">
          <defs>
            <linearGradient id="prism-chart-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--prism-accent)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--prism-accent)" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1={padX}
              x2={width - padX}
              y1={padY + ratio * (height - padY * 2)}
              y2={padY + ratio * (height - padY * 2)}
              stroke="var(--prism-border)"
              strokeDasharray="3 3"
            />
          ))}

          {variant === "bar" ? (
            coords.map((c, idx) => {
              const barW = Math.max(14, (width - padX * 2) / data.length - 10);
              const barH = Math.max(4, height - padY - c.y);
              return (
                <rect
                  key={c.label}
                  x={c.x - barW / 2}
                  y={c.y}
                  width={barW}
                  height={barH}
                  rx="6"
                  fill="url(#prism-chart-fill)"
                  stroke={idx === activeIdx ? "var(--prism-accent)" : "var(--prism-border-strong)"}
                  strokeWidth={idx === activeIdx ? "1.6" : "1"}
                  className="cursor-pointer transition-opacity"
                  onMouseEnter={() => setActiveIdx(idx)}
                />
              );
            })
          ) : (
            <>
              {variant === "area" ? (
                <path d={areaPath} fill="url(#prism-chart-fill)" />
              ) : null}
              <path
                d={linePath}
                fill="none"
                stroke="var(--prism-accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {coords.map((c, idx) => (
                <circle
                  key={c.label}
                  cx={c.x}
                  cy={c.y}
                  r={idx === activeIdx ? 5 : 3.2}
                  fill={idx === activeIdx ? "var(--prism-accent)" : "var(--prism-surface-solid)"}
                  stroke="var(--prism-accent)"
                  strokeWidth="2"
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveIdx(idx)}
                />
              ))}
            </>
          )}
        </svg>

        <div className="mt-1 flex items-center justify-between px-2 text-[11px] text-[var(--prism-muted)]">
          {data.map((d, idx) => (
            <button
              key={d.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "prism-mono cursor-pointer transition-colors",
                idx === activeIdx && "font-bold text-[var(--prism-accent)]",
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
