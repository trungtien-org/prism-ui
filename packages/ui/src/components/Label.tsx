"use client";
/**
 * @registry
 * name="label"
 * type="ui"
 * title="Label"
 * description="Accessible optical typography label with optional required indicator and secondary hint badge."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  hint?: string;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, required, hint, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--prism-fg)] select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {required ? (
        <span aria-hidden="true" className="text-[var(--prism-danger)]">
          *
        </span>
      ) : null}
      {hint ? (
        <span className="font-normal text-[var(--prism-muted)]">({hint})</span>
      ) : null}
    </label>
  ),
);
Label.displayName = "Label";
