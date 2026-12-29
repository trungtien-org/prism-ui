"use client";
/**
 * @registry
 * name="collapsible"
 * type="ui"
 * title="Collapsible"
 * description="Accessible optical disclosure container built on @base-ui/react/collapsible with specular rim and smooth chevron transition."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { ChevronDownIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface CollapsibleProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Collapsible({
  open,
  defaultOpen = false,
  onOpenChange,
  title,
  subtitle,
  badge,
  children,
  className,
}: CollapsibleProps) {
  const { playSound } = usePrism();
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isOpen = open ?? internalOpen;

  const handleOpenChange = (next: boolean) => {
    setInternalOpen(next);
    playSound(next ? "open" : "close");
    onOpenChange?.(next);
  };

  return (
    <BaseCollapsible.Root
      open={isOpen}
      onOpenChange={handleOpenChange}
      className={cn("prism-surface rounded-[var(--prism-radius-lg)]", className)}
    >
      <BaseCollapsible.Trigger className="prism-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--prism-radius-lg)] px-4 py-3 text-left transition-colors hover:bg-[var(--prism-surface-subtle)]">
        <div className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2 text-sm font-semibold text-[var(--prism-fg)]">
            {title}
            {badge}
          </span>
          {subtitle ? (
            <span className="text-xs text-[var(--prism-muted)]">{subtitle}</span>
          ) : null}
        </div>
        <ChevronDownIcon
          size={16}
          className={cn(
            "shrink-0 text-[var(--prism-muted)] transition-transform duration-200",
            isOpen && "rotate-180 text-[var(--prism-accent)]",
          )}
        />
      </BaseCollapsible.Trigger>
      <BaseCollapsible.Panel className="border-t border-[var(--prism-border)] px-4 py-3.5 text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
        {children}
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  );
}
