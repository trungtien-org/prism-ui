"use client";
/**
 * @registry
 * name="avatar"
 * type="ui"
 * title="Avatar"
 * description="Optical framed user avatar with glass ring, status dot, and graceful monogram fallback."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface AvatarProps {
  src?: string;
  alt: string;
  fallback?: string;
  size?: "sm" | "md" | "lg";
  status?: "online" | "busy" | "away" | "offline";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-13 w-13 text-base",
};

const SIZE_PX = {
  sm: 32,
  md: 40,
  lg: 52,
} as const;

const STATUS_MAP = {
  online: "bg-[var(--prism-success)]",
  busy: "bg-[var(--prism-danger)]",
  away: "bg-[var(--prism-warning)]",
  offline: "bg-[var(--prism-muted)]",
};

export function Avatar({
  src,
  alt,
  fallback,
  size = "md",
  status,
  className,
}: AvatarProps) {
  const [failed, setFailed] = React.useState(false);
  const initials =
    fallback ??
    alt
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <span
        className={cn(
          "prism-surface inline-flex items-center justify-center overflow-hidden rounded-full font-semibold text-[var(--prism-fg)]",
          SIZE_MAP[size],
        )}
      >
        {src && !failed ? (
          <img src={src} alt={alt} width={SIZE_PX[size]} height={SIZE_PX[size]} onError={() => setFailed(true)} className="h-full w-full object-cover" />
        ) : (
          <span>{initials}</span>
        )}
      </span>
      {status ? (
        <span
          aria-label={status}
          className={cn(
            "absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2 ring-[var(--prism-surface-solid)]",
            STATUS_MAP[status],
          )}
        />
      ) : null}
    </span>
  );
}
