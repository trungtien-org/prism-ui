"use client";
/**
 * @registry
 * name="callout"
 * type="ui"
 * title="OpticalCallout"
 * description="Single-border architectural note callout with subtle tonal tint, leading semantic accent stripe, optional action, and dismissal."
 */
import * as React from "react";
import { AlertCircleIcon, CheckIcon, CloseIcon, InfoIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export type CalloutTone = "info" | "success" | "warning" | "danger" | "neutral";

export interface OpticalCalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: CalloutTone;
  title?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const TONE_CONFIG: Record<
  CalloutTone,
  {
    bg: string;
    fg: string;
    stripe: string;
    role: "note" | "status" | "alert";
  }
> = {
  info: {
    bg: "var(--prism-info-soft)",
    fg: "var(--prism-info)",
    stripe: "var(--prism-info)",
    role: "note",
  },
  success: {
    bg: "var(--prism-success-soft)",
    fg: "var(--prism-success)",
    stripe: "var(--prism-success)",
    role: "status",
  },
  warning: {
    bg: "var(--prism-warning-soft)",
    fg: "var(--prism-warning)",
    stripe: "var(--prism-warning)",
    role: "status",
  },
  danger: {
    bg: "var(--prism-danger-soft)",
    fg: "var(--prism-danger)",
    stripe: "var(--prism-danger)",
    role: "alert",
  },
  neutral: {
    bg: "var(--prism-surface-subtle)",
    fg: "var(--prism-fg-secondary)",
    stripe: "var(--prism-border-strong)",
    role: "note",
  },
};

function DefaultToneIcon({ tone }: { tone: CalloutTone }) {
  if (tone === "success") return <CheckIcon size={16} aria-hidden="true" />;
  if (tone === "warning" || tone === "danger") {
    return <AlertCircleIcon size={16} aria-hidden="true" />;
  }
  return <InfoIcon size={16} aria-hidden="true" />;
}

export function OpticalCallout({
  tone = "info",
  title,
  icon,
  action,
  dismissible = false,
  onDismiss,
  className,
  children,
  ...props
}: OpticalCalloutProps) {
  const { playSound } = usePrism();
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) return null;

  const cfg = TONE_CONFIG[tone];

  const handleDismiss = () => {
    setDismissed(true);
    playSound("soft");
    onDismiss?.();
  };

  return (
    <div
      role={props.role ?? cfg.role}
      className={cn(
        "relative flex items-start gap-3 overflow-hidden rounded-[var(--prism-radius-md)] border border-[var(--prism-border)] p-4 text-sm leading-relaxed text-[var(--prism-fg)]",
        className,
      )}
      style={{
        backgroundColor: cfg.bg,
        backdropFilter: "var(--prism-surface-backdrop)",
        WebkitBackdropFilter: "var(--prism-surface-backdrop)",
      }}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-0 w-0.5 rounded-full"
        style={{ backgroundColor: cfg.stripe }}
      />

      <span
        aria-hidden="true"
        className="mt-0.5 inline-flex shrink-0 items-center justify-center"
        style={{ color: cfg.fg }}
      >
        {icon ?? <DefaultToneIcon tone={tone} />}
      </span>

      <div className="min-w-0 flex-1 space-y-1">
        {title ? (
          <p className="prism-display text-sm font-semibold leading-snug text-[var(--prism-fg)]">
            {title}
          </p>
        ) : null}
        {children ? (
          <div className="text-xs leading-relaxed text-[var(--prism-fg-secondary)] sm:text-sm">
            {children}
          </div>
        ) : null}
        {action ? <div className="pt-1.5">{action}</div> : null}
      </div>

      {dismissible ? (
        <button
          type="button"
          aria-label="Dismiss callout"
          onClick={handleDismiss}
          className="prism-press-chip prism-touch-target prism-focus-ring inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--prism-radius-xs)] text-[var(--prism-muted)] transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--prism-surface-inset)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]"
        >
          <CloseIcon size={14} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
