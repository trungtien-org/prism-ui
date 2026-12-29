"use client";
/**
 * @registry
 * name="toast"
 * type="ui"
 * title="Toast"
 * description="Floating optical glass toast notification card with semantic dot, action button, and dismiss control."
 */
import * as React from "react";
import { CloseIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";

export interface ToastProps {
  title: string;
  description?: string;
  tone?: "default" | "success" | "warning" | "danger";
  action?: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const DOT_TONES = {
  default: "bg-[var(--prism-accent)]",
  success: "bg-[var(--prism-success)]",
  warning: "bg-[var(--prism-warning)]",
  danger: "bg-[var(--prism-danger)]",
};

export function Toast({
  title,
  description,
  tone = "default",
  action,
  onDismiss,
  className,
}: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "prism-surface-elevated prism-specular-card flex items-start justify-between gap-3 rounded-[var(--prism-radius-lg)] px-4 py-3.5",
        className,
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        <span
          aria-hidden="true"
          className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", DOT_TONES[tone])}
        />
        <div className="flex flex-col gap-0.5 min-w-0">
          <p className="text-sm font-semibold text-[var(--prism-fg)]">{title}</p>
          {description ? (
            <p className="text-xs leading-relaxed text-[var(--prism-muted)]">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {action}
        {onDismiss ? (
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={onDismiss}
            className="prism-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]"
          >
            <CloseIcon size={14} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
