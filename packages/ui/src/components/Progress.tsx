"use client";
/**
 * @registry
 * name="progress"
 * type="ui"
 * title="Progress"
 * description="Accessible progress bar built on @base-ui/react/progress."
 * dependencies="@base-ui/react"
 */
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { cn } from "../lib/cn";

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  className,
}: ProgressProps) {
  const clamped = Math.max(0, Math.min(max, value));
  const pct = Math.round((clamped / Math.max(1, max)) * 100);

  return (
    <BaseProgress.Root
      value={clamped}
      max={max}
      className={cn("flex w-full flex-col gap-1.5", className)}
    >
      {label || showValue ? (
        <div className="flex items-center justify-between text-xs font-medium">
          <BaseProgress.Label className="text-[var(--prism-fg-secondary)]">
            {label}
          </BaseProgress.Label>
          {showValue ? (
            <span className="prism-mono text-[var(--prism-fg)]">{pct}%</span>
          ) : null}
        </div>
      ) : null}
      <BaseProgress.Track className="prism-inset h-2 w-full overflow-hidden rounded-full">
        <BaseProgress.Indicator
          className="h-full rounded-full bg-[var(--prism-accent)] transition-[transform,opacity,background-color,border-color,box-shadow] duration-300 ease-[var(--prism-ease-spring)]"
          style={{ width: `${pct}%` }}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
