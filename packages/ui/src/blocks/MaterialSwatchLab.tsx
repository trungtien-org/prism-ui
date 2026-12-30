"use client";
/**
 * @registry
 * name="material-swatch-lab"
 * type="block"
 * title="MaterialSwatchLab"
 * description="Side-by-side live optical comparison of all 5 architectural materials (liquid-glass, acrylic, ceramic, anodized, obsidian), each showcased in its native lighting studio with isolated scoped providers."
 */
import type * as React from "react";
import { CheckIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { PRISM_THEMES, type PrismMode, type PrismTheme } from "../lib/types";
import { PrismProvider, usePrism } from "../provider/PrismProvider";

export interface MaterialSwatchLabProps {
  locale?: "en" | "vi";
  onSelectTheme?: (theme: PrismTheme) => void;
  className?: string;
}

interface SwatchStudioConfig {
  stageClass: string;
  stageMode: PrismMode;
  badgeText: string;
  badgeTextVi: string;
  specLabel: string;
  specLabelVi: string;
  exclusive?: boolean;
}

const SWATCH_STUDIO: Record<PrismTheme, SwatchStudioConfig> = {
  "liquid-glass": {
    stageClass: "prism-swatch-stage-liquid",
    stageMode: "dark",
    badgeText: "BLUR 28PX",
    badgeTextVi: "KÍNH 28PX",
    specLabel: "26px Card · Prismatic",
    specLabelVi: "Bo 26px · Tán sắc",
  },
  acrylic: {
    stageClass: "prism-swatch-stage-acrylic",
    stageMode: "light",
    badgeText: "FROST 18PX",
    badgeTextVi: "MICA 18PX",
    specLabel: "14px Slab · Micro-Noise",
    specLabelVi: "Bo 14px · Hạt sương",
  },
  ceramic: {
    stageClass: "prism-swatch-stage-ceramic",
    stageMode: "light",
    badgeText: "OPAQUE CLAY",
    badgeTextVi: "GỐM ĐỤC 100%",
    specLabel: "20px · Clay",
    specLabelVi: "Bo 20px · Gốm",
    exclusive: true,
  },
  anodized: {
    stageClass: "prism-swatch-stage-anodized",
    stageMode: "light",
    badgeText: "CNC METAL",
    badgeTextVi: "NHÔM CNC",
    specLabel: "8px · CNC",
    specLabelVi: "Bo 8px · CNC",
    exclusive: true,
  },
  obsidian: {
    stageClass: "prism-swatch-stage-obsidian",
    stageMode: "dark",
    badgeText: "PIANO 1PX",
    badgeTextVi: "ĐÁ ĐEN 1PX",
    specLabel: "12px · 1px",
    specLabelVi: "Bo 12px · 1px",
    exclusive: true,
  },
};

export function MaterialSwatchLab({
  locale = "en",
  onSelectTheme,
  className,
}: MaterialSwatchLabProps) {
  const { theme: activeTheme, setTheme, playSound } = usePrism();

  const handleSelect = (next: PrismTheme) => {
    playSound(next === "ceramic" ? "ceramic" : "glass");
    setTheme(next);
    onSelectTheme?.(next);
  };

  return (
    <div className={cn("grid gap-5 sm:grid-cols-2 lg:grid-cols-5", className)}>
      {PRISM_THEMES.map((mat) => {
        const selected = activeTheme === mat.id;
        const studio = SWATCH_STUDIO[mat.id];

        return (
          <PrismProvider
            key={mat.id}
            target="self"
            theme={mat.id}
            mode={studio.stageMode}
            lightMode="fixed"
            includeOpticalFilters={false}
            className={cn(
              "relative overflow-hidden p-3.5 transition-[box-shadow,border-color] duration-[var(--prism-duration-base)] ease-[var(--prism-ease-out)]",
              studio.stageClass,
              selected
                ? "ring-1 ring-[var(--prism-accent)] shadow-lg"
                : "border border-black/15 shadow-md [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--prism-border-strong)]",
            )}
          >
            {mat.id === "liquid-glass" ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -left-6 h-28 w-28 rounded-full bg-cyan-400/75 blur-xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 bottom-10 h-28 w-28 rounded-full bg-fuchsia-500/70 blur-xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/3 h-20 w-28 rounded-full bg-indigo-500/70 blur-lg"
                />
              </>
            ) : null}

            {mat.id === "acrylic" ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-5 h-16 w-16 rounded-md bg-indigo-500/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 left-5 h-14 w-24 rounded-md bg-sky-500/40"
                />
              </>
            ) : null}

            <button
              type="button"
              onClick={() => handleSelect(mat.id)}
              aria-pressed={selected}
              style={
                mat.id === "obsidian"
                  ? ({
                      "--prism-local-x": "50%",
                      "--prism-local-y": "0%",
                    } as React.CSSProperties)
                  : undefined
              }
              className={cn(
                "prism-surface prism-specular-card prism-interactive prism-focus-ring relative z-10 flex h-full min-h-[268px] w-full cursor-pointer flex-col justify-between gap-4 rounded-[var(--prism-radius-lg)] p-4 text-left",
                mat.id === "liquid-glass" && "prism-chromatic-rim",
              )}
            >
              <span aria-hidden="true" className="prism-noise-layer" />
              <span aria-hidden="true" className="prism-brush-layer" />

              {/* Top row: index + single-line badge + active check */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span
                    className={cn(
                      "prism-mono shrink-0 text-xs font-bold tracking-wider",
                      mat.id === "liquid-glass"
                        ? "text-[var(--prism-fg)]"
                        : "text-[var(--prism-accent)]",
                    )}
                  >
                    {mat.index}
                  </span>
                  <span className="prism-mono max-w-full truncate whitespace-nowrap rounded-[var(--prism-radius-badge)] border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--prism-fg-secondary)]">
                    {locale === "vi" ? studio.badgeTextVi : studio.badgeText}
                  </span>
                </div>
                {selected ? (
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]">
                    <CheckIcon size={12} strokeWidth={2.5} />
                  </span>
                ) : null}
              </div>

              {/* Title + tactile description */}
              <div className="relative z-10 flex flex-col gap-1.5">
                <span className="prism-display text-lg font-bold tracking-tight text-[var(--prism-fg)]">
                  {locale === "vi" ? mat.nameVi : mat.name}
                </span>
                <span className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
                  {locale === "vi" ? mat.taglineVi : mat.tagline}
                </span>
              </div>

              {/* Live tactile micro-specimen showing each material's real control geometry */}
              <div className="relative z-10 flex items-center gap-2">
                <span className="prism-btn prism-btn-primary inline-flex h-7 shrink-0 items-center whitespace-nowrap bg-[var(--prism-accent)] px-3 text-[11px] font-semibold text-[var(--prism-accent-fg)]">
                  {selected
                    ? locale === "vi"
                      ? "Đang dùng"
                      : "Active"
                    : locale === "vi"
                      ? "Áp dụng"
                      : "Apply"}
                </span>
                <span className="prism-inset flex h-7 flex-1 items-center rounded-[var(--prism-radius-sm)] px-2.5">
                  <span
                    className="h-1.5 rounded-full bg-[var(--prism-accent)]"
                    style={{
                      width:
                        mat.id === "liquid-glass"
                          ? "78%"
                          : mat.id === "acrylic"
                            ? "64%"
                            : mat.id === "ceramic"
                              ? "86%"
                              : mat.id === "anodized"
                                ? "72%"
                                : "58%",
                    }}
                  />
                </span>
              </div>

              {/* Bottom optical spec */}
              <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[var(--prism-border)] pt-2.5">
                <span className="prism-mono truncate whitespace-nowrap text-[11px] font-medium text-[var(--prism-muted)]">
                  {locale === "vi" ? studio.specLabelVi : studio.specLabel}
                </span>
                {studio.exclusive ? (
                  <span className="prism-mono shrink-0 whitespace-nowrap rounded-[var(--prism-radius-badge)] bg-[var(--prism-accent-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--prism-accent)]">
                    {locale === "vi" ? "Độc quyền" : "Exclusive"}
                  </span>
                ) : null}
              </div>
            </button>
          </PrismProvider>
        );
      })}
    </div>
  );
}
