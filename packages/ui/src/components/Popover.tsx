"use client";
/**
 * @registry
 * name="popover"
 * type="ui"
 * title="Popover"
 * description="Floating optical popover panel built on @base-ui/react/popover."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "../lib/cn";

export interface PopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "start" | "center" | "end";
  sideOffset?: number;
  className?: string;
}

export function Popover({
  trigger,
  children,
  align = "center",
  sideOffset = 8,
  className,
}: PopoverProps) {
  return (
    <BasePopover.Root>
      <BasePopover.Trigger render={<span className="inline-flex">{trigger}</span>} />
      <BasePopover.Portal>
        <BasePopover.Positioner align={align} sideOffset={sideOffset} className="z-50">
          <BasePopover.Popup
            className={cn(
              "prism-surface-elevated prism-specular-card w-72 rounded-[var(--prism-radius-lg)] p-4 text-sm text-[var(--prism-fg)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]",
              className,
            )}
          >
            {children}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
