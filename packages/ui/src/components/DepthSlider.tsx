"use client";
/**
 * @registry
 * name="depth-slider"
 * type="ui"
 * title="DepthSlider"
 * description="Calibrated studio parameter slider for light azimuth, intensity, elevation, or blur depth with tabular readout, scale ticks, and keyboard precision."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface DepthSliderProps {
  label: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  ticks?: number;
  disabled?: boolean;
  onValueChange?: (value: number) => void;
  formatValue?: (value: number) => string;
  className?: string;
}

export function DepthSlider({
  label,
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
  ticks = 5,
  disabled,
  onValueChange,
  formatValue,
  className,
}: DepthSliderProps) {
  const { playSound } = usePrism();
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;

  const update = (next: number) => {
    if (disabled) return;
    const clamped = Math.max(min, Math.min(max, next));
    if (value === undefined) setInternal(clamped);
    onValueChange?.(clamped);
  };

  const display = formatValue ? formatValue(current) : `${current}${unit}`;
  const tickCount = Math.max(2, Math.min(9, ticks));

  return (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-[var(--prism-fg-secondary)]">{label}</span>
        <button
          type="button"
          disabled={disabled}
          onDoubleClick={() => {
            playSound("soft");
            update(defaultValue);
          }}
          title="Double-click to reset"
          className="prism-mono prism-focus-ring cursor-pointer rounded px-1 py-0.5 text-xs font-semibold tabular-nums text-[var(--prism-fg)]"
        >
          {display}
        </button>
      </div>

      <BaseSlider.Root
        value={value}
        defaultValue={defaultValue}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={(next) => {
          const num = Array.isArray(next) ? next[0] : next;
          update(num);
        }}
        className="relative flex w-full touch-none select-none items-center py-1.5"
      >
        <BaseSlider.Control className="flex w-full cursor-pointer items-center">
          <BaseSlider.Track className="prism-inset relative h-1.5 w-full overflow-hidden rounded-full">
            <BaseSlider.Indicator className="h-full rounded-full bg-[var(--prism-accent)]" />
          </BaseSlider.Track>
          <BaseSlider.Thumb
            aria-label={label}
            className="prism-focus-ring prism-touch-target block h-4.5 w-4.5 rounded-full border-2 border-[var(--prism-accent)] bg-[var(--prism-surface-solid)] shadow-[0_1px_4px_rgba(0,0,0,0.28)] transition-transform duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] active:scale-[0.9]"
          />
        </BaseSlider.Control>
      </BaseSlider.Root>

      <div
        aria-hidden="true"
        className="flex items-center justify-between px-0.5 opacity-45"
      >
        {Array.from({ length: tickCount }).map((_, idx) => (
          <span
            key={idx}
            className={cn(
              "w-px bg-[var(--prism-muted)]",
              idx === 0 || idx === tickCount - 1 ? "h-1.5" : "h-1",
            )}
          />
        ))}
      </div>
    </div>
  );
}
