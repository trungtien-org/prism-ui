"use client";
/**
 * @registry
 * name="smart-device-tile"
 * type="block"
 * title="SmartDeviceTile"
 * description="Tactile smart-home optical device control tile with glowing active state, CeramicToggle, and status telemetry."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { CeramicToggle } from "../components/CeramicToggle";

export interface SmartDeviceTileProps {
  name: string;
  room: string;
  statusText: string;
  icon: React.ReactNode;
  active: boolean;
  onToggle: (active: boolean) => void;
  metric?: string;
  className?: string;
}

export function SmartDeviceTile({
  name,
  room,
  statusText,
  icon,
  active,
  onToggle,
  metric,
  className,
}: SmartDeviceTileProps) {
  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col justify-between gap-4 rounded-[var(--prism-radius-xl)] p-5 transition-[transform,opacity,background-color,border-color,box-shadow]",
        active &&
          "border-[var(--prism-border-strong)] shadow-[var(--prism-shadow-lg)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-2xl border transition-[transform,opacity,background-color,border-color,box-shadow]",
            active
              ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] border-transparent shadow-[0_8px_22px_-4px_var(--prism-accent-glow)]"
              : "bg-[var(--prism-surface-inset)] text-[var(--prism-muted)] border-[var(--prism-border)]",
          )}
        >
          {icon}
        </span>
        <CeramicToggle
          checked={active}
          onCheckedChange={onToggle}
          ariaLabel={`Toggle ${name}`}
          size="sm"
        />
      </div>

      <div className="flex flex-col gap-0.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--prism-muted)]">
          {room}
        </span>
        <span className="prism-display text-base font-semibold text-[var(--prism-fg)]">
          {name}
        </span>
        <div className="mt-1 flex items-center justify-between gap-2 text-xs">
          <span className="text-[var(--prism-fg-secondary)]">{statusText}</span>
          {metric ? (
            <span className="prism-mono font-semibold text-[var(--prism-accent)]">
              {metric}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
