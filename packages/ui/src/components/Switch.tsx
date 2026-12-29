"use client";
/**
 * @registry
 * name="switch"
 * type="ui"
 * title="Switch"
 * description="Accessible optical toggle switch built on @base-ui/react/switch with calibrated light/dark/obsidian checked state contrast."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
  id?: string;
}

export function Switch({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  label,
  className,
  id,
}: SwitchProps) {
  const { playSound } = usePrism();
  const autoId = React.useId();
  const switchId = id ?? autoId;

  const root = (
    <BaseSwitch.Root
      id={switchId}
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      onCheckedChange={(value) => {
        playSound("toggle");
        onCheckedChange?.(value);
      }}
      className={cn(
        "prism-focus-ring inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-[var(--prism-border-strong)] bg-[var(--prism-surface-inset)] p-0.5 transition-colors",
        "data-[checked]:bg-[var(--prism-accent)] data-[checked]:border-transparent",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className,
      )}
    >
      <BaseSwitch.Thumb className="pointer-events-none block h-4.5 w-4.5 rounded-full border border-[var(--prism-border-strong)] bg-[var(--prism-surface-elevated)] shadow-sm transition-[transform,background-color] duration-200 ease-[var(--prism-ease-spring)] data-[checked]:translate-x-5 data-[checked]:border-transparent data-[checked]:bg-[var(--prism-accent-fg)]" />
    </BaseSwitch.Root>
  );

  if (!label) return root;
  return (
    <div className="inline-flex items-center gap-2.5">
      {root}
      <label
        htmlFor={switchId}
        className="text-sm font-medium text-[var(--prism-fg)] cursor-pointer select-none"
      >
        {label}
      </label>
    </div>
  );
}
