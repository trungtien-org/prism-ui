"use client";
/**
 * @registry
 * name="button"
 * type="ui"
 * title="Button"
 * description="Optical tactile button with glass, primary, ceramic, outline, ghost, and danger variants plus optional sound cues."
 * dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import type { PrismSoundCue } from "../lib/types";

export const buttonVariants = cva(
  "prism-btn prism-interactive prism-focus-ring inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium select-none cursor-pointer disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        primary:
          "prism-btn-primary bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] border border-transparent shadow-[0_6px_20px_-4px_var(--prism-accent-glow),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[var(--prism-accent-hover)]",
        glass:
          "prism-btn-glass prism-surface text-[var(--prism-fg)] hover:bg-[var(--prism-surface-elevated)]",
        soft:
          "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)] border border-[var(--prism-border)] hover:border-[var(--prism-border-strong)]",
        outline:
          "bg-transparent text-[var(--prism-fg)] border border-[var(--prism-border-strong)] hover:bg-[var(--prism-surface-subtle)]",
        ghost:
          "bg-transparent text-[var(--prism-fg-secondary)] border border-transparent hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]",
        danger:
          "bg-[var(--prism-danger)] text-white border border-transparent shadow-[0_6px_18px_-4px_rgba(220,38,38,0.4)] hover:opacity-92",
      },
      size: {
        xs: "h-7 px-2.5 text-xs rounded-[var(--prism-radius-btn)]",
        sm: "h-8.5 px-3.5 text-xs rounded-[var(--prism-radius-btn)]",
        md: "h-10 px-4.5 text-sm rounded-[var(--prism-radius-btn)]",
        lg: "h-11.5 px-6 text-sm rounded-[var(--prism-radius-btn)]",
        icon: "h-9.5 w-9.5 rounded-[var(--prism-radius-btn)]",
      },
    },
    defaultVariants: {
      variant: "glass",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  soundCue?: PrismSoundCue | false;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, soundCue = "tap", onClick, type = "button", ...props }, ref) => {
    const { playSound } = usePrism();
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (soundCue !== false) playSound(soundCue);
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={handleClick}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
