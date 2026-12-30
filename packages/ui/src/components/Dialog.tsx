"use client";
/**
 * @registry
 * name="dialog"
 * type="ui"
 * title="Dialog"
 * description="Floating optical modal dialog with frosted backdrop and specular elevation built on @base-ui/react/dialog."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { CloseIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
  className,
}: DialogProps) {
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
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md transition-opacity" />
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4">
          <BaseDialog.Popup
            className={cn(
              "prism-surface-elevated prism-specular-card prism-popup-surface prism-focus-ring pointer-events-auto relative w-[min(92vw,520px)] rounded-[var(--prism-radius-xl)] p-6",
              className,
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <BaseDialog.Title className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
                  {title}
                </BaseDialog.Title>
                {description ? (
                  <BaseDialog.Description className="text-sm leading-relaxed text-[var(--prism-muted)]">
                    {description}
                  </BaseDialog.Description>
                ) : null}
              </div>
              <BaseDialog.Close
                aria-label="Close dialog"
                className="prism-focus-ring prism-press-chip prism-touch-target inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] text-[var(--prism-muted)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]"
              >
                <CloseIcon size={15} />
              </BaseDialog.Close>
            </div>
            <div className="mt-4 text-sm text-[var(--prism-fg-secondary)]">{children}</div>
            {footer ? (
              <div className="mt-6 flex items-center justify-end gap-2.5">{footer}</div>
            ) : null}
          </BaseDialog.Popup>
        </div>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
