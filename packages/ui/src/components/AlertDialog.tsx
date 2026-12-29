"use client";
/**
 * @registry
 * name="alert-dialog"
 * type="ui"
 * title="AlertDialog"
 * description="Accessible modal confirmation and alert dialog built on @base-ui/react/alert-dialog with semantic optical tones and acoustic feedback."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { AlertCircleIcon, InfoIcon, ShieldIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Button } from "./Button";

export type AlertDialogTone = "default" | "info" | "warning" | "danger";

export interface AlertDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  tone?: AlertDialogTone;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  className?: string;
}

const TONE_BADGE: Record<AlertDialogTone, string> = {
  default: "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]",
  info: "bg-[var(--prism-info-soft)] text-[var(--prism-info)]",
  warning: "bg-[var(--prism-warning-soft)] text-[var(--prism-warning)]",
  danger: "bg-[var(--prism-danger-soft)] text-[var(--prism-danger)]",
};

export function AlertDialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  tone = "default",
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  className,
}: AlertDialogProps) {
  const { playSound } = usePrism();
  const Icon =
    tone === "danger" || tone === "warning"
      ? AlertCircleIcon
      : tone === "info"
        ? InfoIcon
        : ShieldIcon;

  return (
    <BaseAlertDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        playSound(next ? "open" : "close");
        onOpenChange?.(next);
      }}
    >
      {trigger ? (
        <BaseAlertDialog.Trigger render={<span className="inline-flex">{trigger}</span>} />
      ) : null}
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md transition-opacity" />
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4">
          <BaseAlertDialog.Popup
            className={cn(
              "prism-surface-elevated prism-specular-card prism-focus-ring pointer-events-auto relative w-[min(92vw,460px)] rounded-[var(--prism-radius-xl)] p-6",
              className,
            )}
          >
            <div className="flex items-start gap-3.5">
              <span
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--prism-border)]",
                  TONE_BADGE[tone],
                )}
              >
                <Icon size={18} />
              </span>
              <div className="flex flex-col gap-1.5">
                <BaseAlertDialog.Title className="prism-display text-base font-semibold text-[var(--prism-fg)]">
                  {title}
                </BaseAlertDialog.Title>
                <BaseAlertDialog.Description className="text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
                  {description}
                </BaseAlertDialog.Description>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <BaseAlertDialog.Close
                render={
                  <Button
                    variant="glass"
                    size="sm"
                    onClick={() => {
                      onCancel?.();
                    }}
                  >
                    {cancelLabel}
                  </Button>
                }
              />
              <BaseAlertDialog.Close
                render={
                  <Button
                    variant={tone === "danger" ? "danger" : "primary"}
                    size="sm"
                    onClick={() => {
                      playSound("confirm");
                      onConfirm?.();
                    }}
                  >
                    {confirmLabel}
                  </Button>
                }
              />
            </div>
          </BaseAlertDialog.Popup>
        </div>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
}
