"use client";
/**
 * @registry
 * name="pricing-glass-matrix"
 * type="block"
 * title="PricingGlassMatrix"
 * description="Commercial-grade tiered pricing matrix with specular highlighted recommended tier and crisp feature checklist."
 */
import { CheckIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { OpticalCard } from "./OpticalCard";

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  badge?: string;
  featured?: boolean;
  ctaLabel: string;
  features: readonly string[];
  onSelect?: () => void;
}

export interface PricingGlassMatrixProps {
  tiers: readonly PricingTier[];
  className?: string;
}

export function PricingGlassMatrix({
  tiers,
  className,
}: PricingGlassMatrixProps) {
  return (
    <div className={cn("grid gap-5 md:grid-cols-3", className)}>
      {tiers.map((tier) => (
        <OpticalCard
          key={tier.id}
          elevation={tier.featured ? "lg" : "md"}
          className={cn(
            "flex flex-col justify-between gap-6",
            tier.featured &&
              "border-[var(--prism-accent)] ring-1 ring-[var(--prism-ring)]/50",
          )}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
                {tier.name}
              </h3>
              {tier.badge ? (
                <Badge variant={tier.featured ? "accent" : "glass"}>
                  {tier.badge}
                </Badge>
              ) : null}
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="prism-display prism-mono text-4xl font-semibold leading-[1.2] text-[var(--prism-fg)]">
                {tier.price}
              </span>
              {tier.period ? (
                <span className="text-xs text-[var(--prism-muted)]">
                  {tier.period}
                </span>
              ) : null}
            </div>

            <p className="text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
              {tier.description}
            </p>

            <ul className="flex flex-col gap-2.5 border-t border-[var(--prism-border)] pt-4 text-sm text-[var(--prism-fg-secondary)]">
              {tier.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
                    <CheckIcon size={11} strokeWidth={2.6} />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button
            variant={tier.featured ? "primary" : "glass"}
            size="lg"
            onClick={tier.onSelect}
            className="w-full"
          >
            {tier.ctaLabel}
          </Button>
        </OpticalCard>
      ))}
    </div>
  );
}
