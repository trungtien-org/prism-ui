"use client";
/**
 * @registry
 * name="kbd"
 * type="ui"
 * title="Kbd"
 * description="Tactile sculpted keycap badge for keyboard shortcuts."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Kbd({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        "prism-mono inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-[6px] border border-[var(--prism-border-strong)] bg-[var(--prism-surface-subtle)] px-1.5 text-[11px] font-medium text-[var(--prism-fg-secondary)] shadow-[inset_0_-1px_0_var(--prism-inner-shadow)]",
        className,
      )}
      {...props}
    />
  );
}
