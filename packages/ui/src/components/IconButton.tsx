"use client";
/**
 * @registry
 * name="icon-button"
 * type="ui"
 * title="IconButton"
 * description="Circular or squircle optical icon button with accessible aria-label support."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button, type ButtonProps } from "./Button";

export interface IconButtonProps extends Omit<ButtonProps, "size"> {
  size?: "sm" | "md" | "lg";
  shape?: "squircle" | "circle";
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, size = "md", shape = "squircle", ...props }, ref) => {
    const dims =
      size === "sm"
        ? "h-8 w-8"
        : size === "lg"
          ? "h-11 w-11"
          : "h-9 w-9";
    return (
      <Button
        ref={ref}
        size="icon"
        className={cn(
          dims,
          "prism-touch-target",
          shape === "circle" ? "rounded-full" : "rounded-[var(--prism-radius-sm)]",
          "p-0",
          className,
        )}
        {...props}
      />
    );
  },
);
IconButton.displayName = "IconButton";
