"use client";
/**
 * @registry
 * name="marketing-showcase"
 * type="block"
 * title="MarketingShowcase"
 * description="Specular Bento product showcase grid combining hero performance highlights, architectural material pillars, live badges, and CTA bar."
 */
import {
  ApertureIcon,
  ArrowRightIcon,
  LayersIcon,
  ShieldIcon,
  SparklesIcon,
} from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";

export interface MarketingShowcaseProps {
  headline?: string;
  description?: string;
  onPrimaryCta?: () => void;
  className?: string;
}

export function MarketingShowcase({
  headline = "Craft Optical Interfaces With Tactile Depth.",
  description = "Switch seamlessly across Liquid Glass, Acrylic, Ceramic, Anodized, and Obsidian with a single accessible React 19 API.",
  onPrimaryCta,
  className,
}: MarketingShowcaseProps) {
  const pillars = [
    {
      icon: ApertureIcon,
      title: "60fps Light Rig",
      body: "Pointer-reactive specular highlights & refraction filters with automatic tab pause.",
      metric: "1.2ms frame",
    },
    {
      icon: ShieldIcon,
      title: "WCAG 2.2 Contrast Floor",
      body: "Calibrated translucent opacity and reduced-transparency fallbacks across all themes.",
      metric: "≥ 4.5:1 AA",
    },
    {
      icon: LayersIcon,
      title: "101 Typed Registry Items",
      body: "Dual npm package + shadcn-compatible JSON registry + zero-dep stdio MCP server.",
      metric: "58 UI · 40 Blocks",
    },
  ];

  return (
    <div className={cn("grid gap-4 lg:grid-cols-12", className)}>
      <div className="prism-surface-elevated prism-specular-card flex flex-col justify-between gap-5 rounded-[var(--prism-radius-xl)] p-6 lg:col-span-5">
        <div className="flex flex-col gap-3">
          <Badge variant="accent" dot className="w-fit">
            Prism UI v2.0
          </Badge>
          <h3 className="prism-display text-2xl font-bold text-[var(--prism-fg)]">
            {headline}
          </h3>
          <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary" size="sm" onClick={onPrimaryCta}>
            <SparklesIcon size={14} />
            <span>Explore Catalog</span>
            <ArrowRightIcon size={13} />
          </Button>
          <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
            MIT · Zero pixel art
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="prism-surface prism-specular-card flex flex-col justify-between gap-4 rounded-[var(--prism-radius-lg)] p-5"
            >
              <div className="flex flex-col gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
                  <Icon size={18} />
                </span>
                <h4 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
                  {item.body}
                </p>
              </div>
              <Badge variant="glass" className="w-fit">
                {item.metric}
              </Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
}
