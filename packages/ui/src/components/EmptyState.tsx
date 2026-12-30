"use client";
/**
 * @registry
 * name="empty-state"
 * type="ui"
 * title="EmptyState"
 * description="Calm material-aware empty state container with optical icon pedestal, clear messaging, and primary/secondary actions."
 */
import * as React from "react";
import { SparklesIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  compact?: boolean;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      role={props.role ?? "status"}
      className={cn(
        "flex flex-col items-center justify-center text-center",
        compact
          ? "prism-well rounded-[var(--prism-radius-md)] px-5 py-8 gap-3"
          : "prism-surface prism-card px-6 py-12 gap-4",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--prism-radius-md)] bg-[var(--prism-surface-inset)] text-[var(--prism-accent)]"
      >
        {icon ?? <SparklesIcon size={20} />}
      </span>

      <div className="max-w-sm space-y-1.5">
        <h3 className="prism-display text-base font-semibold leading-snug text-[var(--prism-fg)]">
          {title}
        </h3>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--prism-muted)] sm:text-sm">
            {description}
          </p>
        ) : null}
      </div>

      {action || secondaryAction ? (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}
