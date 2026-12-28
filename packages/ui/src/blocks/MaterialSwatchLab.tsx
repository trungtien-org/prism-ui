/**
 * @registry
 * name="material-swatch-lab"
 * type="block"
 * title="MaterialSwatchLab"
 * description="Side-by-side live optical comparison of all 5 architectural materials (liquid-glass, acrylic, ceramic, anodized, obsidian) using isolated scoped providers."
 */
import { CheckIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { PRISM_THEMES, type PrismTheme } from "../lib/types";
import { PrismProvider, usePrism } from "../provider/PrismProvider";

export interface MaterialSwatchLabProps {
  locale?: "en" | "vi";
  onSelectTheme?: (theme: PrismTheme) => void;
  className?: string;
}

export function MaterialSwatchLab({
  locale = "en",
  onSelectTheme,
  className,
}: MaterialSwatchLabProps) {
  const { theme: activeTheme, setTheme, mode, playSound } = usePrism();

  const handleSelect = (next: PrismTheme) => {
    playSound(next === "ceramic" ? "ceramic" : "glass");
    setTheme(next);
    onSelectTheme?.(next);
  };

  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-5", className)}>
      {PRISM_THEMES.map((mat) => {
        const selected = activeTheme === mat.id;
        return (
          <PrismProvider
            key={mat.id}
            target="self"
            theme={mat.id}
            mode={mode}
            lightMode="fixed"
            includeOpticalFilters={false}
            className={cn(
              "rounded-[var(--prism-radius-xl)] p-3 border transition-all",
              selected
                ? "border-[var(--prism-accent)] ring-2 ring-[var(--prism-ring)]/50"
                : "border-[var(--prism-border)]",
            )}
          >
            <button
              type="button"
              onClick={() => handleSelect(mat.id)}
              aria-pressed={selected}
              className="prism-surface prism-specular-card prism-interactive prism-focus-ring flex h-full w-full cursor-pointer flex-col justify-between gap-4 rounded-[var(--prism-radius-lg)] p-4 text-left"
            >
              <span aria-hidden="true" className="prism-noise-layer" />
              <span aria-hidden="true" className="prism-brush-layer" />
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className="h-3.5 w-3.5 rounded-full shadow-sm"
                  style={{
                    background: mode === "dark" ? mat.accentDark : mat.accentLight,
                  }}
                />
                {selected ? (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]">
                    <CheckIcon size={12} strokeWidth={2.5} />
                  </span>
                ) : (
                  <span className="prism-mono text-[10px] uppercase text-[var(--prism-muted)]">
                    {mat.id}
                  </span>
                )}
              </div>

              <div className="relative z-10 flex flex-col gap-1">
                <span className="prism-display text-base font-semibold text-[var(--prism-fg)]">
                  {locale === "vi" ? mat.nameVi : mat.name}
                </span>
                <span className="text-xs leading-relaxed text-[var(--prism-muted)]">
                  {locale === "vi" ? mat.taglineVi : mat.tagline}
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-[var(--prism-border)] pt-2.5">
                <span className="prism-mono text-[10px] text-[var(--prism-fg-secondary)]">
                  {mat.optics.split("·")[0]?.trim()}
                </span>
                <span className="text-[11px] font-semibold text-[var(--prism-accent)]">
                  {selected
                    ? locale === "vi"
                      ? "Đang dùng"
                      : "Active"
                    : locale === "vi"
                      ? "Chọn"
                      : "Apply"}
                </span>
              </div>
            </button>
          </PrismProvider>
        );
      })}
    </div>
  );
}
