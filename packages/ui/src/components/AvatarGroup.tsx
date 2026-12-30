"use client";
/**
 * @registry
 * name="avatar-group"
 * type="ui"
 * title="AvatarGroup"
 * description="Overlapping optical avatar stack with concentric cutout rings, semantic +N overflow counter, and hover focus elevation."
 */
import { cn } from "../lib/cn";
import { Avatar } from "./Avatar";

export interface AvatarGroupItem {
  id?: string;
  src?: string;
  alt: string;
  fallback?: string;
  status?: "online" | "busy" | "away" | "offline";
}

export interface AvatarGroupProps {
  items: readonly AvatarGroupItem[];
  max?: number;
  size?: "sm" | "md" | "lg";
  overlap?: "tight" | "normal";
  onOverflowClick?: () => void;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-xs",
  lg: "h-13 w-13 text-sm",
} as const;

const OVERLAP_CLASSES = {
  tight: "-space-x-3",
  normal: "-space-x-2",
} as const;

export function AvatarGroup({
  items,
  max = 4,
  size = "md",
  overlap = "normal",
  onOverflowClick,
  className,
}: AvatarGroupProps) {
  const safeMax = Math.max(1, max);
  const visible = items.slice(0, safeMax);
  const overflow = Math.max(0, items.length - visible.length);

  return (
    <div
      role="group"
      aria-label={`${items.length} members`}
      className={cn(
        "inline-flex items-center",
        OVERLAP_CLASSES[overlap],
        className,
      )}
    >
      {visible.map((item, idx) => (
        <span
          key={item.id ?? `${item.alt}-${idx}`}
          className="relative inline-flex rounded-full ring-2 ring-[var(--prism-surface-solid)] transition-opacity duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:z-10 [@media(hover:hover)_and_(pointer:fine)]:hover:ring-[var(--prism-accent)]"
        >
          <Avatar
            src={item.src}
            alt={item.alt}
            fallback={item.fallback}
            size={size}
            status={item.status}
          />
        </span>
      ))}

      {overflow > 0 ? (
        onOverflowClick ? (
          <button
            type="button"
            onClick={onOverflowClick}
            aria-label={`${overflow} more members`}
            className={cn(
              "prism-surface prism-mono prism-press-chip prism-touch-target prism-focus-ring relative z-0 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--prism-border-strong)] bg-[var(--prism-surface-elevated)] font-semibold tabular-nums leading-snug text-[var(--prism-fg)] ring-2 ring-[var(--prism-surface-solid)] transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:z-10 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--prism-accent-soft)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-accent)]",
              SIZE_CLASSES[size],
            )}
          >
            +{overflow}
          </button>
        ) : (
          <span
            aria-label={`${overflow} more members`}
            className={cn(
              "prism-surface prism-mono relative z-0 inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-elevated)] font-semibold tabular-nums leading-snug text-[var(--prism-fg-secondary)] ring-2 ring-[var(--prism-surface-solid)]",
              SIZE_CLASSES[size],
            )}
          >
            +{overflow}
          </span>
        )
      ) : null}
    </div>
  );
}
