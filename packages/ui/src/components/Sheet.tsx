"use client";
/**
 * @registry
 * name="sheet"
 * type="ui"
 * title="Sheet"
 * description="Slide-over optical glass drawer sheet built on @base-ui/react/dialog."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { CloseIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "right" | "left";
  trigger?: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function Sheet({
  open,
  defaultOpen,
  onOpenChange,
  side = "right",
  trigger,
  title,
  description,
  children,
  className,
}: SheetProps) {
  const { playSound } = usePrism();
  return (
    <BaseDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        playSound(next ? "open" : "close");
        onOpenChange?.(next);
      }}
    >
      {trigger ? <BaseDialog.Trigger render={<span className="inline-flex">{trigger}</span>} /> : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm" />
        <BaseDialog.Popup
          className={cn(
            "prism-surface-elevated fixed top-3 bottom-3 z-50 flex w-[min(92vw,420px)] flex-col rounded-[var(--prism-radius-xl)] p-6 outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]",
            side === "right" ? "right-3" : "left-3",
            className,
          )}
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--prism-border)]">
            <div className="flex flex-col gap-1">
              <BaseDialog.Title className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
                {title}
              </BaseDialog.Title>
              {description ? (
                <BaseDialog.Description className="text-xs leading-relaxed text-[var(--prism-muted)]">
                  {description}
                </BaseDialog.Description>
              ) : null}
            </div>
            <BaseDialog.Close
              aria-label="Close sheet"
              className="prism-focus-ring inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] text-[var(--prism-muted)] hover:text-[var(--prism-fg)]"
            >
              <CloseIcon size={15} />
            </BaseDialog.Close>
          </div>
          <div className="mt-4 flex-1 overflow-y-auto text-sm text-[var(--prism-fg-secondary)]">
            {children}
          </div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
