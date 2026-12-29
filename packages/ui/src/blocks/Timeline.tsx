"use client";
/**
 * @registry
 * name="timeline"
 * type="block"
 * title="Timeline"
 * description="Luminous vertical optical timeline with glowing milestone nodes, timestamps, status badges, and optional expandable metadata."
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/Badge";

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status?: "complete" | "active" | "upcoming";
  tag?: string;
}

export interface TimelineProps {
  items?: readonly TimelineItem[];
  className?: string;
}

const DEFAULT_ITEMS: readonly TimelineItem[] = [
  {
    id: "t1",
    title: "Optical Core Locked",
    description: "5 physical architectural materials calibrated for Light & Dark WCAG AA floors.",
    timestamp: "09:15 UTC",
    status: "complete",
    tag: "v1.0",
  },
  {
    id: "t2",
    title: "101-Item Registry Parity",
    description: "58 accessible Base UI primitives + 40 spatial optical blocks exported to shadcn JSON.",
    timestamp: "14:40 UTC",
    status: "active",
    tag: "v2.0",
  },
  {
    id: "t3",
    title: "Live Showcase & Visual QA",
    description: "100% live interactive web demos verified across desktop and mobile viewports.",
    timestamp: "Scheduled",
    status: "upcoming",
    tag: "QA",
  },
];

export function Timeline({ items = DEFAULT_ITEMS, className }: TimelineProps) {
  return (
    <div
      className={cn(
        "prism-surface prism-specular-card rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <ol className="relative flex flex-col gap-5 pl-6">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-[var(--prism-accent)] via-[var(--prism-border-strong)] to-transparent"
        />
        {items.map((item) => (
          <li key={item.id} className="relative flex flex-col gap-1">
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1 -left-[22px] h-3.5 w-3.5 rounded-full border-2",
                item.status === "active"
                  ? "border-[var(--prism-accent)] bg-[var(--prism-accent)] shadow-[0_0_12px_var(--prism-accent-glow)]"
                  : item.status === "complete"
                    ? "border-[var(--prism-success)] bg-[var(--prism-success)]"
                    : "border-[var(--prism-border-strong)] bg-[var(--prism-surface)]",
              )}
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold text-[var(--prism-fg)]">
                  {item.title}
                </h4>
                {item.tag ? (
                  <Badge
                    variant={
                      item.status === "active"
                        ? "accent"
                        : item.status === "complete"
                          ? "success"
                          : "glass"
                    }
                  >
                    {item.tag}
                  </Badge>
                ) : null}
              </div>
              <time className="prism-mono text-[11px] text-[var(--prism-muted)]">
                {item.timestamp}
              </time>
            </div>
            <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
