"use client";
/**
 * @registry
 * name="calendar"
 * type="ui"
 * title="Calendar"
 * description="Optical glass and matte ceramic month calendar supporting single or date-range selection, event indicators, and EN/VI localization."
 */
import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface CalendarDateRange {
  from: Date | null;
  to: Date | null;
}

export interface CalendarProps {
  mode?: "single" | "range";
  selected?: Date | null;
  onSelect?: (date: Date) => void;
  range?: CalendarDateRange;
  onRangeChange?: (range: CalendarDateRange) => void;
  locale?: "en" | "vi";
  eventDates?: readonly string[];
  className?: string;
}

const WEEKDAYS_EN = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const WEEKDAYS_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_VI = [
  "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
  "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12",
];

function toDateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isSameDay(a: Date | null | undefined, b: Date | null | undefined) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function Calendar({
  mode = "single",
  selected,
  onSelect,
  range,
  onRangeChange,
  locale = "en",
  eventDates = [],
  className,
}: CalendarProps) {
  const { playSound } = usePrism();
  const initialDate = selected ?? range?.from ?? new Date();
  const [viewYear, setViewYear] = React.useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(initialDate.getMonth());
  const [internalSelected, setInternalSelected] = React.useState<Date | null>(
    selected ?? new Date(),
  );
  const [internalRange, setInternalRange] = React.useState<CalendarDateRange>(
    range ?? { from: null, to: null },
  );

  const activeSelected = selected !== undefined ? selected : internalSelected;
  const activeRange = range !== undefined ? range : internalRange;
  const eventSet = React.useMemo(() => new Set(eventDates), [eventDates]);
  const today = React.useMemo(() => new Date(), []);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: Array<Date | null> = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(viewYear, viewMonth, d));

  const shiftMonth = (delta: number) => {
    playSound("tick");
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const handleDayClick = (day: Date) => {
    playSound("tap");
    if (mode === "single") {
      setInternalSelected(day);
      onSelect?.(day);
      return;
    }

    let nextRange: CalendarDateRange;
    if (!activeRange.from || (activeRange.from && activeRange.to)) {
      nextRange = { from: day, to: null };
    } else if (day.getTime() < activeRange.from.getTime()) {
      nextRange = { from: day, to: activeRange.from };
    } else {
      nextRange = { from: activeRange.from, to: day };
    }
    setInternalRange(nextRange);
    onRangeChange?.(nextRange);
  };

  const weekdays = locale === "vi" ? WEEKDAYS_VI : WEEKDAYS_EN;
  const monthLabel =
    locale === "vi"
      ? `${MONTHS_VI[viewMonth]}, ${viewYear}`
      : `${MONTHS_EN[viewMonth]} ${viewYear}`;

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card w-full max-w-[310px] rounded-[var(--prism-radius-lg)] p-4",
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => shiftMonth(-1)}
          className="prism-focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] text-[var(--prism-fg)] hover:border-[var(--prism-border-strong)]"
        >
          <ChevronLeftIcon size={15} />
        </button>
        <span className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
          {monthLabel}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => shiftMonth(1)}
          className="prism-focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] text-[var(--prism-fg)] hover:border-[var(--prism-border-strong)]"
        >
          <ChevronRightIcon size={15} />
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 gap-1 text-center">
        {weekdays.map((wd) => (
          <span
            key={wd}
            className="py-1 text-[11px] font-semibold text-[var(--prism-muted)]"
          >
            {wd}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (!day) {
            return <span key={`empty-${idx}`} className="h-9 w-9" />;
          }
          const key = toDateKey(day);
          const isToday = isSameDay(day, today);
          const isSelectedSingle = mode === "single" && isSameDay(day, activeSelected);
          const isRangeEdge =
            mode === "range" &&
            (isSameDay(day, activeRange.from) || isSameDay(day, activeRange.to));
          const isInRange =
            mode === "range" &&
            activeRange.from &&
            activeRange.to &&
            day.getTime() > activeRange.from.getTime() &&
            day.getTime() < activeRange.to.getTime();
          const hasEvent = eventSet.has(key);

          return (
            <button
              key={key}
              type="button"
              onClick={() => handleDayClick(day)}
              aria-pressed={isSelectedSingle || isRangeEdge}
              className={cn(
                "prism-focus-ring relative flex h-9 w-9 cursor-pointer flex-col items-center justify-center rounded-xl text-xs font-medium transition-[transform,opacity,background-color,border-color,box-shadow]",
                isSelectedSingle || isRangeEdge
                  ? "bg-[var(--prism-accent)] font-semibold text-[var(--prism-accent-fg)] shadow-[0_4px_14px_-2px_var(--prism-accent-glow)]"
                  : isInRange
                    ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                    : "text-[var(--prism-fg)] hover:bg-[var(--prism-surface-inset)]",
                isToday &&
                  !isSelectedSingle &&
                  !isRangeEdge &&
                  "border border-[var(--prism-accent)]/60 font-semibold",
              )}
            >
              <span className="prism-mono">{day.getDate()}</span>
              {hasEvent ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-1 h-1 w-1 rounded-full",
                    isSelectedSingle || isRangeEdge
                      ? "bg-[var(--prism-accent-fg)]"
                      : "bg-[var(--prism-accent)]",
                  )}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
