"use client";
/**
 * @registry
 * name="status-dot"
 * type="ui"
 * title="StatusDot"
 * description="Semantic presence indicator with reduced-motion-safe optical pulse halo and accessible status labeling."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export type StatusDotTone = "online" | "busy" | "away" | "offline" | "syncing";

export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: StatusDotTone;
  label?: string;
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
}

const SIZE_CLASSES = {
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5",
  lg: "h-3 w-3",
} as const;

const STATUS_COLOR: Record<StatusDotTone, string> = {
  online: "var(--prism-success)",
  busy: "var(--prism-danger)",
  away: "var(--prism-warning)",
  offline: "var(--prism-muted)",
  syncing: "var(--prism-info)",
};

export function StatusDot({
  status,
  label,
  size = "md",
  pulse,
  className,
  ...props
}: StatusDotProps) {
  const shouldPulse = pulse ?? (status === "online" || status === "syncing");
  const color = STATUS_COLOR[status];

  return (
    <span
      role={label ? undefined : "status"}
      aria-label={label ? undefined : status}
      className={cn(
        "inline-flex items-center gap-2 text-xs font-medium leading-snug text-[var(--prism-fg-secondary)]",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn("relative inline-flex shrink-0 items-center justify-center", SIZE_CLASSES[size])}
      >
        {shouldPulse ? (
          <span
            className="prism-status-pulse absolute inset-0 rounded-full opacity-35 motion-reduce:hidden"
            style={{ backgroundColor: color }}
          />
        ) : null}
        <span
          className={cn(
            "relative inline-block rounded-full ring-2 ring-[var(--prism-surface-solid)]",
            SIZE_CLASSES[size],
            status === "offline" && "opacity-75",
          )}
          style={{
            backgroundColor: status === "offline" ? "transparent" : color,
            border: status === "offline" ? `2px solid ${color}` : undefined,
          }}
        />
      </span>
      {label ? <span>{label}</span> : <span className="sr-only">{status}</span>}
    </span>
  );
}
