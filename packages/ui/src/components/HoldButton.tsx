"use client";
/**
 * @registry
 * name="hold-button"
 * type="ui"
 * title="HoldButton"
 * description="Tactile press-and-hold optical confirmation button filling smoothly with luminous refractive energy before firing."
 */
import * as React from "react";
import { CheckIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface HoldButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Hold duration in milliseconds */
  durationMs?: number;
  /** Label shown while holding */
  holdingLabel?: string;
  /** Label shown briefly upon completion */
  confirmedLabel?: string;
  /** Tone of the luminous liquid fill */
  tone?: "accent" | "danger" | "success";
  onConfirm?: () => void;
}

export function HoldButton({
  durationMs = 1200,
  holdingLabel = "Hold to confirm...",
  confirmedLabel = "Confirmed",
  tone = "accent",
  onConfirm,
  children = "Hold to Execute",
  className,
  disabled,
  ...props
}: HoldButtonProps) {
  const { playSound } = usePrism();
  const [progress, setProgress] = React.useState(0);
  const [holding, setHolding] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);

  const rafRef = React.useRef<number | null>(null);
  const startRef = React.useRef<number>(0);
  const resetRef = React.useRef<number | null>(null);

  const cancelHold = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
  }, []);

  React.useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (resetRef.current !== null) window.clearTimeout(resetRef.current);
    };
  }, []);

  const startHold = () => {
    if (disabled || confirmed) return;
    if (resetRef.current !== null) window.clearTimeout(resetRef.current);
    setHolding(true);
    playSound("soft");
    startRef.current = performance.now();

    const step = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(100, (elapsed / Math.max(200, durationMs)) * 100);
      setProgress(pct);
      if (pct >= 100) {
        rafRef.current = null;
        setHolding(false);
        setConfirmed(true);
        playSound("confirm");
        onConfirm?.();
        resetRef.current = window.setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
        }, 1400);
      } else {
        rafRef.current = requestAnimationFrame(step);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const fillColor =
    tone === "danger"
      ? "linear-gradient(90deg, rgba(220,38,38,0.34), rgba(239,68,68,0.68))"
      : tone === "success"
        ? "linear-gradient(90deg, rgba(15,118,110,0.34), rgba(45,212,191,0.65))"
        : "linear-gradient(90deg, var(--prism-accent-soft), var(--prism-accent-glow))";

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") {
          cancelHold();
        }
      }}
      aria-label={typeof children === "string" ? children : "Hold to confirm"}
      className={cn(
        "prism-surface prism-interactive prism-focus-ring relative inline-flex h-10 min-w-44 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[var(--prism-radius-sm)] px-4 text-sm font-medium text-[var(--prism-fg)] select-none disabled:pointer-events-none disabled:opacity-45",
        tone === "danger" && "border-[var(--prism-danger)]/40 text-[var(--prism-danger)]",
        confirmed && "border-[var(--prism-success)] text-[var(--prism-success)]",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 transition-[width] duration-75"
        style={{
          width: `${confirmed ? 100 : progress}%`,
          background: fillColor,
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {confirmed ? (
          <>
            <CheckIcon size={15} />
            <span>{confirmedLabel}</span>
          </>
        ) : holding ? (
          <span>
            {holdingLabel} {Math.round(progress)}%
          </span>
        ) : (
          children
        )}
      </span>
    </button>
  );
}
