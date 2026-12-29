"use client";
/**
 * @registry
 * name="notification-center"
 * type="block"
 * title="NotificationCenter"
 * description="Frosted optical notification inbox with All and Unread filters, mark-all-read action, per-item dismiss, and unread indicator badge."
 */
import * as React from "react";
import { BellIcon, CheckIcon, CloseIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export interface InboxNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  tone?: "accent" | "success" | "warning";
}

export interface NotificationCenterProps {
  initialItems?: readonly InboxNotification[];
  className?: string;
}

const DEFAULT_NOTIFICATIONS: readonly InboxNotification[] = [
  {
    id: "n1",
    title: "Registry v2.0 Built",
    body: "101 shadcn-compatible JSON artifacts validated with 0 errors.",
    time: "2m ago",
    unread: true,
    tone: "success",
  },
  {
    id: "n2",
    title: "Light Rig Calibration",
    body: "Pointer specular azimuth synced at 135deg on liquid-glass.",
    time: "14m ago",
    unread: true,
    tone: "accent",
  },
  {
    id: "n3",
    title: "WCAG AA Contrast Pass",
    body: "All 5 architectural materials verified across Light and Dark.",
    time: "1h ago",
    unread: false,
    tone: "warning",
  },
];

export function NotificationCenter({
  initialItems = DEFAULT_NOTIFICATIONS,
  className,
}: NotificationCenterProps) {
  const { playSound } = usePrism();
  const [items, setItems] = React.useState<InboxNotification[]>(() => [...initialItems]);
  const [filter, setFilter] = React.useState<"all" | "unread">("all");

  const unreadCount = items.filter((i) => i.unread).length;
  const visible = filter === "unread" ? items.filter((i) => i.unread) : items;

  const markAllRead = () => {
    playSound("confirm");
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
  };

  const dismiss = (id: string) => {
    playSound("soft");
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-3.5 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BellIcon size={16} className="text-[var(--prism-accent)]" />
          <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
            Notification Center
          </h3>
          {unreadCount > 0 ? (
            <Badge variant="accent">{unreadCount} new</Badge>
          ) : null}
        </div>
        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--prism-accent)] hover:underline"
        >
          <CheckIcon size={12} />
          <span>Mark all read</span>
        </button>
      </div>

      <div className="prism-inset inline-flex w-fit rounded-xl p-0.5 text-xs">
        {(["all", "unread"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              playSound("tick");
              setFilter(tab);
            }}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1 font-medium capitalize transition-colors",
              filter === tab
                ? "bg-[var(--prism-surface-elevated)] text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)]"
                : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {visible.length === 0 ? (
          <p className="prism-inset rounded-2xl py-6 text-center text-xs text-[var(--prism-muted)]">
            All clear — no notifications in this view.
          </p>
        ) : (
          visible.map((item) => (
            <div
              key={item.id}
              className={cn(
                "prism-inset flex items-start justify-between gap-3 rounded-2xl p-3",
                item.unread && "border-[var(--prism-accent)]/35",
              )}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={cn(
                    "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                    item.unread ? "bg-[var(--prism-accent)]" : "bg-[var(--prism-border-strong)]",
                  )}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold text-[var(--prism-fg)]">
                      {item.title}
                    </p>
                    <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
                    {item.body}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Dismiss ${item.title}`}
                onClick={() => dismiss(item.id)}
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--prism-muted)] hover:bg-[var(--prism-surface)] hover:text-[var(--prism-fg)]"
              >
                <CloseIcon size={12} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
