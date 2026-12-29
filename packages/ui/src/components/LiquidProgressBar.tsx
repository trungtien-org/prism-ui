"use client";
/**
 * @registry
 * name="liquid-progress-bar"
 * type="ui"
 * title="LiquidProgressBar"
 * description="Signature fluid optical progress tube adapting across all 5 physical materials with specular meniscus highlight."
 */
import { cn } from "../lib/cn";

export interface LiquidProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  caption?: string;
  tone?: "accent" | "success" | "warning" | "spectrum";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LiquidProgressBar({
  value,
  max = 100,
  label,
  caption,
  tone = "accent",
  size = "md",
  className,
}: LiquidProgressBarProps) {
  const pct = Math.max(0, Math.min(100, Math.round((value / Math.max(1, max)) * 100)));
  const heightCls = size === "sm" ? "h-2.5" : size === "lg" ? "h-5" : "h-3.5";

  const fillBg =
    tone === "spectrum"
      ? "var(--prism-spectrum-fill)"
      : tone === "success"
        ? "linear-gradient(90deg, var(--prism-success), var(--prism-success))"
        : tone === "warning"
          ? "linear-gradient(90deg, var(--prism-warning), var(--prism-warning))"
          : "linear-gradient(90deg, var(--prism-accent), var(--prism-accent-hover))";

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {label || caption ? (
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="font-medium text-[var(--prism-fg)]">{label}</span>
          <span className="prism-mono text-[var(--prism-muted)]">
            {caption ?? `${pct}%`}
          </span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label ?? "Liquid progress"}
        className={cn(
          "prism-inset relative w-full overflow-hidden rounded-full p-[2px]",
          heightCls,
        )}
      >
        <div
          className="relative h-full rounded-full transition-[width] duration-500 ease-[var(--prism-ease-spring)]"
          style={{
            width: `${pct}%`,
            background: fillBg,
            boxShadow:
              "0 0 14px var(--prism-accent-glow), inset 0 1px 1px rgba(255,255,255,0.45), inset 0 -1px 2px rgba(0,0,0,0.22)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1 top-[1px] h-[42%] rounded-full bg-gradient-to-b from-white/50 to-transparent"
          />
          {pct > 4 ? (
            <span
              aria-hidden="true"
              style={{ background: "var(--prism-specular)" }}
              className="pointer-events-none absolute right-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full opacity-85"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
