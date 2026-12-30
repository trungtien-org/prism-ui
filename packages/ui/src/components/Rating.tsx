"use client";
/**
 * @registry
 * name="rating"
 * type="ui"
 * title="PrismRating"
 * description="Accessible optical star rating control with keyboard radiogroup navigation, pointer-only hover preview, and tabular numeric readout."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface PrismRatingProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  size?: "sm" | "md" | "lg";
  readOnly?: boolean;
  disabled?: boolean;
  showValue?: boolean;
  label?: string;
  className?: string;
}

const STAR_SIZES = {
  sm: 16,
  md: 20,
  lg: 24,
} as const;

export function PrismRating({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  max = 5,
  size = "md",
  readOnly = false,
  disabled = false,
  showValue = false,
  label = "Rating",
  className,
}: PrismRatingProps) {
  const { playSound, theme } = usePrism();
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [hoverValue, setHoverValue] = React.useState<number | null>(null);
  const buttonRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const currentValue = Math.min(max, Math.max(0, controlledValue ?? internalValue));
  const displayValue = hoverValue ?? currentValue;
  const starSize = STAR_SIZES[size];
  const stars = React.useMemo(
    () => Array.from({ length: max }, (_, idx) => idx + 1),
    [max],
  );

  const commit = (next: number) => {
    if (readOnly || disabled) return;
    const clamped = Math.min(max, Math.max(1, next));
    if (controlledValue === undefined) {
      setInternalValue(clamped);
    }
    onValueChange?.(clamped);
    playSound(theme === "ceramic" ? "ceramic" : "glass");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, star: number) => {
    if (readOnly || disabled) return;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      next = Math.min(max, (currentValue || star) + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      next = Math.max(1, (currentValue || star) - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      next = 1;
    } else if (event.key === "End") {
      event.preventDefault();
      next = max;
    }
    if (next !== null) {
      commit(next);
      buttonRefs.current[next - 1]?.focus();
    }
  };

  const renderStar = (filled: boolean, half = false) => (
    <svg
      aria-hidden="true"
      width={starSize}
      height={starSize}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : half ? "currentColor" : "none"}
      fillOpacity={half ? 0.55 : 1}
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)]",
        filled || half
          ? "text-[var(--prism-accent)]"
          : "text-[var(--prism-border-strong)]",
      )}
    >
      <polygon points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.7 12 3" />
    </svg>
  );

  if (readOnly) {
    return (
      <div className={cn("inline-flex items-center gap-2", className)}>
        <span
          role="img"
          aria-label={`${currentValue} out of ${max} stars`}
          className="inline-flex items-center gap-1"
        >
          {stars.map((star) => {
            const filled = currentValue >= star;
            const half = !filled && currentValue >= star - 0.5;
            return (
              <span key={star} className="inline-flex items-center justify-center">
                {renderStar(filled, half)}
              </span>
            );
          })}
        </span>
        {showValue ? (
          <span className="prism-mono text-xs font-semibold tabular-nums leading-snug text-[var(--prism-fg-secondary)]">
            {currentValue} / {max}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2",
        disabled && "opacity-50",
        className,
      )}
    >
      <div
        role="radiogroup"
        aria-label={label}
        onPointerLeave={() => setHoverValue(null)}
        className="inline-flex items-center gap-1"
      >
        {stars.map((star, idx) => {
          const isChecked = Math.round(currentValue) === star;
          const isTabTarget =
            currentValue >= 1 ? Math.round(currentValue) === star : star === 1;
          const isFilled = displayValue >= star;

          return (
            <button
              key={star}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isChecked}
              aria-label={`${star} of ${max} stars`}
              disabled={disabled}
              tabIndex={disabled ? -1 : isTabTarget ? 0 : -1}
              onClick={() => commit(star)}
              onKeyDown={(e) => handleKeyDown(e, star)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse" && !disabled) {
                  setHoverValue(star);
                }
              }}
              className="prism-press-chip prism-touch-target prism-focus-ring inline-flex cursor-pointer items-center justify-center rounded-[var(--prism-radius-xs)] p-0.5 disabled:cursor-not-allowed"
            >
              {renderStar(isFilled)}
            </button>
          );
        })}
      </div>

      {showValue ? (
        <span className="prism-mono min-w-[2.75rem] text-xs font-semibold tabular-nums leading-snug text-[var(--prism-fg-secondary)]">
          {currentValue} / {max}
        </span>
      ) : null}
    </div>
  );
}
