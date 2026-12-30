"use client";
/**
 * @registry
 * name="tabs"
 * type="ui"
 * title="Tabs"
 * description="Segmented optical glass tabs built on @base-ui/react/tabs."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface TabsProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  children,
  className,
}: TabsProps) {
  const { playSound } = usePrism();
  return (
    <BaseTabs.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        playSound("soft");
        onValueChange?.(String(next));
      }}
      className={cn("flex flex-col gap-4", className)}
    >
      {children}
    </BaseTabs.Root>
  );
}

export function TabsList({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <BaseTabs.List
      className={cn(
        "prism-well inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-[var(--prism-radius-md)] p-1",
        className,
      )}
    >
      {children}
    </BaseTabs.List>
  );
}

export function TabsTrigger({
  value,
  disabled,
  className,
  children,
}: {
  value: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <BaseTabs.Tab
      value={value}
      disabled={disabled}
      className={cn(
        "prism-press-none prism-focus-ring inline-flex cursor-pointer items-center gap-2 rounded-[var(--prism-radius-inner-sm)] px-3.5 py-1.5 text-sm font-medium text-[var(--prism-muted)] transition-[opacity,background-color,color,border-color,box-shadow] duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)]",
        "[@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]",
        "data-[active]:bg-[var(--prism-surface-elevated)] data-[active]:text-[var(--prism-fg)] data-[active]:shadow-[var(--prism-shadow-sm)]",
        "aria-[selected=true]:bg-[var(--prism-surface-elevated)] aria-[selected=true]:text-[var(--prism-fg)] aria-[selected=true]:shadow-[var(--prism-shadow-sm)]",
        "disabled:pointer-events-none disabled:opacity-45",
        className,
      )}
    >
      {children}
    </BaseTabs.Tab>
  );
}

export function TabsContent({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <BaseTabs.Panel value={value} className={cn("outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]", className)}>
      {children}
    </BaseTabs.Panel>
  );
}
