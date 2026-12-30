"use client";
/**
 * @registry
 * name="checkbox"
 * type="ui"
 * title="Checkbox"
 * description="Accessible tactile checkbox built on @base-ui/react/checkbox."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  className?: string;
  id?: string;
}

export function Checkbox({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  label,
  description,
  className,
  id,
}: CheckboxProps) {
  const { playSound } = usePrism();
  const autoId = React.useId();
  const controlId = id ?? autoId;

  const box = (
    <BaseCheckbox.Root
      id={controlId}
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      onCheckedChange={(val) => {
        playSound("tap");
        onCheckedChange?.(val);
      }}
      className={cn(
        "prism-focus-ring prism-press-chip inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--prism-border-strong)] bg-[var(--prism-surface-inset)] text-[var(--prism-accent-fg)] transition-[transform,opacity,background-color,border-color,box-shadow] duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] active:scale-[0.94]",
        "data-[checked]:bg-[var(--prism-accent)] data-[checked]:border-transparent data-[checked]:shadow-[0_2px_10px_var(--prism-accent-glow)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className,
      )}
    >
      <BaseCheckbox.Indicator className="flex items-center justify-center">
        <CheckIcon size={13} strokeWidth={2.4} />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );

  if (!label && !description) return box;

  return (
    <div className="flex items-start gap-2.5">
      <div className="pt-0.5">{box}</div>
      <label htmlFor={controlId} className="flex flex-col gap-0.5 cursor-pointer select-none">
        {label ? (
          <span className="text-sm font-medium text-[var(--prism-fg)]">{label}</span>
        ) : null}
        {description ? (
          <span className="text-xs leading-relaxed text-[var(--prism-muted)]">
            {description}
          </span>
        ) : null}
      </label>
    </div>
  );
}
