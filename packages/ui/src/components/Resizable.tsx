"use client";
/**
 * @registry
 * name="resizable"
 * type="ui"
 * title="Resizable"
 * description="Smooth pointer-draggable optical split-pane workspace (ResizableSplit) supporting horizontal or vertical orientation and keyboard resizing."
 */
import * as React from "react";
import { GripIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";

export interface ResizableProps {
  direction?: "horizontal" | "vertical";
  defaultRatio?: number;
  minRatio?: number;
  maxRatio?: number;
  first: React.ReactNode;
  second: React.ReactNode;
  className?: string;
}

export function Resizable({
  direction = "horizontal",
  defaultRatio = 48,
  minRatio = 22,
  maxRatio = 78,
  first,
  second,
  className,
}: ResizableProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [ratio, setRatio] = React.useState(defaultRatio);
  const [dragging, setDragging] = React.useState(false);

  React.useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const raw =
        direction === "horizontal"
          ? ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100
          : ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      setRatio(Math.max(minRatio, Math.min(maxRatio, raw)));
    };
    const onUp = () => setDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging, direction, minRatio, maxRatio]);

  const isHorizontal = direction === "horizontal";

  return (
    <div
      ref={containerRef}
      className={cn(
        "prism-surface flex overflow-hidden rounded-[var(--prism-radius-lg)]",
        isHorizontal ? "flex-row" : "flex-col",
        dragging && "select-none",
        className,
      )}
    >
      <div
        style={{ flexBasis: `${ratio}%` }}
        className="min-h-0 min-w-0 shrink-0 grow-0 overflow-auto p-4"
      >
        {first}
      </div>

      <div
        role="separator"
        tabIndex={0}
        aria-orientation={direction}
        aria-valuenow={Math.round(ratio)}
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        onPointerDown={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onKeyDown={(e) => {
          if (
            (isHorizontal && e.key === "ArrowLeft") ||
            (!isHorizontal && e.key === "ArrowUp")
          ) {
            setRatio((r) => Math.max(minRatio, r - 4));
          } else if (
            (isHorizontal && e.key === "ArrowRight") ||
            (!isHorizontal && e.key === "ArrowDown")
          ) {
            setRatio((r) => Math.min(maxRatio, r + 4));
          }
        }}
        className={cn(
          "prism-focus-ring flex shrink-0 items-center justify-center bg-[var(--prism-border)] transition-colors hover:bg-[var(--prism-accent)]",
          isHorizontal ? "w-2 cursor-col-resize" : "h-2 cursor-row-resize",
          dragging && "bg-[var(--prism-accent)]",
        )}
      >
        <GripIcon
          size={12}
          className={cn(
            "text-[var(--prism-muted)]",
            !isHorizontal && "rotate-90",
            dragging && "text-white",
          )}
        />
      </div>

      <div className="min-h-0 min-w-0 flex-1 overflow-auto p-4">{second}</div>
    </div>
  );
}
