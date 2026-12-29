"use client";
/**
 * @registry
 * name="otp-input"
 * type="ui"
 * title="OtpInput"
 * description="Multi-slot optical glass verification code input with paste distribution, Arrow/Backspace navigation, and optional masked mode."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface OtpInputProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  masked?: boolean;
  disabled?: boolean;
  className?: string;
}

export function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  onComplete,
  masked = false,
  disabled = false,
  className,
}: OtpInputProps) {
  const { playSound } = usePrism();
  const [internal, setInternal] = React.useState(defaultValue.slice(0, length));
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);

  const code = value !== undefined ? value.slice(0, length) : internal;
  const digits = Array.from({ length }, (_, idx) => code[idx] ?? "");

  const commit = (nextStr: string) => {
    const clean = nextStr.replace(/[^a-zA-Z0-9]/g, "").slice(0, length);
    setInternal(clean);
    onValueChange?.(clean);
    if (clean.length === length) {
      playSound("confirm");
      onComplete?.(clean);
    }
  };

  const handleChange = (idx: number, raw: string) => {
    const char = raw.replace(/[^a-zA-Z0-9]/g, "").slice(-1);
    const arr = [...digits];
    arr[idx] = char;
    const next = arr.join("");
    playSound("tick");
    commit(next);
    if (char && idx < length - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[idx]) {
        const arr = [...digits];
        arr[idx] = "";
        commit(arr.join(""));
      } else if (idx > 0) {
        inputRefs.current[idx - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight" && idx < length - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    if (!pasted) return;
    commit(pasted);
    const focusIdx = Math.min(length - 1, pasted.replace(/[^a-zA-Z0-9]/g, "").length);
    inputRefs.current[focusIdx]?.focus();
  };

  return (
    <div
      role="group"
      aria-label="Verification code"
      className={cn("inline-flex items-center gap-2", className)}
    >
      {digits.map((digit, idx) => (
        <React.Fragment key={idx}>
          <input
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type={masked ? "password" : "text"}
            inputMode="numeric"
            autoComplete={idx === 0 ? "one-time-code" : "off"}
            maxLength={1}
            disabled={disabled}
            aria-label={`Digit ${idx + 1}`}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            className={cn(
              "prism-surface prism-focus-ring prism-mono h-12 w-10 rounded-[var(--prism-radius-md)] text-center text-lg font-bold text-[var(--prism-fg)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)] transition-[transform,opacity,background-color,border-color,box-shadow] sm:w-11",
              digit && "border-[var(--prism-accent)] shadow-[0_0_16px_-4px_var(--prism-accent-glow)]",
            )}
          />
          {length === 6 && idx === 2 ? (
            <span
              aria-hidden="true"
              className="mx-0.5 h-0.5 w-2.5 rounded-full bg-[var(--prism-border-strong)]"
            />
          ) : null}
        </React.Fragment>
      ))}
    </div>
  );
}
