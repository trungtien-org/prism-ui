"use client";
/**
 * @registry
 * name="alert"
 * type="ui"
 * title="Alert"
 * description="High-legibility semantic optical banner alert for info, success, warning, and danger notices."
 */
import * as React from "react";
import { AlertCircleIcon, CheckIcon, InfoIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone;
  title: string;
  description?: string;
}

const TONE_STYLES: Record<AlertTone, string> = {
  info: "border-[var(--prism-info)]/35 bg-[var(--prism-info-soft)] text-[var(--prism-fg)]",
  success:
    "border-[var(--prism-success)]/35 bg-[var(--prism-success-soft)] text-[var(--prism-fg)]",
  warning:
    "border-[var(--prism-warning)]/35 bg-[var(--prism-warning-soft)] text-[var(--prism-fg)]",
  danger:
    "border-[var(--prism-danger)]/35 bg-[var(--prism-danger-soft)] text-[var(--prism-fg)]",
};

const ICON_COLOR: Record<AlertTone, string> = {
  info: "text-[var(--prism-info)]",
  success: "text-[var(--prism-success)]",
  warning: "text-[var(--prism-warning)]",
  danger: "text-[var(--prism-danger)]",
};

export function Alert({
  tone = "info",
  title,
  description,
  className,
  children,
  ...props
}: AlertProps) {
  const Icon =
    tone === "success" ? CheckIcon : tone === "info" ? InfoIcon : AlertCircleIcon;

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-[var(--prism-radius-md)] border px-4 py-3.5 backdrop-blur-md",
        TONE_STYLES[tone],
        className,
      )}
      {...props}
    >
      <span className={cn("mt-0.5 shrink-0", ICON_COLOR[tone])}>
        <Icon size={18} />
      </span>
      <div className="flex flex-col gap-1 min-w-0">
        <div className="text-sm font-semibold leading-snug text-[var(--prism-fg)]">
          {title}
        </div>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </div>
  );
}
