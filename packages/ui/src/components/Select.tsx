"use client";
/**
 * @registry
 * name="select"
 * type="ui"
 * title="Select"
 * description="Translucent optical select dropdown built on @base-ui/react/select."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function Select({
  value,
  defaultValue,
  onValueChange,
  options,
  placeholder = "Select an option",
  disabled,
  className,
  ariaLabel,
}: SelectProps) {
  const { playSound } = usePrism();
  const labelMap = React.useMemo(
    () => new Map(options.map((opt) => [opt.value, opt.label])),
    [options],
  );

  return (
    <BaseSelect.Root
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={(next) => {
        if (next != null) {
          playSound("tap");
          onValueChange?.(String(next));
        }
      }}
    >
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        className={cn(
          "prism-inset prism-focus-ring inline-flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--prism-radius-sm)] px-3.5 text-base sm:text-sm text-[var(--prism-fg)] transition-colors [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--prism-border-strong)] disabled:cursor-not-allowed disabled:opacity-45",
          className,
        )}
      >
        <BaseSelect.Value>
          {(val) =>
            val ? (labelMap.get(String(val)) ?? String(val)) : (
              <span className="text-[var(--prism-muted)]">{placeholder}</span>
            )
          }
        </BaseSelect.Value>
        <BaseSelect.Icon className="text-[var(--prism-muted)]">
          <ChevronDownIcon size={15} />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={6} className="z-50">
          <BaseSelect.Popup className="prism-surface-elevated min-w-[var(--anchor-width)] rounded-[var(--prism-radius-md)] p-1.5 shadow-[var(--prism-shadow-lg)]">
            {options.map((opt) => (
              <BaseSelect.Item
                key={opt.value}
                value={opt.value}
                disabled={opt.disabled}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-[var(--prism-radius-xs)] px-3 py-2 text-sm text-[var(--prism-fg)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)] transition-colors data-[highlighted]:bg-[var(--prism-accent-soft)] data-[highlighted]:text-[var(--prism-accent)] data-[disabled]:opacity-40"
              >
                <BaseSelect.ItemText>{opt.label}</BaseSelect.ItemText>
                <BaseSelect.ItemIndicator>
                  <CheckIcon size={14} />
                </BaseSelect.ItemIndicator>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
