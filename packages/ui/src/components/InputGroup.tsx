"use client";
/**
 * @registry
 * name="input-group"
 * type="ui"
 * title="InputGroup"
 * description="Unified recessed optical input frame combining leading prefixes, icons, trailing units, and embedded action buttons."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputGroupProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  action?: React.ReactNode;
  containerClassName?: string;
}

export const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(
  ({ prefix, suffix, action, containerClassName, className, ...props }, ref) => {
    return (
      <div
        className={cn(
          "prism-inset flex h-10 w-full items-stretch overflow-hidden rounded-[var(--prism-radius-sm)] transition-colors focus-within:border-[var(--prism-accent)] focus-within:ring-2 focus-within:ring-[var(--prism-ring)]/30",
          containerClassName,
        )}
      >
        {prefix ? (
          <span className="prism-mono flex shrink-0 items-center border-r border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-3 text-xs font-medium text-[var(--prism-muted)] select-none">
            {prefix}
          </span>
        ) : null}
        <input
          ref={ref}
          className={cn(
            "h-full w-full min-w-0 bg-transparent px-3 text-base sm:text-sm text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]",
            className,
          )}
          {...props}
        />
        {suffix ? (
          <span className="prism-mono flex shrink-0 items-center border-l border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-3 text-xs font-medium text-[var(--prism-muted)] select-none">
            {suffix}
          </span>
        ) : null}
        {action ? (
          <div className="flex shrink-0 items-center border-l border-[var(--prism-border)] p-1">
            {action}
          </div>
        ) : null}
      </div>
    );
  },
);
InputGroup.displayName = "InputGroup";
