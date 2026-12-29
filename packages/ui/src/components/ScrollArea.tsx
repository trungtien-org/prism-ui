"use client";
/**
 * @registry
 * name="scroll-area"
 * type="ui"
 * title="ScrollArea"
 * description="Accessible optical scroll container built on @base-ui/react/scroll-area."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "../lib/cn";

export interface ScrollAreaProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollArea({ children, className }: ScrollAreaProps) {
  return (
    <BaseScrollArea.Root className={cn("relative overflow-hidden", className)}>
      <BaseScrollArea.Viewport className="h-full w-full overscroll-contain">
        {children}
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar
        orientation="vertical"
        className="flex w-2 touch-none select-none p-0.5 transition-opacity"
      >
        <BaseScrollArea.Thumb className="w-full rounded-full bg-[var(--prism-border-strong)]" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  );
}
