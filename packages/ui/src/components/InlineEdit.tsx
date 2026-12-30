"use client";
/**
 * @registry
 * name="inline-edit"
 * type="ui"
 * title="InlineEdit"
 * description="Zero-layout-shift inline editable text control with matching view/edit geometry, Enter save, Escape cancel, and polite announcement."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface InlineEditProps {
  value?: string;
  defaultValue?: string;
  onSave?: (nextValue: string) => void;
  onCancel?: () => void;
  placeholder?: string;
  ariaLabel?: string;
  emptyText?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-8 px-2 text-base sm:text-sm",
  md: "h-10 px-3 text-base sm:text-sm",
  lg: "h-11 px-3 text-base font-semibold",
} as const;

export function InlineEdit({
  value: controlledValue,
  defaultValue = "",
  onSave,
  onCancel,
  placeholder = "Enter value...",
  ariaLabel = "Edit value",
  emptyText = "Click to edit",
  size = "md",
  disabled = false,
  className,
}: InlineEditProps) {
  const { playSound } = usePrism();
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const currentValue = controlledValue ?? internalValue;
  const [draft, setDraft] = React.useState(currentValue);
  const [editing, setEditing] = React.useState(false);
  const [announced, setAnnounced] = React.useState("");

  const buttonRef = React.useRef<HTMLButtonElement | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const cancellingRef = React.useRef(false);

  React.useEffect(() => {
    if (!editing) {
      setDraft(currentValue);
    }
  }, [currentValue, editing]);

  const startEditing = () => {
    if (disabled) return;
    cancellingRef.current = false;
    setDraft(currentValue);
    setEditing(true);
    playSound("soft");
    if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      });
    } else {
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 0);
    }
  };

  const commit = React.useCallback(() => {
    if (cancellingRef.current) {
      cancellingRef.current = false;
      return;
    }
    const trimmed = draft.trim();
    setEditing(false);
    if (trimmed !== currentValue) {
      if (controlledValue === undefined) {
        setInternalValue(trimmed);
      }
      onSave?.(trimmed);
      playSound("confirm");
      setAnnounced(`Saved ${trimmed || "empty value"}`);
    }
  }, [controlledValue, currentValue, draft, onSave, playSound]);

  const cancel = React.useCallback(() => {
    cancellingRef.current = true;
    setDraft(currentValue);
    setEditing(false);
    onCancel?.();
    playSound("soft");
    if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(() => {
        buttonRef.current?.focus();
      });
    }
  }, [currentValue, onCancel, playSound]);

  return (
    <div className={cn("relative inline-flex max-w-full min-w-0 items-center", className)}>
      {editing ? (
        <input
          ref={inputRef}
          type="text"
          value={draft}
          placeholder={placeholder}
          aria-label={ariaLabel}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commit();
            } else if (e.key === "Escape") {
              e.preventDefault();
              cancel();
            }
          }}
          className={cn(
            "prism-input prism-inset prism-focus-ring w-full min-w-[8rem] border border-[var(--prism-border-strong)] font-medium leading-snug text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)]",
            SIZE_CLASSES[size],
          )}
        />
      ) : (
        <button
          ref={buttonRef}
          type="button"
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={startEditing}
          className={cn(
            "prism-press-none prism-focus-ring inline-flex max-w-full min-w-0 cursor-text items-center gap-2 rounded-[var(--prism-radius-sm)] border border-transparent bg-transparent text-left font-medium leading-snug text-[var(--prism-fg)] transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--prism-border)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--prism-surface-subtle)] disabled:cursor-not-allowed disabled:opacity-50",
            SIZE_CLASSES[size],
          )}
        >
          <span
            className={cn(
              "truncate",
              !currentValue && "italic text-[var(--prism-muted)]",
            )}
          >
            {currentValue || emptyText}
          </span>
          <svg
            aria-hidden="true"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0 text-[var(--prism-muted)] opacity-70"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>
      )}
      <span className="sr-only" aria-live="polite">
        {announced}
      </span>
    </div>
  );
}
