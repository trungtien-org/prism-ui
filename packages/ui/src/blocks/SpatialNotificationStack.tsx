"use client";
/**
 * @registry
 * name="spatial-notification-stack"
 * type="block"
 * title="SpatialNotificationStack"
 * description="Layered spatial glass notification stack with expand/collapse physics and unread counters."
 */
import * as React from "react";
import { BellIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export interface SpatialNotification {
  id: string;
  app: string;
  title: string;
  message: string;
  time: string;
  tone?: "accent" | "success" | "warning" | "info";
}

export interface SpatialNotificationStackProps {
  items: readonly SpatialNotification[];
  title?: string;
  className?: string;
}

export function SpatialNotificationStack({
  items,
  title = "Spatial Feed",
  className,
}: SpatialNotificationStackProps) {
  const { playSound } = usePrism();
  const [expanded, setExpanded] = React.useState(true);

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--prism-muted)]">
          <BellIcon size={14} className="text-[var(--prism-accent)]" />
          <span>{title}</span>
          <Badge variant="accent">{items.length}</Badge>
        </div>
        <button
          type="button"
          onClick={() => {
            playSound("soft");
            setExpanded((v) => !v);
          }}
          className="cursor-pointer text-xs font-medium text-[var(--prism-accent)] hover:underline"
        >
          {expanded ? "Stack" : "Expand"}
        </button>
      </div>

      <div className="relative flex flex-col gap-2.5">
        {items.map((item, idx) => {
          const stackedStyle: React.CSSProperties = expanded
            ? {}
            : {
                marginTop: idx === 0 ? 0 : -58,
                transform: `scale(${Math.max(0.88, 1 - idx * 0.04)})`,
                opacity: Math.max(0.45, 1 - idx * 0.22),
                zIndex: items.length - idx,
              };

          return (
            <div
              key={item.id}
              style={stackedStyle}
              className="prism-surface prism-specular-card rounded-[var(--prism-radius-lg)] p-4 transition-[transform,opacity,background-color,border-color,box-shadow] duration-300 ease-[var(--prism-ease-spring)]"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant={item.tone ?? "glass"}>{item.app}</Badge>
                <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
                  {item.time}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[var(--prism-fg)]">
                {item.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--prism-muted)]">
                {item.message}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
