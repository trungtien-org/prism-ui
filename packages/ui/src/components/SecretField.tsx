"use client";
/**
 * @registry
 * name="secret-field"
 * type="ui"
 * title="SecretField"
 * description="Optical API key and token inspector with masked/revealed toggle, one-click clipboard copy with real failure feedback, and optional regenerate action."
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

async function copySecretText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  if (typeof document === "undefined" || typeof document.execCommand !== "function") {
    return false;
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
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
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const maskedValue = React.useMemo(() => {
    if (value.length <= maskedPrefixLength + 4) return "•".repeat(value.length);
    return `${value.slice(0, maskedPrefixLength)}${"•".repeat(16)}${value.slice(-4)}`;
  }, [value, maskedPrefixLength]);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const ok = await copySecretText(value);
    if (ok) {
      playSound("confirm");
      setCopyStatus("copied");
      timerRef.current = setTimeout(() => setCopyStatus("idle"), 1500);
    } else {
      playSound("error");
      setCopyStatus("error");
      timerRef.current = setTimeout(() => setCopyStatus("idle"), 3000);
    }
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
            aria-label={
              copyStatus === "copied"
                ? "Copied secret"
                : copyStatus === "error"
                  ? "Copy failed, retry"
                  : "Copy secret"
            }
            onClick={handleCopy}
            className="prism-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--prism-muted)] hover:bg-[var(--prism-surface-subtle)] hover:text-[var(--prism-fg)]"
          >
            {copyStatus === "copied" ? (
              <CheckIcon size={14} className="text-[var(--prism-success)]" />
            ) : (
              <CopyIcon
                size={14}
                className={copyStatus === "error" ? "text-[var(--prism-danger)]" : undefined}
              />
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
      {copyStatus === "error" ? (
        <p role="alert" className="text-xs text-[var(--prism-danger)]">
          Copy failed — reveal and copy manually, or retry.
        </p>
      ) : null}
    </div>
  );
}
