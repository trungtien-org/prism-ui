"use client";
/**
 * @registry
 * name="secret-field"
 * type="ui"
 * title="SecretField"
 * description="Optical API key and token inspector with masked/revealed toggle, one-click clipboard copy, and optional regenerate action."
 */
import * as React from "react";
import {
  CheckIcon,
  CopyIcon,
  EyeIcon,
  EyeOffIcon,
  KeyIcon,
  RefreshIcon,
} from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface SecretFieldProps {
  value: string;
  label?: string;
  maskedPrefixLength?: number;
  onRegenerate?: () => void;
  className?: string;
}

export function SecretField({
  value,
  label,
  maskedPrefixLength = 8,
  onRegenerate,
  className,
}: SecretFieldProps) {
  const { playSound } = usePrism();
  const [revealed, setRevealed] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const maskedValue = React.useMemo(() => {
    if (value.length <= maskedPrefixLength + 4) return "•".repeat(value.length);
    return `${value.slice(0, maskedPrefixLength)}${"•".repeat(16)}${value.slice(-4)}`;
  }, [value, maskedPrefixLength]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // ignore in headless/non-https test contexts
    }
    playSound("confirm");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? (
        <span className="text-xs font-semibold text-[var(--prism-fg)]">{label}</span>
      ) : null}
      <div className="prism-inset flex h-10 items-center justify-between gap-2 rounded-[var(--prism-radius-sm)] px-3">
        <div className="flex min-w-0 items-center gap-2">
          <KeyIcon size={14} className="shrink-0 text-[var(--prism-accent)]" />
          <code className="prism-mono truncate text-xs text-[var(--prism-fg)]">
            {revealed ? value : maskedValue}
          </code>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-label={revealed ? "Hide secret" : "Reveal secret"}
            onClick={() => {
              playSound("tap");
              setRevealed((r) => !r);
            }}
            className="prism-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-muted)] hover:bg-[var(--prism-surface-subtle)] hover:text-[var(--prism-fg)]"
          >
            {revealed ? <EyeOffIcon size={14} /> : <EyeIcon size={14} />}
          </button>
          <button
            type="button"
            aria-label="Copy secret"
            onClick={handleCopy}
            className="prism-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-muted)] hover:bg-[var(--prism-surface-subtle)] hover:text-[var(--prism-fg)]"
          >
            {copied ? (
              <CheckIcon size={14} className="text-[var(--prism-success)]" />
            ) : (
              <CopyIcon size={14} />
            )}
          </button>
          {onRegenerate ? (
            <button
              type="button"
              aria-label="Regenerate secret"
              onClick={() => {
                playSound("glass");
                onRegenerate();
              }}
              className="prism-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-muted)] hover:bg-[var(--prism-surface-subtle)] hover:text-[var(--prism-accent)]"
            >
              <RefreshIcon size={14} />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
