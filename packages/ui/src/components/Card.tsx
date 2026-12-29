"use client";
/**
 * @registry
 * name="card"
 * type="ui"
 * title="Card"
 * description="Architectural material card with optional pointer-reactive specular rim and micro-texture layers."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  specular?: boolean;
  elevated?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, specular = true, elevated = false, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        elevated ? "prism-surface-elevated" : "prism-surface",
        "prism-card",
        specular && "prism-specular-card",
        "rounded-[var(--prism-radius-lg)] p-6",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="prism-noise-layer" />
      <span aria-hidden="true" className="prism-brush-layer" />
      {children}
    </div>
  ),
);
Card.displayName = "Card";

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5 pb-4", className)} {...props} />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "prism-display text-lg font-semibold text-[var(--prism-fg)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-[var(--prism-muted)]", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("text-sm text-[var(--prism-fg-secondary)]", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center justify-between gap-3 pt-5", className)}
      {...props}
    />
  );
}
