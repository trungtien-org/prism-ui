"use client";
/**
 * @registry
 * name="ceramic-toggle"
 * type="ui"
 * title="CeramicToggle"
 * description="Signature tactile ceramic/glass physical rocker toggle with high-contrast thumb across all 10 material x mode pairs and acoustic cue."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface CeramicToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  ariaLabel?: string;
  description?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  id?: string;
}

export function CeramicToggle({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  label,
  ariaLabel,
  description,
  size = "md",
  className,
  id,
}: CeramicToggleProps) {
  const { playSound } = usePrism();
  const autoId = React.useId();
  const controlId = id ?? autoId;

  const trackSize =
    size === "sm" ? "h-6 w-11" : size === "lg" ? "h-8 w-15" : "h-7 w-13";
  const thumbSize =
    size === "sm"
      ? "h-4.5 w-4.5 data-[checked]:translate-x-5"
      : size === "lg"
        ? "h-6.5 w-6.5 data-[checked]:translate-x-7"
        : "h-5.5 w-5.5 data-[checked]:translate-x-6";

  const control = (
    <BaseSwitch.Root
      id={controlId}
      aria-label={ariaLabel ?? label ?? "Toggle switch"}
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      onCheckedChange={(val) => {
        playSound("ceramic");
        onCheckedChange?.(val);
      }}
      className={cn(
        "prism-focus-ring relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-[var(--prism-border-strong)] p-0.5 transition-[background-color,border-color,box-shadow] duration-200",
        "bg-[var(--prism-surface-inset)] shadow-[inset_0_2px_4px_var(--prism-inner-shadow)]",
        "data-[checked]:bg-[var(--prism-accent)] data-[checked]:border-transparent data-[checked]:shadow-[0_0_16px_var(--prism-accent-glow),inset_0_1px_1px_rgba(255,255,255,0.28)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        trackSize,
        className,
      )}
    >
      <BaseSwitch.Thumb
        className={cn(
          "pointer-events-none block rounded-full bg-[var(--prism-surface-elevated)] border border-[var(--prism-border-strong)] transition-[transform,background-color,border-color] duration-200 ease-[var(--prism-ease-tactile)]",
          "data-[checked]:bg-[var(--prism-accent-fg)] data-[checked]:border-transparent",
          "shadow-[0_2px_6px_rgba(0,0,0,0.28)]",
          thumbSize,
        )}
      />
    </BaseSwitch.Root>
  );

  if (!label && !description) return control;

  return (
    <div className="flex items-center justify-between gap-4">
      <label htmlFor={controlId} className="flex flex-col gap-0.5 cursor-pointer">
        {label ? (
          <span className="text-sm font-medium text-[var(--prism-fg)]">{label}</span>
        ) : null}
        {description ? (
          <span className="text-xs leading-relaxed text-[var(--prism-muted)]">
            {description}
          </span>
        ) : null}
      </label>
      {control}
    </div>
  );
}
