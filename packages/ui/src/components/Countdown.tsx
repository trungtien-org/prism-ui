"use client";
/**
 * @registry
 * name="countdown"
 * type="ui"
 * title="Countdown"
 * description="Four-tile optical glass and ceramic countdown timer with tabular-nums, specular edges, and live ticking support."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CountdownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Target timestamp (Date, ISO string, or ms epoch) or seconds remaining via initialSeconds */
  targetDate?: Date | string | number;
  /** Alternative relative duration in seconds */
  initialSeconds?: number;
  labels?: {
    days?: string;
    hours?: string;
    minutes?: string;
    seconds?: string;
  };
  compact?: boolean;
  onComplete?: () => void;
}

function splitSeconds(total: number) {
  const safe = Math.max(0, Math.floor(total));
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return { days, hours, minutes, seconds };
}

export function Countdown({
  targetDate,
  initialSeconds = 98425,
  labels,
  compact = false,
  onComplete,
  className,
  ...props
}: CountdownProps) {
  const computeRemaining = React.useCallback(() => {
    if (targetDate !== undefined) {
      const targetMs =
        targetDate instanceof Date
          ? targetDate.getTime()
          : typeof targetDate === "number"
            ? targetDate
            : Date.parse(targetDate);
      return Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    }
    return Math.max(0, Math.floor(initialSeconds));
  }, [targetDate, initialSeconds]);

  const [remaining, setRemaining] = React.useState<number>(() => computeRemaining());
  const completedRef = React.useRef(false);

  React.useEffect(() => {
    setRemaining(computeRemaining());
    completedRef.current = false;
  }, [computeRemaining]);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete?.();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [onComplete]);

  const { days, hours, minutes, seconds } = splitSeconds(remaining);
  const units = [
    { key: "days", value: days, label: labels?.days ?? "Days" },
    { key: "hours", value: hours, label: labels?.hours ?? "Hours" },
    { key: "minutes", value: minutes, label: labels?.minutes ?? "Min" },
    { key: "seconds", value: seconds, label: labels?.seconds ?? "Sec" },
  ];

  return (
    <div
      role="timer"
      aria-live="off"
      className={cn("inline-flex items-center gap-2", className)}
      {...props}
    >
      {units.map((u, idx) => (
        <React.Fragment key={u.key}>
          <div
            className={cn(
              "prism-surface prism-specular-card flex flex-col items-center justify-center rounded-[var(--prism-radius-md)] text-center",
              compact ? "min-w-12 px-2 py-1.5" : "min-w-16 px-3 py-2.5",
            )}
          >
            <span
              className={cn(
                "prism-mono font-bold text-[var(--prism-fg)] tabular-nums",
                compact ? "text-base" : "text-2xl",
              )}
            >
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--prism-muted)]">
              {u.label}
            </span>
          </div>
          {idx < units.length - 1 ? (
            <span
              aria-hidden="true"
              className="prism-mono text-sm font-bold text-[var(--prism-muted)] opacity-60"
            >
              :
            </span>
          ) : null}
        </React.Fragment>
      ))}
    </div>
  );
}
