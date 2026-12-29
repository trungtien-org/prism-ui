import * as React from "react";
import {
  Button,
  IconButton,
  MoonIcon,
  PRISM_THEMES,
  PrismLogoIcon,
  Sheet,
  SunIcon,
  VolumeOffIcon,
  VolumeOnIcon,
  MenuIcon,
  cn,
  usePrism,
  type PrismTheme,
} from "prism-ui";
import { COPY, type Locale, type PageId } from "../i18n/translations";

interface NavbarProps {
  page: PageId;
  onPageChange: (page: PageId) => void;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

const NAV_ORDER: readonly PageId[] = [
  "home",
  "components",
  "blocks",
  "studios",
  "templates",
  "ecosystem",
];

export function Navbar({
  page,
  onPageChange,
  locale,
  onLocaleChange,
}: NavbarProps) {
  const { theme, setTheme, mode, toggleMode, sound, setSound, playSound } = usePrism();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const t = COPY[locale];

  const handleMaterial = (next: PrismTheme) => {
    playSound(next === "ceramic" ? "ceramic" : "glass");
    setTheme(next);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="prism-surface-elevated prism-specular-card mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[var(--prism-radius-xl)] px-4 py-2.5">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onPageChange("home")}
          className="prism-focus-ring flex cursor-pointer items-center gap-2.5 rounded-xl px-1 py-0.5 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] shadow-[0_6px_18px_-4px_var(--prism-accent-glow)]">
            <PrismLogoIcon size={19} />
          </span>
          <span className="flex flex-col">
            <span className="prism-display text-sm font-bold tracking-tight text-[var(--prism-fg)]">
              Prism UI
            </span>
            <span className="prism-mono text-[10px] text-[var(--prism-muted)]">
              v2.1 · Optical
            </span>
          </span>
        </button>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                playSound("soft");
                onPageChange(id);
              }}
              aria-current={page === id ? "page" : undefined}
              className={cn(
                "prism-focus-ring cursor-pointer rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all",
                page === id
                  ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                  : "text-[var(--prism-fg-secondary)] hover:bg-[var(--prism-surface-inset)] hover:text-[var(--prism-fg)]",
              )}
            >
              {t.nav[id]}
            </button>
          ))}
        </nav>

        {/* Right Controls: Material Dots + Mode + Locale + Sound */}
        <div className="flex items-center gap-1.5">
          {/* Quick 5-material dot switcher on desktop */}
          <div
            aria-label={t.controls.material}
            className="prism-inset hidden items-center gap-1 rounded-full px-2 py-1 md:flex"
          >
            {PRISM_THEMES.map((mat) => {
              const active = theme === mat.id;
              return (
                <button
                  key={mat.id}
                  type="button"
                  title={locale === "vi" ? mat.nameVi : mat.name}
                  aria-label={locale === "vi" ? mat.nameVi : mat.name}
                  aria-pressed={active}
                  onClick={() => handleMaterial(mat.id)}
                  className={cn(
                    "prism-focus-ring flex h-6 cursor-pointer items-center gap-1.5 rounded-full px-2 text-[11px] font-medium transition-all",
                    active
                      ? "bg-[var(--prism-surface-elevated)] text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)]"
                      : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
                  )}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      background:
                        mode === "dark" ? mat.accentDark : mat.accentLight,
                    }}
                  />
                  {active ? (
                    <span className="hidden xl:inline">
                      {locale === "vi" ? mat.nameVi : mat.name}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              playSound("tap");
              onLocaleChange(locale === "en" ? "vi" : "en");
            }}
            aria-label="Toggle language EN/VI"
            className="prism-interactive prism-focus-ring prism-mono inline-flex h-8.5 cursor-pointer items-center justify-center rounded-xl border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-2.5 text-xs font-semibold text-[var(--prism-fg)]"
          >
            {locale === "en" ? "VI" : "EN"}
          </button>

          <IconButton
            size="sm"
            variant="glass"
            aria-label={mode === "dark" ? t.controls.light : t.controls.dark}
            onClick={() => toggleMode()}
          >
            {mode === "dark" ? <SunIcon size={15} /> : <MoonIcon size={15} />}
          </IconButton>

          <IconButton
            size="sm"
            variant="glass"
            className="hidden sm:inline-flex"
            aria-label={sound ? t.controls.soundOn : t.controls.soundOff}
            onClick={() => {
              const next = !sound;
              setSound(next);
              if (next) playSound("confirm");
            }}
          >
            {sound ? <VolumeOnIcon size={15} /> : <VolumeOffIcon size={15} />}
          </IconButton>

          {/* Mobile drawer trigger */}
          <div className="lg:hidden">
            <Sheet
              open={mobileOpen}
              onOpenChange={setMobileOpen}
              title="Prism UI"
              description={locale === "vi" ? "Điều hướng & Chất liệu" : "Navigation & Materials"}
              trigger={
                <IconButton size="sm" variant="glass" aria-label="Open menu">
                  <MenuIcon size={16} />
                </IconButton>
              }
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  {NAV_ORDER.map((id) => (
                    <Button
                      key={id}
                      variant={page === id ? "primary" : "glass"}
                      className="justify-start"
                      onClick={() => {
                        onPageChange(id);
                        setMobileOpen(false);
                      }}
                    >
                      {t.nav[id]}
                    </Button>
                  ))}
                </div>

                <div className="flex flex-col gap-2 border-t border-[var(--prism-border)] pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--prism-muted)]">
                    {t.controls.material}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PRISM_THEMES.map((mat) => (
                      <Button
                        key={mat.id}
                        size="sm"
                        variant={theme === mat.id ? "primary" : "glass"}
                        onClick={() => handleMaterial(mat.id)}
                      >
                        {locale === "vi" ? mat.nameVi : mat.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
