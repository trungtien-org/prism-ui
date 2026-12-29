"use client";
/**
 * @registry
 * name="tactile-dial-control"
 * type="block"
 * title="TactileDialControl"
 * description="Machined rotary dial control for temperature, dimmer, or audio gain with keyboard arrows and precision SVG arc."
 */
import { MinusIcon, PlusIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface TactileDialControlProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
  className?: string;
}

export function TactileDialControl({
  label,
  value,
  min = 16,
  max = 30,
  step = 1,
  unit = "°C",
  onChange,
  className,
}: TactileDialControlProps) {
  const { playSound } = usePrism();
  const clamped = Math.max(min, Math.min(max, value));
  const ratio = (clamped - min) / Math.max(1, max - min);
  const circumference = 2 * Math.PI * 52;
  const arcLength = circumference * 0.75;
  const dashOffset = arcLength * (1 - ratio);
  const pointerAngle = -135 + ratio * 270;

  const update = (next: number) => {
    const safe = Math.max(min, Math.min(max, Number(next.toFixed(2))));
    if (safe !== clamped) {
      playSound("tick");
      onChange(safe);
    }
  };

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col items-center gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--prism-muted)]">
        {label}
      </span>

      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={clamped}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowRight") {
            e.preventDefault();
            update(clamped + step);
          } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
            e.preventDefault();
            update(clamped - step);
          }
        }}
        className="prism-focus-ring relative flex h-36 w-36 items-center justify-center rounded-full"
      >
        <svg viewBox="0 0 128 128" className="h-full w-full -rotate-[225deg]">
          <circle
            cx="64"
            cy="64"
            r="52"
            fill="none"
            stroke="var(--prism-border-strong)"
            strokeWidth="8"
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
            opacity="0.45"
          />
          <circle
            cx="64"
            cy="64"
            r="52"
            fill="none"
            stroke="var(--prism-accent)"
            strokeWidth="8"
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 200ms ease" }}
          />
        </svg>

        {/* Tactile inner ceramic/anodized knob */}
        <div
          className="prism-surface-elevated absolute flex h-24 w-24 flex-col items-center justify-center rounded-full"
          style={{
            boxShadow:
              "var(--prism-shadow-md), inset 0 1px 0 var(--prism-specular)",
          }}
        >
          <span
            aria-hidden="true"
            style={{ transform: `rotate(${pointerAngle}deg)` }}
            className="pointer-events-none absolute inset-1.5 flex justify-center transition-transform duration-150"
          >
            <span className="h-2.5 w-1 rounded-full bg-[var(--prism-accent)]" />
          </span>
          <span className="prism-display prism-mono text-2xl font-semibold text-[var(--prism-fg)]">
            {clamped}
            <span className="text-sm font-medium text-[var(--prism-muted)]">
              {unit}
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => update(clamped - step)}
          className="prism-surface prism-interactive prism-focus-ring flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--prism-fg)]"
        >
          <MinusIcon size={15} />
        </button>
        <span className="prism-mono text-xs text-[var(--prism-muted)]">
          {min}–{max}
          {unit}
        </span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => update(clamped + step)}
          className="prism-surface prism-interactive prism-focus-ring flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--prism-fg)]"
        >
          <PlusIcon size={15} />
        </button>
      </div>
    </div>
  );
}
