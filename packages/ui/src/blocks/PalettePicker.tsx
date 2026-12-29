"use client";
/**
 * @registry
 * name="palette-picker"
 * type="block"
 * title="PalettePicker"
 * description="Optical lighting and surface tint configurator allowing live switching across all 5 Prism architectural materials, mode toggle, and specular presets."
 */
import * as React from "react";
import { SparklesIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { PRISM_THEMES, type PrismTheme } from "../lib/types";
import { usePrism } from "../provider/PrismProvider";
import { Slider } from "../components/Slider";

export interface PalettePickerProps {
  onApply?: (theme: PrismTheme) => void;
  className?: string;
}

export function PalettePicker({ onApply, className }: PalettePickerProps) {
  const { theme, setTheme, mode, toggleMode, playSound } = usePrism();
  const [sheen, setSheen] = React.useState(82);

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SparklesIcon size={16} className="text-[var(--prism-accent)]" />
          <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
            Surface & Light Palette
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            playSound("toggle");
            toggleMode();
          }}
          className="prism-inset prism-mono cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold text-[var(--prism-fg)] uppercase"
        >
          {mode}
        </button>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {PRISM_THEMES.map((mat) => {
          const active = theme === mat.id;
          const swatch = mode === "dark" ? mat.accentDark : mat.accentLight;
          return (
            <button
              key={mat.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                playSound(mat.id === "ceramic" ? "ceramic" : "glass");
                setTheme(mat.id);
                onApply?.(mat.id);
              }}
              className={cn(
                "prism-inset flex cursor-pointer flex-col items-center gap-2 rounded-2xl p-2.5 text-center transition-[transform,opacity,background-color,border-color,box-shadow]",
                active
                  ? "border-[var(--prism-accent)] bg-[var(--prism-accent-soft)]"
                  : "hover:border-[var(--prism-border-strong)]",
              )}
            >
              <span
                className="h-7 w-7 rounded-full border border-white/40 shadow-sm"
                style={{ background: swatch }}
              />
              <span className="w-full truncate text-[11px] font-semibold text-[var(--prism-fg)]">
                {mat.name}
              </span>
            </button>
          );
        })}
      </div>

      <Slider
        label="Specular Rim Sheen"
        value={sheen}
        onValueChange={setSheen}
        valueSuffix="%"
      />
    </div>
  );
}
