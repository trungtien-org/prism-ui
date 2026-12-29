"use client";
/**
 * @registry
 * name="date-picker"
 * type="ui"
 * title="DatePicker"
 * description="Optical date picker combining a recessed glass trigger, @base-ui/react popover, interactive Calendar, Today shortcut, and clear control."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { CalendarIcon, CloseIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Calendar } from "./Calendar";

export interface DatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  placeholder?: string;
  locale?: "en" | "vi";
  clearable?: boolean;
  className?: string;
}

function formatDate(date: Date, locale: "en" | "vi") {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  placeholder,
  locale = "en",
  clearable = true,
  className,
}: DatePickerProps) {
  const { playSound } = usePrism();
  const [internal, setInternal] = React.useState<Date | null>(defaultValue);
  const [open, setOpen] = React.useState(false);

  const selected = value !== undefined ? value : internal;

  const setDate = (next: Date | null) => {
    setInternal(next);
    onValueChange?.(next);
  };

  return (
    <BasePopover.Root open={open} onOpenChange={setOpen}>
      <div className={cn("relative inline-flex w-full max-w-xs items-center", className)}>
        <BasePopover.Trigger
          className="prism-inset prism-focus-ring flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--prism-radius-sm)] px-3.5 text-sm transition-colors hover:border-[var(--prism-border-strong)]"
        >
          <span className="flex items-center gap-2 truncate">
            <CalendarIcon size={15} className="shrink-0 text-[var(--prism-accent)]" />
            <span
              className={cn(
                selected ? "text-[var(--prism-fg)]" : "text-[var(--prism-muted)]",
              )}
            >
              {selected
                ? formatDate(selected, locale)
                : (placeholder ?? (locale === "vi" ? "Chọn ngày..." : "Pick a date..."))}
            </span>
          </span>
        </BasePopover.Trigger>

        {clearable && selected ? (
          <button
            type="button"
            aria-label="Clear date"
            onClick={(e) => {
              e.stopPropagation();
              playSound("soft");
              setDate(null);
            }}
            className="prism-focus-ring absolute right-2 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[var(--prism-muted)] hover:bg-[var(--prism-surface-subtle)] hover:text-[var(--prism-fg)]"
          >
            <CloseIcon size={13} />
          </button>
        ) : null}
      </div>

      <BasePopover.Portal>
        <BasePopover.Positioner align="start" sideOffset={8} className="z-50">
          <BasePopover.Popup className="outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]">
            <div className="flex flex-col gap-2">
              <Calendar
                selected={selected}
                locale={locale}
                onSelect={(d) => {
                  setDate(d);
                  setOpen(false);
                }}
              />
              <div className="prism-surface flex items-center justify-between rounded-[var(--prism-radius-md)] px-3 py-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    playSound("confirm");
                    setDate(new Date());
                    setOpen(false);
                  }}
                  className="cursor-pointer font-semibold text-[var(--prism-accent)] hover:underline"
                >
                  {locale === "vi" ? "Hôm nay" : "Today"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound("soft");
                    setDate(null);
                  }}
                  className="cursor-pointer text-[var(--prism-muted)] hover:text-[var(--prism-fg)]"
                >
                  {locale === "vi" ? "Xóa" : "Clear"}
                </button>
              </div>
            </div>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
