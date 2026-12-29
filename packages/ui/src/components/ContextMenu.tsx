"use client";
/**
 * @registry
 * name="context-menu"
 * type="ui"
 * title="ContextMenu"
 * description="Right-click frosted optical context menu with pointer coordinates, keyboard shortcuts, separators, checkboxes, and destructive items."
 */
import * as React from "react";
import { CheckIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface ContextMenuItem {
  id: string;
  label: string;
  shortcut?: string;
  checked?: boolean;
  danger?: boolean;
  separatorBefore?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  items: readonly ContextMenuItem[];
  children: React.ReactNode;
  className?: string;
}

export function ContextMenu({ items, children, className }: ContextMenuProps) {
  const { playSound } = usePrism();
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const menuRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!pos) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent) {
        if (e.key === "Escape") setPos(null);
        return;
      }
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setPos(null);
      }
    };
    window.addEventListener("mousedown", close);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("mousedown", close);
      window.removeEventListener("keydown", close);
    };
  }, [pos]);

  const handleContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    playSound("open");
    const maxX = typeof window !== "undefined" ? window.innerWidth - 230 : e.clientX;
    const maxY = typeof window !== "undefined" ? window.innerHeight - 240 : e.clientY;
    setPos({
      x: Math.max(12, Math.min(e.clientX, maxX)),
      y: Math.max(12, Math.min(e.clientY, maxY)),
    });
  };

  return (
    <div onContextMenu={handleContextMenu} className={cn("relative", className)}>
      {children}

      {pos ? (
        <div
          ref={menuRef}
          role="menu"
          style={{ left: pos.x, top: pos.y }}
          className="prism-surface-elevated prism-specular-card fixed z-50 min-w-52 rounded-[var(--prism-radius-md)] p-1.5 shadow-[var(--prism-shadow-lg)]"
        >
          {items.map((item) => (
            <React.Fragment key={item.id}>
              {item.separatorBefore ? (
                <div className="my-1 h-px bg-[var(--prism-border)]" />
              ) : null}
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  playSound("tap");
                  item.onSelect?.();
                  setPos(null);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-4 rounded-[var(--prism-radius-xs)] px-2.5 py-2 text-left text-xs font-medium transition-colors",
                  item.danger
                    ? "text-[var(--prism-danger)] hover:bg-[var(--prism-danger-soft)]"
                    : "text-[var(--prism-fg)] hover:bg-[var(--prism-accent-soft)] hover:text-[var(--prism-accent)]",
                )}
              >
                <span className="flex items-center gap-2">
                  {item.checked !== undefined ? (
                    <span className="inline-flex h-3.5 w-3.5 items-center justify-center">
                      {item.checked ? <CheckIcon size={12} /> : null}
                    </span>
                  ) : null}
                  <span>{item.label}</span>
                </span>
                {item.shortcut ? (
                  <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
                    {item.shortcut}
                  </span>
                ) : null}
              </button>
            </React.Fragment>
          ))}
        </div>
      ) : null}
    </div>
  );
}
