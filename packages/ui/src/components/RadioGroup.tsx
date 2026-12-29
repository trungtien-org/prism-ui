"use client";
/**
 * @registry
 * name="radio-group"
 * type="ui"
 * title="RadioGroup"
 * description="Accessible optical radio group built on @base-ui/react/radio-group and @base-ui/react/radio."
 * dependencies="@base-ui/react"
 */
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio } from "@base-ui/react/radio";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: readonly RadioOption[];
  orientation?: "vertical" | "horizontal";
  className?: string;
  name?: string;
}

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  options,
  orientation = "vertical",
  className,
  name,
}: RadioGroupProps) {
  const { playSound } = usePrism();
  return (
    <BaseRadioGroup
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        playSound("tap");
        onValueChange?.(String(next));
      }}
      className={cn(
        "flex gap-2.5",
        orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
        className,
      )}
    >
      {options.map((opt) => (
        <label
          key={opt.value}
          className={cn(
            "prism-interactive flex cursor-pointer items-start gap-3 rounded-[var(--prism-radius-sm)] border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-3.5 py-2.5",
            opt.disabled && "cursor-not-allowed opacity-45",
          )}
        >
          <Radio.Root
            value={opt.value}
            disabled={opt.disabled}
            className="prism-focus-ring mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-[var(--prism-border-strong)] bg-[var(--prism-surface-inset)] data-[checked]:border-[var(--prism-accent)]"
          >
            <Radio.Indicator className="h-2.5 w-2.5 rounded-full bg-[var(--prism-accent)] shadow-[0_0_8px_var(--prism-accent-glow)]" />
          </Radio.Root>
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-[var(--prism-fg)]">{opt.label}</span>
            {opt.description ? (
              <span className="text-xs leading-relaxed text-[var(--prism-muted)]">
                {opt.description}
              </span>
            ) : null}
          </span>
        </label>
      ))}
    </BaseRadioGroup>
  );
}
