"use client";
/**
 * @registry
 * name="badge"
 * type="ui"
 * title="Badge"
 * description="Precision translucent pill badge with semantic status tones and crisp legibility."
 * dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

export const badgeVariants = cva(
  "prism-badge inline-flex items-center gap-1.5 rounded-[var(--prism-radius-badge)] px-2.5 py-0.5 text-xs font-medium leading-snug tracking-[0.01em] border transition-colors",
  {
    variants: {
      variant: {
        glass:
          "bg-[var(--prism-surface-subtle)] text-[var(--prism-fg)] border-[var(--prism-border)]",
        accent:
          "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)] border-[var(--prism-border-strong)]",
        success:
          "bg-[var(--prism-success-soft)] text-[var(--prism-success)] border-transparent",
        warning:
          "bg-[var(--prism-warning-soft)] text-[var(--prism-warning)] border-transparent",
        danger:
          "bg-[var(--prism-danger-soft)] text-[var(--prism-danger)] border-transparent",
        info:
          "bg-[var(--prism-info-soft)] text-[var(--prism-info)] border-transparent",
        outline:
          "bg-transparent text-[var(--prism-fg-secondary)] border-[var(--prism-border-strong)]",
      },
    },
    defaultVariants: {
      variant: "glass",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export function Badge({ className, variant, dot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot ? (
        <span
          aria-hidden="true"
          className="mt-1 h-1.5 w-1.5 shrink-0 self-start rounded-full bg-current opacity-90"
        />
      ) : null}
      {children}
    </span>
  );
}
