"use client";
/**
 * @registry
 * name="number-stepper"
 * type="ui"
 * title="NumberStepper"
 * description="Precision tactile numeric stepper with tabular-nums readout, long-press repeat, keyboard spinbutton semantics, and boundary clamping."
 */
import * as React from "react";
import { MinusIcon, PlusIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface NumberStepperProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
}

function clampAndRound(raw: number, min: number, max: number, step: number): number {
  const clamped = Math.min(max, Math.max(min, raw));
  const decimals = (step.toString().split(".")[1] ?? "").length;
  return decimals > 0 ? Number(clamped.toFixed(decimals)) : Math.round(clamped);
}

export function NumberStepper({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label = "Number value",
  unit,
  size = "md",
  disabled = false,
  className,
}: NumberStepperProps) {
  const { playSound } = usePrism();
  const [internalValue, setInternalValue] = React.useState<number>(() =>
    clampAndRound(defaultValue, min, max, step),
  );
  const currentValue = clampAndRound(controlledValue ?? internalValue, min, max, step);
  const currentRef = React.useRef(currentValue);
  currentRef.current = currentValue;

  const holdTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const repeatIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const stopHold = React.useCallback(() => {
    if (holdTimeoutRef.current !== null) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (repeatIntervalRef.current !== null) {
      clearInterval(repeatIntervalRef.current);
      repeatIntervalRef.current = null;
    }
  }, []);

  React.useEffect(() => stopHold, [stopHold]);

  const applyDelta = React.useCallback(
    (delta: number) => {
      if (disabled) return;
      const next = clampAndRound(currentRef.current + delta, min, max, step);
      if (next === currentRef.current) {
        playSound("error");
        stopHold();
        return;
      }
      currentRef.current = next;
      if (controlledValue === undefined) {
        setInternalValue(next);
      }
      onValueChange?.(next);
      playSound("tick");
    },
    [controlledValue, disabled, max, min, onValueChange, playSound, step, stopHold],
  );

  const setExact = React.useCallback(
    (target: number) => {
      if (disabled) return;
      const next = clampAndRound(target, min, max, step);
      if (next === currentRef.current) return;
      currentRef.current = next;
      if (controlledValue === undefined) {
        setInternalValue(next);
      }
      onValueChange?.(next);
      playSound("tick");
    },
    [controlledValue, disabled, max, min, onValueChange, playSound, step],
  );

  const startHold = (delta: number) => {
    if (disabled) return;
    stopHold();
    applyDelta(delta);
    holdTimeoutRef.current = setTimeout(() => {
      repeatIntervalRef.current = setInterval(() => {
        applyDelta(delta);
      }, 85);
    }, 380);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    switch (event.key) {
      case "ArrowUp":
      case "ArrowRight":
        event.preventDefault();
        applyDelta(step);
        break;
      case "ArrowDown":
      case "ArrowLeft":
        event.preventDefault();
        applyDelta(-step);
        break;
      case "PageUp":
        event.preventDefault();
        applyDelta(step * 5);
        break;
      case "PageDown":
        event.preventDefault();
        applyDelta(-step * 5);
        break;
      case "Home":
        event.preventDefault();
        setExact(min);
        break;
      case "End":
        event.preventDefault();
        setExact(max);
        break;
    }
  };

  const atMin = currentValue <= min;
  const atMax = currentValue >= max;
  const isSm = size === "sm";

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "prism-well inline-flex items-center gap-1 rounded-[var(--prism-radius-sm)] p-1",
        isSm ? "h-8" : "h-10",
        disabled && "opacity-50",
        className,
      )}
    >
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        disabled={disabled || atMin}
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          startHold(-step);
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onClick={(e) => {
          // Support keyboard activation (Enter/Space emits detail === 0)
          if (e.detail === 0) applyDelta(-step);
        }}
        className={cn(
          "prism-surface prism-press-chip prism-touch-target prism-focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--prism-radius-xs)] text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)] transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] disabled:cursor-not-allowed disabled:opacity-40",
          isSm ? "h-6 w-6" : "h-8 w-8",
        )}
      >
        <MinusIcon size={isSm ? 12 : 14} aria-hidden="true" />
      </button>

      <div
        role="spinbutton"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuenow={currentValue}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={unit ? `${currentValue} ${unit}` : String(currentValue)}
        onKeyDown={handleKeyDown}
        className={cn(
          "prism-mono prism-focus-ring inline-flex min-w-[3.5rem] select-none items-center justify-center gap-0.5 rounded-[var(--prism-radius-xs)] px-2 text-center font-semibold tabular-nums leading-snug text-[var(--prism-fg)]",
          isSm ? "text-xs" : "text-sm",
        )}
      >
        <span>{currentValue}</span>
        {unit ? (
          <span className="text-[11px] font-medium text-[var(--prism-muted)]">{unit}</span>
        ) : null}
      </div>

      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={disabled || atMax}
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          startHold(step);
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onClick={(e) => {
          if (e.detail === 0) applyDelta(step);
        }}
        className={cn(
          "prism-surface prism-press-chip prism-touch-target prism-focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--prism-radius-xs)] text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)] transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] disabled:cursor-not-allowed disabled:opacity-40",
          isSm ? "h-6 w-6" : "h-8 w-8",
        )}
      >
        <PlusIcon size={isSm ? 12 : 14} aria-hidden="true" />
      </button>
    </div>
  );
}
