"use client";
/**
 * @registry
 * name="spatial-window"
 * type="block"
 * title="SpatialWindow"
 * description="Floating visionOS and macOS inspired spatial window frame with frosted titlebar, interactive window controls, toolbar slot, and status bar."
 */
import * as React from "react";
import { MaximizeIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export interface SpatialWindowProps {
  title?: string;
  subtitle?: string;
  statusText?: string;
  toolbar?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function SpatialWindow({
  title = "Optical Inspector.app",
  subtitle = "visionOS Glass Chrome",
  statusText = "60fps · WCAG AA Verified",
  toolbar,
  children,
  className,
}: SpatialWindowProps) {
  const { playSound } = usePrism();
  const [minimized, setMinimized] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div
      className={cn(
        "prism-surface-elevated prism-specular-card flex flex-col overflow-hidden rounded-[var(--prism-radius-xl)] transition-[transform,opacity,background-color,border-color,box-shadow]",
        expanded && "ring-2 ring-[var(--prism-accent)]/50",
        className,
      )}
    >
      {/* Frosted Titlebar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Minimize window"
            onClick={() => {
              playSound("soft");
              setMinimized((m) => !m);
            }}
            className="h-3 w-3 cursor-pointer rounded-full bg-[var(--prism-warning)]/85 transition-transform hover:scale-110"
          />
          <button
            type="button"
            aria-label="Toggle focus ring"
            onClick={() => {
              playSound("glass");
              setExpanded((e) => !e);
            }}
            className="h-3 w-3 cursor-pointer rounded-full bg-[var(--prism-success)]/85 transition-transform hover:scale-110"
          />
          <span className="ml-2 text-xs font-semibold text-[var(--prism-fg)]">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {toolbar}
          <button
            type="button"
            aria-label="Expand window"
            onClick={() => {
              playSound("tap");
              setExpanded((e) => !e);
            }}
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]"
          >
            <MaximizeIcon size={12} />
          </button>
        </div>
      </div>

      {!minimized ? (
        <div className="p-4 text-sm text-[var(--prism-fg-secondary)]">
          {children ?? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="prism-inset rounded-2xl p-3.5">
                <p className="text-xs font-semibold text-[var(--prism-fg)]">
                  Refraction Layer
                </p>
                <p className="mt-1 text-xs text-[var(--prism-muted)]">
                  {subtitle} with chamfered specular perimeter and adaptive backdrop blur.
                </p>
              </div>
              <div className="prism-inset rounded-2xl p-3.5">
                <p className="text-xs font-semibold text-[var(--prism-fg)]">
                  Interactive Chrome
                </p>
                <p className="mt-1 text-xs text-[var(--prism-muted)]">
                  Click yellow to collapse body or green/expand to highlight focus state.
                </p>
              </div>
            </div>
          )}
        </div>
      ) : null}

      <div className="flex items-center justify-between border-t border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-4 py-1.5 text-[11px] text-[var(--prism-muted)]">
        <span className="prism-mono">{statusText}</span>
        <Badge variant="glass">{minimized ? "Collapsed" : expanded ? "Focused" : "Active"}</Badge>
      </div>
    </div>
  );
}
