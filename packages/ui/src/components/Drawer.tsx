"use client";
/**
 * @registry
 * name="drawer"
 * type="ui"
 * title="Drawer"
 * description="Slide-in frosted optical glass drawer from bottom or right edge with tactile grip handle, backdrop blur, and Escape dismissal."
 */
import * as React from "react";
import { CloseIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface DrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  side?: "bottom" | "right";
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Drawer({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  side = "bottom",
  title,
  description,
  children,
  footer,
  className,
}: DrawerProps) {
  const { playSound } = usePrism();
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isOpen = open !== undefined ? open : internalOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      setInternalOpen(next);
      playSound(next ? "open" : "close");
      onOpenChange?.(next);
    },
    [onOpenChange, playSound],
  );

  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, setOpen]);

  return (
    <>
      {trigger ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="prism-focus-ring inline-flex cursor-pointer border-0 bg-transparent p-0"
        >
          {trigger}
        </button>
      ) : null}

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close drawer backdrop"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 border-0 bg-black/45 p-0 backdrop-blur-md"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title ?? "Drawer"}
            className={cn(
              "prism-surface-elevated prism-specular-card fixed z-50 flex flex-col gap-4 p-6 shadow-[var(--prism-shadow-lg)]",
              side === "bottom"
                ? "inset-x-0 bottom-0 mx-auto max-h-[85vh] w-full max-w-2xl rounded-t-[28px]"
                : "inset-y-0 right-0 h-full w-[min(92vw,420px)] rounded-l-[28px]",
              className,
            )}
          >
            {side === "bottom" ? (
              <div className="mx-auto h-1.5 w-12 rounded-full bg-[var(--prism-border-strong)]" />
            ) : null}

            <div className="flex items-start justify-between gap-4">
              <div>
                {title ? (
                  <h3 className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
                    {title}
                  </h3>
                ) : null}
                {description ? (
                  <p className="mt-0.5 text-sm text-[var(--prism-muted)]">
                    {description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                aria-label="Close drawer"
                onClick={() => setOpen(false)}
                className="prism-focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] text-[var(--prism-muted)] hover:text-[var(--prism-fg)]"
              >
                <CloseIcon size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto text-sm text-[var(--prism-fg-secondary)]">
              {children}
            </div>

            {footer ? (
              <div className="flex items-center justify-end gap-2 border-t border-[var(--prism-border)] pt-4">
                {footer}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
