"use client";
/**
 * @registry
 * name="material-picker"
 * type="ui"
 * title="MaterialPicker"
 * description="Tactile 5-material switcher for Liquid Glass, Acrylic, Ceramic, Anodized, and Obsidian with physical surface swatches and optional Light/Dark toggle."
 */
import * as React from "react";
import { CheckIcon, MoonIcon, SunIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { PRISM_THEMES, type PrismMode, type PrismTheme } from "../lib/types";
import { usePrism } from "../provider/PrismProvider";

export interface MaterialPickerProps {
  value?: PrismTheme;
  onValueChange?: (theme: PrismTheme) => void;
  locale?: "en" | "vi";
  layout?: "strip" | "list" | "compact";
  showModeToggle?: boolean;
  className?: string;
}

const SWATCH_STYLE: Record<PrismTheme, (mode: PrismMode) => React.CSSProperties> = {
  "liquid-glass": (mode) => ({
    background:
      mode === "dark"
        ? "linear-gradient(135deg, #273245 0%, #67b8f7 100%)"
        : "linear-gradient(135deg, #ffffff 0%, #c8dff4 58%, #0f4c81 100%)",
  }),
  acrylic: (mode) => ({
    background:
      mode === "dark"
        ? "linear-gradient(135deg, #4b5563 0%, #a5b4fc 100%)"
        : "linear-gradient(135deg, #f8fafc 0%, #cbd5e1 100%)",
  }),
  ceramic: (mode) => ({
    background:
      mode === "dark"
        ? "linear-gradient(135deg, #43372d 0%, #ee8962 100%)"
        : "linear-gradient(135deg, #fbf7f0 0%, #d8c6ae 65%, #a23f1d 100%)",
  }),
  anodized: (mode) => ({
    background:
      mode === "dark"
        ? "linear-gradient(125deg, #272d37 0%, #64748b 50%, #22d3ee 100%)"
        : "linear-gradient(125deg, #eef2f6 0%, #b5c0cf 50%, #0c5e73 100%)",
  }),
  obsidian: (mode) => ({
    background:
      mode === "dark"
        ? "linear-gradient(135deg, #050507 0%, #272733 70%, #e6e6f2 100%)"
        : "linear-gradient(135deg, #f6f6f8 0%, #525461 65%, #07070a 100%)",
  }),
};

const COMPACT_LABELS: Record<PrismTheme, { en: string; vi: string }> = {
  "liquid-glass": { en: "Glass", vi: "Kính" },
  acrylic: { en: "Acrylic", vi: "Mica" },
  ceramic: { en: "Ceramic", vi: "Gốm" },
  anodized: { en: "Anodized", vi: "Nhôm" },
  obsidian: { en: "Obsidian", vi: "Đá" },
};

export function MaterialPicker({
  value,
  onValueChange,
  locale = "en",
  layout = "strip",
  showModeToggle = false,
  className,
}: MaterialPickerProps) {
  const { theme, setTheme, mode, toggleMode, playSound } = usePrism();
  const active = value ?? theme;

  const handleSelect = (next: PrismTheme) => {
    playSound(next === "ceramic" ? "ceramic" : "glass");
    if (value === undefined) setTheme(next);
    onValueChange?.(next);
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div
        role="radiogroup"
        aria-label={locale === "vi" ? "Chọn vật liệu" : "Select physical material"}
        className={cn(
          layout === "list" && "flex flex-col gap-1.5",
          layout === "strip" && "grid grid-cols-5 gap-1.5",
          layout === "compact" && "flex flex-wrap items-center gap-1.5",
        )}
      >
        {PRISM_THEMES.map((mat) => {
          const isSelected = mat.id === active;
          const label =
            layout === "strip"
              ? locale === "vi"
                ? COMPACT_LABELS[mat.id].vi
                : COMPACT_LABELS[mat.id].en
              : locale === "vi"
                ? mat.nameVi
                : mat.name;

          return (
            <button
              key={mat.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              title={locale === "vi" ? `${mat.nameVi} — ${mat.optics}` : `${mat.name} — ${mat.optics}`}
              onClick={() => handleSelect(mat.id)}
              className={cn(
                "prism-btn prism-press-chip prism-touch-target prism-focus-ring flex min-w-0 cursor-pointer items-center border transition-colors",
                layout === "list"
                  ? "justify-between gap-2.5 px-3 py-2 text-left"
                  : layout === "strip"
                    ? "flex-col justify-center gap-1.5 px-1.5 py-2 text-center"
                    : "gap-1.5 px-2.5 py-1.5",
                isSelected
                  ? "border-[var(--prism-accent)] bg-[var(--prism-accent-soft)] text-[var(--prism-fg)]"
                  : "border-[var(--prism-border)] bg-[var(--prism-surface-solid)] text-[var(--prism-fg-secondary)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--prism-border-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]",
              )}
            >
              <span className={cn("flex min-w-0 items-center", layout === "strip" ? "flex-col gap-1.5" : "gap-2")}>
                <span
                  aria-hidden="true"
                  style={SWATCH_STYLE[mat.id](mode)}
                  className={cn(
                    "shrink-0 rounded-full border border-black/15 shadow-xs",
                    layout === "strip" ? "h-4 w-4" : "h-3.5 w-3.5",
                  )}
                />
                <span className="truncate text-xs font-medium">{label}</span>
              </span>

              {layout === "list" ? (
                <span className="flex shrink-0 items-center gap-1.5">
                  <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
                    {mat.index}
                  </span>
                  {isSelected ? (
                    <CheckIcon size={13} className="text-[var(--prism-accent)]" />
                  ) : null}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {showModeToggle ? (
        <button
          type="button"
          onClick={() => {
            playSound("toggle");
            toggleMode();
          }}
          className="prism-btn prism-press-chip prism-focus-ring inline-flex h-9 w-full cursor-pointer items-center justify-between border border-[var(--prism-border)] bg-[var(--prism-surface-solid)] px-3 text-xs font-medium text-[var(--prism-fg)] transition-colors [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--prism-border-strong)]"
        >
          <span className="flex items-center gap-2">
            {mode === "dark" ? <MoonIcon size={14} /> : <SunIcon size={14} />}
            <span>
              {mode === "dark"
                ? locale === "vi"
                  ? "Phòng tối (Dark)"
                  : "Darkroom (Dark)"
                : locale === "vi"
                  ? "Phòng sáng (Light)"
                  : "Daylight Studio (Light)"}
            </span>
          </span>
          <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
            {mode === "dark"
              ? locale === "vi"
                ? "Đổi Sáng"
                : "Switch Light"
              : locale === "vi"
                ? "Đổi Tối"
                : "Switch Dark"}
          </span>
        </button>
      ) : null}
    </div>
  );
}
