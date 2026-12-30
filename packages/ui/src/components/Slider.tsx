"use client";
/**
 * @registry
 * name="slider"
 * type="ui"
 * title="Slider"
 * description="Precision optical range slider built on @base-ui/react/slider with glowing indicator and tactile thumb."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cn } from "../lib/cn";

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  label?: string;
  valueSuffix?: string;
  onValueChange?: (value: number) => void;
  className?: string;
}

export function Slider({
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  label,
  valueSuffix = "",
  onValueChange,
  className,
}: SliderProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {label ? (
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-[var(--prism-fg-secondary)]">{label}</span>
          <span className="prism-mono tabular-nums text-[var(--prism-fg)]">
            {current}
            {valueSuffix}
          </span>
        </div>
      ) : null}
      <BaseSlider.Root
        value={value}
        defaultValue={defaultValue}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={(next) => {
          const num = Array.isArray(next) ? next[0] : next;
          if (value === undefined) setInternal(num);
          onValueChange?.(num);
        }}
        className="relative flex w-full touch-none select-none items-center py-1.5"
      >
        <BaseSlider.Control className="flex w-full items-center cursor-pointer">
          <BaseSlider.Track className="prism-inset relative h-2 w-full rounded-full overflow-hidden">
            <BaseSlider.Indicator className="h-full rounded-full bg-[var(--prism-accent)] shadow-[0_0_12px_var(--prism-accent-glow)]" />
          </BaseSlider.Track>
          <BaseSlider.Thumb className="prism-focus-ring prism-touch-target block h-5 w-5 rounded-full border-2 border-[var(--prism-accent)] bg-[var(--prism-surface-solid)] shadow-[0_2px_8px_rgba(0,0,0,0.32)] transition-transform duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.08] active:scale-[0.90]" />
        </BaseSlider.Control>
      </BaseSlider.Root>
    </div>
  );
}
