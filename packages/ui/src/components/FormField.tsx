"use client";
/**
 * @registry
 * name="form-field"
 * type="ui"
 * title="FormField"
 * description="Production form field wrapper with accessible ARIA error/description wiring plus PasswordInput, SearchInput, and stepper NumberInput."
 */
import * as React from "react";
import {
  CloseIcon,
  EyeIcon,
  EyeOffIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
} from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Label } from "./Label";

export interface FormFieldProps {
  id?: string;
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  description,
  error,
  required,
  hint,
  children,
  className,
}: FormFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={fieldId} required={required} hint={hint}>
        {label}
      </Label>
      <div>{children}</div>
      {error ? (
        <p role="alert" className="text-xs font-medium text-[var(--prism-danger)]">
          {error}
        </p>
      ) : description ? (
        <p className="text-xs text-[var(--prism-muted)]">{description}</p>
      ) : null}
    </div>
  );
}

export type PasswordInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, ...props }, ref) => {
    const { playSound } = usePrism();
    const [visible, setVisible] = React.useState(false);

    return (
      <div
        className={cn(
          "prism-inset flex h-10 w-full items-center gap-2 rounded-[var(--prism-radius-sm)] px-3 focus-within:border-[var(--prism-accent)]",
          className,
        )}
      >
        <input
          ref={ref}
          type={visible ? "text" : "password"}
          className="h-full w-full bg-transparent text-base sm:text-sm text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
          {...props}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => {
            playSound("tap");
            setVisible((v) => !v);
          }}
          className="prism-focus-ring inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-muted)] hover:text-[var(--prism-fg)]"
        >
          {visible ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
        </button>
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value?: string;
  onValueChange?: (value: string) => void;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

export function SearchInput({
  value,
  onValueChange,
  onChange,
  placeholder = "Search...",
  className,
  ...props
}: SearchInputProps) {
  const [internal, setInternal] = React.useState(value ?? "");
  const current = value !== undefined ? value : internal;

  const update = (next: string) => {
    setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div
      className={cn(
        "prism-inset flex h-10 w-full items-center gap-2 rounded-[var(--prism-radius-sm)] px-3 focus-within:border-[var(--prism-accent)]",
        className,
      )}
    >
      <SearchIcon size={15} className="shrink-0 text-[var(--prism-muted)]" />
      <input
        type="search"
        value={current}
        placeholder={placeholder}
        onChange={(e) => {
          update(e.target.value);
          onChange?.(e);
        }}
        className="h-full w-full bg-transparent text-base sm:text-sm text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
        {...props}
      />
      {current ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => update("")}
          className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--prism-muted)] hover:text-[var(--prism-fg)]"
        >
          <CloseIcon size={13} />
        </button>
      ) : null}
    </div>
  );
}

export interface NumberInputProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  onValueChange?: (value: number) => void;
  className?: string;
}

export function NumberInput({
  value,
  defaultValue = 1,
  min = 0,
  max = 999,
  step = 1,
  suffix,
  onValueChange,
  className,
}: NumberInputProps) {
  const { playSound } = usePrism();
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value !== undefined ? value : internal;

  const commit = (next: number) => {
    const clamped = Math.max(min, Math.min(max, Number(next.toFixed(4))));
    setInternal(clamped);
    onValueChange?.(clamped);
  };

  return (
    <div
      className={cn(
        "prism-inset inline-flex h-10 items-center rounded-[var(--prism-radius-sm)] p-1",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Decrease"
        disabled={current <= min}
        onClick={() => {
          playSound("tick");
          commit(current - step);
        }}
        className="prism-focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-fg)] hover:bg-[var(--prism-surface-subtle)] disabled:opacity-35"
      >
        <MinusIcon size={14} />
      </button>
      <span className="prism-mono min-w-14 px-2 text-center text-sm font-semibold text-[var(--prism-fg)] tabular-nums">
        {current}
        {suffix ?? ""}
      </span>
      <button
        type="button"
        aria-label="Increase"
        disabled={current >= max}
        onClick={() => {
          playSound("tick");
          commit(current + step);
        }}
        className="prism-focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-fg)] hover:bg-[var(--prism-surface-subtle)] disabled:opacity-35"
      >
        <PlusIcon size={14} />
      </button>
    </div>
  );
}
