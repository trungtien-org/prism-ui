"use client";
/**
 * @registry
 * name="input"
 * type="ui"
 * title="Input"
 * description="Recessed optical text input with optional leading/trailing adornments and accessible focus ring."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: React.ReactNode;
  trailingElement?: React.ReactNode;
  invalid?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, leadingIcon, trailingElement, invalid, ...props }, ref) => {
    if (leadingIcon || trailingElement) {
      return (
        <div
          className={cn(
            "prism-input prism-inset flex h-10 w-full items-center gap-2 rounded-[var(--prism-radius-sm)] px-3 transition-colors focus-within:border-[var(--prism-border-strong)] focus-within:ring-2 focus-within:ring-[var(--prism-ring)]/40",
            invalid && "border-[var(--prism-danger)]",
            className,
          )}
        >
          {leadingIcon ? (
            <span className="text-[var(--prism-muted)] shrink-0">{leadingIcon}</span>
          ) : null}
          <input
            ref={ref}
            aria-invalid={invalid || undefined}
            className="w-full bg-transparent text-sm text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)] disabled:cursor-not-allowed disabled:opacity-50"
            {...props}
          />
          {trailingElement ? (
            <span className="shrink-0">{trailingElement}</span>
          ) : null}
        </div>
      );
    }

    return (
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          "prism-input prism-inset prism-focus-ring flex h-10 w-full rounded-[var(--prism-radius-sm)] px-3.5 text-sm text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] transition-colors disabled:cursor-not-allowed disabled:opacity-50",
          invalid && "border-[var(--prism-danger)]",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";
