"use client";
/**
 * @registry
 * name="announcement-bar"
 * type="ui"
 * title="AnnouncementBar"
 * description="Floating optical top announcement ribbon with specular glow, optional countdown pill, CTA button, and dismissible state."
 */
import * as React from "react";
import { ArrowRightIcon, CloseIcon, SparklesIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface AnnouncementBarProps extends React.HTMLAttributes<HTMLDivElement> {
  badge?: string;
  message: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  countdownSeconds?: number;
  dismissible?: boolean;
  onDismiss?: () => void;
  tone?: "accent" | "glass" | "success" | "warning";
}

function formatShortCountdown(secs: number) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function AnnouncementBar({
  badge = "NEW",
  message,
  ctaLabel,
  ctaHref,
  onCtaClick,
  countdownSeconds,
  dismissible = true,
  onDismiss,
  tone = "accent",
  className,
  ...props
}: AnnouncementBarProps) {
  const { playSound } = usePrism();
  const [dismissed, setDismissed] = React.useState(false);
  const [secs, setSecs] = React.useState(countdownSeconds ?? 0);

  React.useEffect(() => {
    if (!countdownSeconds) return;
    setSecs(countdownSeconds);
    const id = window.setInterval(() => {
      setSecs((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [countdownSeconds]);

  if (dismissed) return null;

  const toneRing =
    tone === "success"
      ? "border-[var(--prism-success)]/35"
      : tone === "warning"
        ? "border-[var(--prism-warning)]/35"
        : tone === "accent"
          ? "border-[var(--prism-accent)]/35"
          : "border-[var(--prism-border)]";

  return (
    <div
      role="region"
      aria-label="Announcement"
      className={cn(
        "prism-surface-elevated prism-specular-card flex flex-wrap items-center justify-between gap-3 rounded-[var(--prism-radius-lg)] px-4 py-2.5 text-sm",
        toneRing,
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        {badge ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--prism-accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--prism-accent)]">
            <SparklesIcon size={12} />
            {badge}
          </span>
        ) : null}
        <span className="font-medium text-[var(--prism-fg)]">{message}</span>
        {countdownSeconds ? (
          <span className="prism-mono prism-inset rounded-lg px-2 py-0.5 text-xs font-semibold text-[var(--prism-accent)]">
            {formatShortCountdown(secs)}
          </span>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        {ctaLabel ? (
          ctaHref ? (
            <a
              href={ctaHref}
              onClick={() => {
                playSound("tap");
                onCtaClick?.();
              }}
              className="prism-focus-ring inline-flex items-center gap-1 rounded-full bg-[var(--prism-accent)] px-3 py-1 text-xs font-semibold text-[var(--prism-accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>{ctaLabel}</span>
              <ArrowRightIcon size={12} />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                playSound("tap");
                onCtaClick?.();
              }}
              className="prism-focus-ring inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--prism-accent)] px-3 py-1 text-xs font-semibold text-[var(--prism-accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>{ctaLabel}</span>
              <ArrowRightIcon size={12} />
            </button>
          )
        ) : null}

        {dismissible ? (
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => {
              playSound("close");
              setDismissed(true);
              onDismiss?.();
            }}
            className="prism-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]"
          >
            <CloseIcon size={14} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
