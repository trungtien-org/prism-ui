"use client";
/**
 * @registry
 * name="separator"
 * type="ui"
 * title="Separator"
 * description="Precision hairline specular divider built on @base-ui/react/separator."
 * dependencies="@base-ui/react"
 */
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { cn } from "../lib/cn";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function Separator({
  orientation = "horizontal",
  className,
}: SeparatorProps) {
  return (
    <BaseSeparator
      orientation={orientation}
      className={cn(
        "shrink-0 bg-[var(--prism-border)]",
        orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch",
        className,
      )}
    />
  );
}
