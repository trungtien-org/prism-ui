"use client";
/**
 * @registry
 * name="app-shell"
 * type="block"
 * title="AppShell"
 * description="Spatial application shell featuring a collapsible frosted optical sidebar, floating topbar with search, and adaptable main workspace viewport."
 */
import * as React from "react";
import {
  GridIcon,
  HomeIcon,
  LayersIcon,
  MenuIcon,
  SearchIcon,
  SettingsIcon,
} from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export interface AppShellNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface AppShellProps {
  brand?: string;
  navItems?: readonly AppShellNavItem[];
  children?: React.ReactNode;
  className?: string;
}

const DEFAULT_NAV: readonly AppShellNavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "surfaces", label: "Materials", badge: "5" },
  { id: "components", label: "Components", badge: "101" },
  { id: "settings", label: "Light Rig" },
];

export function AppShell({
  brand = "Prism Workspace",
  navItems = DEFAULT_NAV,
  children,
  className,
}: AppShellProps) {
  const { playSound } = usePrism();
  const [collapsed, setCollapsed] = React.useState(false);
  const [activeId, setActiveId] = React.useState(navItems[0]?.id ?? "overview");

  const icons = [HomeIcon, LayersIcon, GridIcon, SettingsIcon];
  const activeItem = navItems.find((n) => n.id === activeId) ?? navItems[0];

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex min-h-72 overflow-hidden rounded-[var(--prism-radius-xl)]",
        className,
      )}
    >
      {/* Frosted Sidebar */}
      <aside
        className={cn(
          "flex shrink-0 flex-col gap-2 border-r border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] p-3 transition-[transform,opacity,background-color,border-color,box-shadow]",
          collapsed ? "w-16" : "w-48",
        )}
      >
        <div className="mb-1 flex items-center justify-between px-1">
          {!collapsed ? (
            <span className="prism-display truncate text-xs font-bold text-[var(--prism-fg)]">
              {brand}
            </span>
          ) : null}
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => {
              playSound("soft");
              setCollapsed((c) => !c);
            }}
            className="prism-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-muted)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]"
          >
            <MenuIcon size={14} />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {navItems.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playSound("tap");
                  setActiveId(item.id);
                }}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors",
                  active
                    ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                    : "text-[var(--prism-fg-secondary)] hover:bg-[var(--prism-surface-inset)]",
                )}
              >
                <span className="flex items-center gap-2 truncate">
                  <Icon size={14} className="shrink-0" />
                  {!collapsed ? <span className="truncate">{item.label}</span> : null}
                </span>
                {!collapsed && item.badge ? (
                  <span className="prism-mono text-[11px] opacity-75">{item.badge}</span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Chrome */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-[var(--prism-border)] px-4 py-2.5">
          <div className="prism-inset flex h-8 w-44 items-center gap-2 rounded-xl px-2.5 sm:w-56">
            <SearchIcon size={13} className="text-[var(--prism-muted)]" />
            <span className="text-xs text-[var(--prism-muted)]">Jump to view...</span>
          </div>
          <Badge variant="accent" dot>
            {activeItem?.label ?? "Active"}
          </Badge>
        </header>

        <div className="flex-1 p-4">
          {children ?? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="prism-inset rounded-2xl p-4">
                <p className="text-xs font-semibold text-[var(--prism-fg)]">
                  {activeItem?.label} Canvas
                </p>
                <p className="mt-1 text-xs text-[var(--prism-muted)]">
                  Adaptive frosted shell inheriting active Light Rig & material tokens.
                </p>
              </div>
              <div className="prism-inset rounded-2xl p-4">
                <p className="text-xs font-semibold text-[var(--prism-fg)]">
                  Spatial Depth
                </p>
                <p className="mt-1 text-xs text-[var(--prism-muted)]">
                  Toggle the sidebar button to test smooth width collapse.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
