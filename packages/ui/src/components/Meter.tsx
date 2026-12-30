"use client";
/**
 * @registry
 * name="meter"
 * type="ui"
 * title="OpticalMeter"
 * description="Semantic 3-zone capacity meter with GPU scaleX transform fill, optional segmented ticks, and WCAG meter ARIA roles."
 */
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface OpticalMeterProps {
  value: number;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
  label?: string;
  valueText?: string;
  size?: "sm" | "md";
  segmented?: boolean;
  className?: string;
}

const SEGMENT_COUNT = 10;

function resolveMeterZone(
  value: number,
  min: number,
  max: number,
  low?: number,
  high?: number,
  optimum?: number,
): { color: string; zoneLabel: string } {
  const span = Math.max(1e-6, max - min);
  const lowVal = low ?? min + span * 0.6;
  const highVal = high ?? min + span * 0.85;
  const optVal = optimum ?? min;

  const optIsLow = optVal <= lowVal;
  const optIsHigh = optVal >= highVal;

  if (optIsLow) {
    if (value < lowVal) return { color: "var(--prism-success)", zoneLabel: "Optimal" };
    if (value < highVal) return { color: "var(--prism-warning)", zoneLabel: "Elevated" };
    return { color: "var(--prism-danger)", zoneLabel: "Critical" };
  }
  if (optIsHigh) {
    if (value >= highVal) return { color: "var(--prism-success)", zoneLabel: "Optimal" };
    if (value >= lowVal) return { color: "var(--prism-warning)", zoneLabel: "Elevated" };
    return { color: "var(--prism-danger)", zoneLabel: "Low" };
  }
  if (value >= lowVal && value <= highVal) {
    return { color: "var(--prism-success)", zoneLabel: "Optimal" };
  }
  return { color: "var(--prism-warning)", zoneLabel: "Out of range" };
}

export function OpticalMeter({
  value,
  min = 0,
  max = 100,
  low,
  high,
  optimum,
  label = "Meter",
  valueText,
  size = "md",
  segmented = false,
  className,
}: OpticalMeterProps) {
  const { reducedMotion } = usePrism();
  const clamped = Math.min(max, Math.max(min, value));
  const span = Math.max(1e-6, max - min);
  const ratio = Math.min(1, Math.max(0, (clamped - min) / span));
  const pct = Math.round(ratio * 100);
  const { color, zoneLabel } = resolveMeterZone(clamped, min, max, low, high, optimum);
  const readout = valueText ?? `${pct}%`;
  const filledSegments = Math.round(ratio * SEGMENT_COUNT);
  const heightClass = size === "sm" ? "h-2" : "h-2.5";

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      <div className="flex items-center justify-between gap-3 text-xs leading-snug">
        <span className="truncate font-medium text-[var(--prism-fg-secondary)]">
          {label}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span
            className="text-[11px] font-medium"
            style={{ color }}
          >
            {zoneLabel}
          </span>
          <span className="prism-mono font-semibold tabular-nums text-[var(--prism-fg)]">
            {readout}
          </span>
        </span>
      </div>

      {segmented ? (
        <div
          role="meter"
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={clamped}
          aria-valuetext={`${readout} (${zoneLabel})`}
          className={cn("flex w-full items-center gap-1", heightClass)}
        >
          {Array.from({ length: SEGMENT_COUNT }, (_, idx) => {
            const active = idx < filledSegments;
            return (
              <span
                key={idx}
                aria-hidden="true"
                className={cn(
                  "h-full flex-1 rounded-[var(--prism-radius-xs)]",
                  !active && "bg-[var(--prism-surface-inset)]",
                  !reducedMotion &&
                    "transition-colors duration-[var(--prism-duration-base)] ease-[var(--prism-ease-out)] motion-reduce:transition-none",
                )}
                style={active ? { backgroundColor: color } : undefined}
              />
            );
          })}
        </div>
      ) : (
        <div
          role="meter"
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={clamped}
          aria-valuetext={`${readout} (${zoneLabel})`}
          className={cn(
            "prism-well relative w-full overflow-hidden rounded-[var(--prism-radius-badge)] p-0",
            heightClass,
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "block h-full w-full origin-left rounded-[inherit]",
              !reducedMotion &&
                "transition-transform duration-[var(--prism-duration-slow)] ease-[var(--prism-ease-glide)] motion-reduce:transition-none",
            )}
            style={{
              backgroundColor: color,
              transform: `scaleX(${ratio})`,
            }}
          />
        </div>
      )}
    </div>
  );
}
