"use client";
/**
 * @registry
 * name="textarea"
 * type="ui"
 * title="Textarea"
 * description="Multi-line recessed optical textarea with generous line height for EN/VI diacritics."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, ...props }, ref) => (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        "prism-inset prism-focus-ring flex min-h-[96px] w-full rounded-[var(--prism-radius-sm)] px-3.5 py-2.5 text-base sm:text-sm leading-relaxed text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        invalid && "border-[var(--prism-danger)]",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
