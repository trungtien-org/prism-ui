"use client";
/**
 * @registry
 * name="hover-card"
 * type="ui"
 * title="HoverCard"
 * description="Floating specular optical preview card revealed smoothly on pointer hover or keyboard focus."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface HoverCardProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "start" | "center" | "end";
  openDelayMs?: number;
  closeDelayMs?: number;
  className?: string;
}

export function HoverCard({
  trigger,
  children,
  align = "center",
  openDelayMs = 140,
  closeDelayMs = 180,
  className,
}: HoverCardProps) {
  const [open, setOpen] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  const schedule = (next: boolean, delay: number) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setOpen(next), delay);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const alignClass =
    align === "start"
      ? "left-0"
      : align === "end"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => schedule(true, openDelayMs)}
      onMouseLeave={() => schedule(false, closeDelayMs)}
      onFocus={() => schedule(true, 40)}
      onBlur={() => schedule(false, closeDelayMs)}
    >
      <span className="inline-flex cursor-pointer">{trigger}</span>
      {open ? (
        <div
          role="dialog"
          className={cn(
            "prism-surface-elevated prism-specular-card absolute top-full z-40 mt-2.5 w-72 rounded-[var(--prism-radius-lg)] p-4 text-left text-sm shadow-[var(--prism-shadow-lg)]",
            alignClass,
            className,
          )}
        >
          {children}
        </div>
      ) : null}
    </span>
  );
}
