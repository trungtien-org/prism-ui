"use client";
/**
 * @registry
 * name="spinner"
 * type="ui"
 * title="Spinner"
 * description="Refractive optical loading spinner with ring, prism-orbit, and pulse-dots variants respecting reduced motion."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: "xs" | "sm" | "md" | "lg";
  variant?: "ring" | "orbit" | "dots";
  label?: string;
}

const SIZE_MAP = {
  xs: "h-3.5 w-3.5",
  sm: "h-4.5 w-4.5",
  md: "h-6 w-6",
  lg: "h-9 w-9",
};

export function Spinner({
  size = "md",
  variant = "ring",
  label = "Loading",
  className,
  ...props
}: SpinnerProps) {
  if (variant === "dots") {
    return (
      <span
        role="status"
        aria-label={label}
        className={cn("inline-flex items-center gap-1", className)}
        {...props}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--prism-accent)]"
            style={{ animationDelay: `${i * 180}ms` }}
          />
        ))}
        <span className="sr-only">{label}</span>
      </span>
    );
  }

  if (variant === "orbit") {
    return (
      <span
        role="status"
        aria-label={label}
        className={cn(
          "relative inline-flex items-center justify-center",
          SIZE_MAP[size],
          className,
        )}
        {...props}
      >
        <span className="absolute inset-0 rounded-full border border-[var(--prism-border-strong)]" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--prism-accent)] border-r-[var(--prism-specular)]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--prism-accent)] shadow-[0_0_8px_var(--prism-accent-glow)]" />
        <span className="sr-only">{label}</span>
      </span>
    );
  }

  return (
    <span
      role="status"
      aria-label={label}
      className={cn("inline-flex items-center justify-center", SIZE_MAP[size], className)}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-full w-full animate-spin"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="var(--prism-border-strong)"
          strokeWidth="2.5"
        />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
