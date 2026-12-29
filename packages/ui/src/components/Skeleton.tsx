"use client";
/**
 * @registry
 * name="skeleton"
 * type="ui"
 * title="Skeleton"
 * description="Translucent light-sweep loading placeholder honoring reduced-motion."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  rounded?: "sm" | "md" | "lg" | "full";
}

export function Skeleton({
  className,
  rounded = "md",
  ...props
}: SkeletonProps) {
  const radius =
    rounded === "full"
      ? "rounded-full"
      : rounded === "sm"
        ? "rounded-[var(--prism-radius-xs)]"
        : rounded === "lg"
          ? "rounded-[var(--prism-radius-lg)]"
          : "rounded-[var(--prism-radius-sm)]";

  return (
    <div
      aria-hidden="true"
      className={cn("prism-skeleton-shimmer border border-[var(--prism-border)]/50", radius, className)}
      {...props}
    />
  );
}
