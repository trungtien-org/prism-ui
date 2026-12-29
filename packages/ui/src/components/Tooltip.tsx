"use client";
/**
 * @registry
 * name="tooltip"
 * type="ui"
 * title="Tooltip"
 * description="Lightweight translucent tooltip built on @base-ui/react/tooltip."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cn } from "../lib/cn";

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
}

export function Tooltip({
  content,
  children,
  side = "top",
  className,
}: TooltipProps) {
  return (
    <BaseTooltip.Provider delay={180}>
      <BaseTooltip.Root>
        <BaseTooltip.Trigger render={<span className="inline-flex">{children}</span>} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner side={side} sideOffset={8} className="z-50">
            <BaseTooltip.Popup
              className={cn(
                "prism-surface-elevated rounded-[var(--prism-radius-xs)] px-2.5 py-1.5 text-xs font-medium text-[var(--prism-fg)] shadow-[var(--prism-shadow-md)]",
                className,
              )}
            >
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}
