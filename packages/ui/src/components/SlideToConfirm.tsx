"use client";
/**
 * @registry
 * name="slide-to-confirm"
 * type="ui"
 * title="SlideToConfirm"
 * description="High-stakes tactile confirmation slider with 1:1 pointer capture drag, velocity-aware commit threshold, keyboard fallback, and live announcement."
 */
import * as React from "react";
import { CheckIcon, ChevronRightIcon, RefreshIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SlideToConfirmProps {
  label?: string;
  confirmedLabel?: string;
  tone?: "accent" | "danger" | "success";
  threshold?: number;
  disabled?: boolean;
  confirmed?: boolean;
  onConfirm?: () => void;
  onReset?: () => void;
  className?: string;
}

const TONE_MAP = {
  accent: {
    fill: "var(--prism-accent-soft)",
    solid: "var(--prism-accent)",
    fg: "var(--prism-accent-fg)",
  },
  danger: {
    fill: "var(--prism-danger-soft)",
    solid: "var(--prism-danger)",
    fg: "var(--prism-accent-fg)",
  },
  success: {
    fill: "var(--prism-success-soft)",
    solid: "var(--prism-success)",
    fg: "var(--prism-accent-fg)",
  },
} as const;

const HANDLE_SIZE = 40;
const TRACK_PAD = 4;

export function SlideToConfirm({
  label = "Slide to confirm",
  confirmedLabel = "Confirmed",
  tone = "accent",
  threshold = 0.82,
  disabled = false,
  confirmed: controlledConfirmed,
  onConfirm,
  onReset,
  className,
}: SlideToConfirmProps) {
  const { reducedMotion, playSound } = usePrism();
  const [internalConfirmed, setInternalConfirmed] = React.useState(false);
  const isConfirmed = controlledConfirmed ?? internalConfirmed;

  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const maxTravelRef = React.useRef(220);
  const dragStartXRef = React.useRef(0);
  const lastSampleRef = React.useRef<{ x: number; t: number }>({ x: 0, t: 0 });
  const velocityRef = React.useRef(0);

  const [dragging, setDragging] = React.useState(false);
  const [offsetPx, setOffsetPx] = React.useState(0);
  const [maxTravel, setMaxTravel] = React.useState(220);

  const measureTrack = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const travel = Math.max(0, track.clientWidth - HANDLE_SIZE - TRACK_PAD * 2);
    maxTravelRef.current = travel;
    setMaxTravel(travel);
  }, []);

  React.useLayoutEffect(() => {
    measureTrack();
  }, [measureTrack]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measureTrack());
    observer.observe(track);
    return () => observer.disconnect();
  }, [measureTrack]);

  const visualOffset = isConfirmed ? maxTravel : offsetPx;
  const ratio = maxTravel > 0 ? Math.min(1, Math.max(0, visualOffset / maxTravel)) : 0;
  const pct = Math.round(ratio * 100);
  const toneColors = TONE_MAP[tone];

  const completeConfirm = () => {
    setDragging(false);
    setOffsetPx(maxTravelRef.current);
    if (controlledConfirmed === undefined) {
      setInternalConfirmed(true);
    }
    playSound("confirm");
    onConfirm?.();
  };

  const handleReset = () => {
    setDragging(false);
    setOffsetPx(0);
    if (controlledConfirmed === undefined) {
      setInternalConfirmed(false);
    }
    playSound("soft");
    onReset?.();
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || isConfirmed) return;
    measureTrack();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragStartXRef.current = event.clientX - offsetPx;
    lastSampleRef.current = { x: event.clientX, t: performance.now() };
    velocityRef.current = 0;
    setDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging || disabled || isConfirmed) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastSampleRef.current.t);
    velocityRef.current = (event.clientX - lastSampleRef.current.x) / dt;
    lastSampleRef.current = { x: event.clientX, t: now };

    const next = Math.min(
      maxTravelRef.current,
      Math.max(0, event.clientX - dragStartXRef.current),
    );
    setOffsetPx(next);
  };

  const handlePointerEnd = () => {
    if (!dragging) return;
    const travel = maxTravelRef.current || 1;
    const progress = offsetPx / travel;
    const fastSwipe = progress >= 0.65 && velocityRef.current > 0.6;
    if (progress >= threshold || fastSwipe) {
      completeConfirm();
    } else {
      setDragging(false);
      setOffsetPx(0);
      playSound("soft");
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || isConfirmed) return;
    if (event.key === "Enter" || event.key === " " || event.key === "End") {
      event.preventDefault();
      completeConfirm();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = Math.min(maxTravelRef.current, offsetPx + maxTravelRef.current * 0.25);
      if (next >= maxTravelRef.current * threshold) {
        completeConfirm();
      } else {
        setOffsetPx(next);
      }
    } else if (event.key === "ArrowLeft" || event.key === "Home") {
      event.preventDefault();
      setOffsetPx(0);
    }
  };

  return (
    <div className={cn("inline-flex w-full max-w-sm items-center gap-2", className)}>
      <div
        ref={trackRef}
        className={cn(
          "prism-inset relative flex h-12 min-w-0 flex-1 select-none items-center overflow-hidden rounded-[var(--prism-radius-btn)] p-1",
          disabled && "opacity-50",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 origin-left",
            !dragging &&
              !reducedMotion &&
              "transition-transform duration-[var(--prism-duration-travel)] ease-[var(--prism-ease-glide)] motion-reduce:transition-none",
          )}
          style={{
            backgroundColor: isConfirmed ? toneColors.solid : toneColors.fill,
            opacity: isConfirmed ? 0.2 : 1,
            transform: `scaleX(${ratio})`,
          }}
        />

        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none relative z-10 w-full truncate px-12 text-center text-xs font-semibold leading-snug transition-opacity duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)]",
            isConfirmed ? "text-[var(--prism-fg)]" : "text-[var(--prism-fg-secondary)]",
          )}
          style={{
            opacity: isConfirmed ? 1 : Math.max(0.25, 1 - ratio * 0.75),
          }}
        >
          {isConfirmed ? confirmedLabel : label}
        </span>

        <button
          type="button"
          role="slider"
          disabled={disabled}
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-valuetext={isConfirmed ? confirmedLabel : label}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onKeyDown={handleKeyDown}
          className={cn(
            "prism-surface-elevated prism-press-handle prism-focus-ring absolute top-1 left-1 z-20 inline-flex h-10 w-10 touch-none items-center justify-center rounded-[var(--prism-radius-btn)] shadow-[var(--prism-shadow-sm)]",
            isConfirmed ? "cursor-default" : dragging ? "cursor-grabbing scale-90" : "cursor-grab",
            !dragging &&
              !reducedMotion &&
              "transition-transform duration-[var(--prism-duration-travel)] ease-[var(--prism-ease-glide)] motion-reduce:transition-none",
          )}
          style={{
            transform: `translate3d(${visualOffset}px, 0, 0)${dragging ? " scale(0.9)" : ""}`,
            backgroundColor: isConfirmed ? toneColors.solid : undefined,
            color: isConfirmed ? toneColors.fg : "var(--prism-fg)",
            borderColor: isConfirmed ? toneColors.solid : undefined,
          }}
        >
          {isConfirmed ? (
            <CheckIcon size={16} aria-hidden="true" />
          ) : (
            <ChevronRightIcon size={16} aria-hidden="true" />
          )}
        </button>
      </div>

      {isConfirmed && onReset ? (
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset confirmation"
          className="prism-surface prism-press-chip prism-touch-target prism-focus-ring inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[var(--prism-radius-btn)] text-[var(--prism-muted)] transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]"
        >
          <RefreshIcon size={14} aria-hidden="true" />
        </button>
      ) : null}

      <span className="sr-only" aria-live="polite">
        {isConfirmed ? confirmedLabel : ""}
      </span>
    </div>
  );
}
