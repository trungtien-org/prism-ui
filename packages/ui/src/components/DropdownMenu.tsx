"use client";
/**
 * @registry
 * name="dropdown-menu"
 * type="ui"
 * title="DropdownMenu"
 * description="Optical contextual dropdown menu built on @base-ui/react/menu."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface DropdownMenuItem {
  id: string;
  label: string;
  shortcut?: string;
  icon?: React.ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface DropdownMenuProps {
  trigger: React.ReactNode;
  items: readonly DropdownMenuItem[];
  align?: "start" | "center" | "end";
  className?: string;
}

export function DropdownMenu({
  trigger,
  items,
  align = "end",
  className,
}: DropdownMenuProps) {
  const { playSound } = usePrism();
  return (
    <Menu.Root>
      <Menu.Trigger render={<span className="inline-flex">{trigger}</span>} />
      <Menu.Portal>
        <Menu.Positioner align={align} sideOffset={8} className="z-50">
          <Menu.Popup
            className={cn(
              "prism-surface-elevated min-w-48 rounded-[var(--prism-radius-md)] p-1.5 shadow-[var(--prism-shadow-lg)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]",
              className,
            )}
          >
            {items.map((item) => (
              <Menu.Item
                key={item.id}
                disabled={item.disabled}
                onClick={() => {
                  playSound("tap");
                  item.onSelect?.();
                }}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 rounded-[var(--prism-radius-xs)] px-2.5 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)] transition-colors",
                  item.danger
                    ? "text-[var(--prism-danger)] data-[highlighted]:bg-[var(--prism-danger-soft)]"
                    : "text-[var(--prism-fg)] data-[highlighted]:bg-[var(--prism-accent-soft)] data-[highlighted]:text-[var(--prism-accent)]",
                  "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
                )}
              >
                <span className="flex items-center gap-2">
                  {item.icon ? <span className="opacity-80">{item.icon}</span> : null}
                  <span>{item.label}</span>
                </span>
                {item.shortcut ? (
                  <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
                    {item.shortcut}
                  </span>
                ) : null}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
