"use client";
/**
 * @registry
 * name="segmented-control"
 * type="ui"
 * title="OpticalSegmentedControl"
 * description="Tactile segmented radio group with a GPU-accelerated sliding optical pill, roving tabindex, and concentric radius geometry."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SegmentedControlOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  badge?: string | number;
}

export interface OpticalSegmentedControlProps<T extends string = string> {
  options: readonly SegmentedControlOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  ariaLabel?: string;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-7 px-2.5 text-xs gap-1.5",
  md: "h-8 px-3 text-xs gap-1.5",
  lg: "h-10 px-4 text-sm gap-2",
} as const;

export function OpticalSegmentedControl<T extends string = string>({
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  size = "md",
  fullWidth = false,
  ariaLabel = "Options",
  className,
}: OpticalSegmentedControlProps<T>) {
  const { reducedMotion, playSound, theme } = usePrism();
  const [internalValue, setInternalValue] = React.useState<T>(
    () => defaultValue ?? options[0]?.value ?? ("" as T),
  );
  const currentValue = controlledValue ?? internalValue;

  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const hasMountedRef = React.useRef(false);
  const [pillMetrics, setPillMetrics] = React.useState<{
    x: number;
    width: number;
    ready: boolean;
  }>({ x: 0, width: 0, ready: false });
  const [enableTransition, setEnableTransition] = React.useState(false);

  const activeIndex = React.useMemo(() => {
    const idx = options.findIndex((o) => o.value === currentValue);
    return idx >= 0 ? idx : 0;
  }, [options, currentValue]);

  const measurePill = React.useCallback(() => {
    const track = trackRef.current;
    const activeEl = itemRefs.current[activeIndex];
    if (!track || !activeEl) return;

    const x = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    setPillMetrics((prev) =>
      prev.x === x && prev.width === width && prev.ready
        ? prev
        : { x, width, ready: width > 0 },
    );
  }, [activeIndex]);

  React.useLayoutEffect(() => {
    measurePill();
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      const raf =
        typeof window !== "undefined" && typeof window.requestAnimationFrame === "function"
          ? window.requestAnimationFrame(() => setEnableTransition(true))
          : null;
      return () => {
        if (raf !== null && typeof window !== "undefined") {
          window.cancelAnimationFrame(raf);
        }
      };
    }
  }, [measurePill, options.length, size, fullWidth]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measurePill());
    observer.observe(track);
    return () => observer.disconnect();
  }, [measurePill]);

  const commitValue = React.useCallback(
    (next: T) => {
      if (next === currentValue) return;
      if (controlledValue === undefined) {
        setInternalValue(next);
      }
      onValueChange?.(next);
      playSound(theme === "ceramic" ? "ceramic" : "tick");
    },
    [controlledValue, currentValue, onValueChange, playSound, theme],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const enabledIndices = options
      .map((opt, idx) => (opt.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(index);
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      nextIndex = enabledIndices[(pos + 1) % enabledIndices.length] ?? null;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      nextIndex =
        enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length] ?? null;
    } else if (event.key === "Home") {
      event.preventDefault();
      nextIndex = enabledIndices[0] ?? null;
    } else if (event.key === "End") {
      event.preventDefault();
      nextIndex = enabledIndices[enabledIndices.length - 1] ?? null;
    }

    if (nextIndex !== null) {
      const targetOption = options[nextIndex];
      if (targetOption) {
        commitValue(targetOption.value);
        itemRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <div
      ref={trackRef}
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "prism-well relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-[var(--prism-radius-md)] p-1",
        fullWidth && "flex w-full",
        className,
      )}
    >
      {pillMetrics.ready ? (
        <span
          aria-hidden="true"
          data-prism-pill=""
          className={cn(
            "prism-segmented-pill pointer-events-none absolute top-1 bottom-1 left-0 rounded-[var(--prism-radius-inner-sm)] border border-[var(--prism-border)] bg-[var(--prism-surface-elevated)] shadow-[var(--prism-shadow-sm)]",
            enableTransition &&
              !reducedMotion &&
              "transition-transform duration-[var(--prism-duration-travel)] ease-[var(--prism-ease-glide)] motion-reduce:transition-none",
          )}
          style={{
            width: `${pillMetrics.width}px`,
            transform: `translate3d(${pillMetrics.x}px, 0, 0)`,
          }}
        />
      ) : null}

      {options.map((option, idx) => {
        const isActive = option.value === currentValue || (idx === 0 && !options.some((o) => o.value === currentValue));
        return (
          <button
            key={option.value}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            disabled={option.disabled}
            tabIndex={isActive ? 0 : -1}
            onClick={() => {
              if (!option.disabled) commitValue(option.value);
            }}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "prism-press-none prism-focus-ring relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[var(--prism-radius-inner-sm)] font-medium leading-snug transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)]",
              SIZE_CLASSES[size],
              fullWidth && "flex-1 min-w-0",
              isActive
                ? "text-[var(--prism-fg)]"
                : "text-[var(--prism-muted)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]",
              option.disabled && "cursor-not-allowed opacity-45",
            )}
          >
            {option.icon ? (
              <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                {option.icon}
              </span>
            ) : null}
            <span className="truncate">{option.label}</span>
            {option.badge !== undefined ? (
              <span className="prism-mono ml-0.5 rounded-[var(--prism-radius-badge)] bg-[var(--prism-accent-soft)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-snug text-[var(--prism-accent)]">
                {option.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
