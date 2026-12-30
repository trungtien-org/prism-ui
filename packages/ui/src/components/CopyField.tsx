"use client";
/**
 * @registry
 * name="copy-field"
 * type="ui"
 * title="CopyField"
 * description="Single-border monospace copy field with right-edge scroll fade, fallback clipboard support, and screen-reader confirmation."
 */
import * as React from "react";
import { CheckIcon, CopyIcon, TerminalIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface CopyFieldProps {
  value: string;
  label?: string;
  prefixIcon?: React.ReactNode;
  copyLabel?: string;
  copiedLabel?: string;
  truncate?: boolean;
  onCopy?: (value: string) => void;
  className?: string;
}

async function writeClipboardText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CopyField({
  value,
  label,
  prefixIcon,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  truncate = false,
  onCopy,
  className,
}: CopyFieldProps) {
  const { playSound } = usePrism();
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const copied = copyStatus === "copied";

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await writeClipboardText(value);
    if (ok) {
      setCopyStatus("copied");
      playSound("confirm");
      onCopy?.(value);
    } else {
      setCopyStatus("error");
      playSound("error");
    }
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopyStatus("idle"), 1800);
  };

  const handleDoubleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (typeof window === "undefined") return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(event.currentTarget);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  return (
    <div className={cn("min-w-0 space-y-1.5", className)}>
      {label ? (
        <span className="block text-xs font-medium leading-snug text-[var(--prism-muted)]">
          {label}
        </span>
      ) : null}
      <div className="prism-inset flex min-w-0 items-center gap-2 rounded-[var(--prism-radius-sm)] py-1.5 pr-1.5 pl-3">
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center text-[var(--prism-muted)]"
        >
          {prefixIcon ?? <TerminalIcon size={14} />}
        </span>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <code
            onDoubleClick={handleDoubleClick}
            title={value}
            className={cn(
              "prism-mono block text-xs leading-relaxed text-[var(--prism-fg)]",
              truncate
                ? "truncate"
                : "overflow-x-auto whitespace-nowrap pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            )}
          >
            {value}
          </code>
          {!truncate ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 bottom-0 w-6"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, var(--prism-surface-inset) 100%)",
              }}
            />
          ) : null}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? `${copiedLabel} ${value}` : `${copyLabel} ${value}`}
          className={cn(
            "prism-press-chip prism-touch-target prism-focus-ring inline-flex h-8 min-w-[4.75rem] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--prism-radius-xs)] px-2.5 text-xs font-semibold leading-snug transition-colors duration-[var(--prism-duration-fast)] ease-[var(--prism-ease-out)]",
            copyStatus === "copied"
              ? "bg-[var(--prism-success-soft)] text-[var(--prism-success)]"
              : copyStatus === "error"
                ? "bg-[var(--prism-danger-soft)] text-[var(--prism-danger)]"
                : "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--prism-accent)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-accent-fg)]",
          )}
        >
          {copyStatus === "copied" ? (
            <>
              <CheckIcon size={13} aria-hidden="true" />
              <span>{copiedLabel}</span>
            </>
          ) : copyStatus === "error" ? (
            <span>Copy failed</span>
          ) : (
            <>
              <CopyIcon size={13} aria-hidden="true" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>

        <span className="sr-only" aria-live="polite">
          {copyStatus === "copied" ? copiedLabel : copyStatus === "error" ? "Copy failed" : ""}
        </span>
      </div>
    </div>
  );
}
