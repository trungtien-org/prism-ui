"use client";
/**
 * @registry
 * name="action-button"
 * type="ui"
 * title="ActionButton"
 * description="Stateful optical button transitioning smoothly across idle, loading, success, and error states with specular feedback and acoustic cues."
 */
import * as React from "react";
import { AlertCircleIcon, CheckIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Button, type ButtonProps } from "./Button";
import { Spinner } from "./Spinner";

export type ActionButtonStatus = "idle" | "loading" | "success" | "error";

export interface ActionButtonProps extends Omit<ButtonProps, "onClick"> {
  /** Controlled status; omit to let onAction Promise drive the lifecycle automatically */
  status?: ActionButtonStatus;
  /** Async handler automatically transitioning idle -> loading -> success/error -> idle */
  onAction?: () => void | Promise<void>;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  resetDelayMs?: number;
}

export function ActionButton({
  status: controlledStatus,
  onAction,
  onClick,
  loadingLabel = "Processing...",
  successLabel = "Completed",
  errorLabel = "Failed",
  resetDelayMs = 1600,
  variant = "primary",
  children,
  className,
  disabled,
  ...props
}: ActionButtonProps) {
  const { playSound } = usePrism();
  const [internalStatus, setInternalStatus] = React.useState<ActionButtonStatus>("idle");
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const status = controlledStatus ?? internalStatus;

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (!onAction || status === "loading") return;

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setInternalStatus("loading");
    playSound("tap");

    try {
      await onAction();
      setInternalStatus("success");
      playSound("confirm");
    } catch {
      setInternalStatus("error");
      playSound("error");
    } finally {
      timerRef.current = window.setTimeout(() => {
        setInternalStatus("idle");
      }, resetDelayMs);
    }
  };

  const resolvedVariant =
    status === "error" ? "danger" : status === "success" ? "glass" : variant;

  return (
    <Button
      variant={resolvedVariant}
      soundCue={false}
      disabled={disabled || status === "loading"}
      aria-busy={status === "loading"}
      onClick={handleClick}
      className={cn(
        "min-w-32 transition-[transform,opacity,background-color,border-color,box-shadow]",
        status === "success" &&
          "border-[var(--prism-success)] bg-[var(--prism-success-soft)] text-[var(--prism-success)]",
        className,
      )}
      {...props}
    >
      {status === "loading" ? (
        <>
          <Spinner size="xs" />
          <span>{loadingLabel}</span>
        </>
      ) : status === "success" ? (
        <>
          <CheckIcon size={15} />
          <span>{successLabel}</span>
        </>
      ) : status === "error" ? (
        <>
          <AlertCircleIcon size={15} />
          <span>{errorLabel}</span>
        </>
      ) : (
        children
      )}
    </Button>
  );
}
