import * as React from "react";
import {
  Button,
  IconButton,
  MenuIcon,
  MoonIcon,
  PRISM_THEMES,
  PrismLogoIcon,
  Sheet,
  SunIcon,
  VolumeOffIcon,
  VolumeOnIcon,
  cn,
  usePrism,
  type PrismTheme,
} from "@trungtien-org/prism-ui";
import { COPY, type Locale, type PageId } from "../i18n/translations";
import { pageToPath, useRouter } from "../lib/router";

interface NavbarProps {
  activePage: PageId | null;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

const NAV_ORDER: readonly PageId[] = [
  "home",
  "components",
  "blocks",
  "studios",
  "templates",
  "icons",
  "skills",
  "releases",
];

export function Navbar({
  activePage,
  locale,
  onLocaleChange,
}: NavbarProps) {
  const { theme, setTheme, mode, toggleMode, sound, setSound, playSound } = usePrism();
  const { navigatePage, hrefFor } = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const t = COPY[locale];

  const handleMaterial = (next: PrismTheme) => {
    playSound(next === "ceramic" ? "ceramic" : "glass");
    setTheme(next);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="prism-surface-elevated prism-specular-card mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-[var(--prism-radius-xl)] px-3.5 py-2.5 sm:px-4">
        {/* Brand */}
        <a
          href={hrefFor("/")}
          onClick={(e) => {
            e.preventDefault();
            navigatePage("home");
          }}
          className="prism-focus-ring flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-1 py-0.5 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] shadow-[0_6px_18px_-4px_var(--prism-accent-glow)]">
            <PrismLogoIcon size={19} />
          </span>
          <span className="flex flex-col">
            <span className="prism-display text-sm font-bold tracking-tight text-[var(--prism-fg)]">
              Prism UI
            </span>
            <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
              v2.4 · shadcn
            </span>
          </span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:flex">
          {NAV_ORDER.map((id) => {
            const to = pageToPath(id);
            const active = activePage === id;
            return (
              <a
                key={id}
                href={hrefFor(to)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  playSound("soft");
                  navigatePage(id);
                }}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "prism-press-none prism-focus-ring whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                    : "text-[var(--prism-fg-secondary)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--prism-surface-inset)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]",
                )}
              >
                {t.nav[id]}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Material Dots + Mode + Locale + Sound */}
        <div className="flex items-center gap-1.5">
          {/* Quick 5-material dot switcher on desktop */}
          <div
            aria-label={t.controls.material}
            className="prism-well hidden items-center gap-1 rounded-full px-2 py-1 md:flex"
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
                    "prism-press-chip prism-focus-ring flex h-6 cursor-pointer items-center gap-1.5 rounded-full px-2 text-[11px] font-medium transition-colors",
                    active
                      ? "bg-[var(--prism-surface-elevated)] text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)]"
                      : "text-[var(--prism-muted)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--prism-fg)]",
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
                    <span className="hidden 2xl:inline">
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
            aria-label={locale === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"}
            className="prism-interactive prism-press-chip prism-touch-target prism-focus-ring prism-mono inline-flex h-8 cursor-pointer items-center justify-center rounded-xl border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-2.5 text-xs font-semibold text-[var(--prism-fg)]"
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

          {/* Mobile & Tablet drawer trigger */}
          <div className="xl:hidden">
            <Sheet
              open={mobileOpen}
              onOpenChange={setMobileOpen}
              title="Prism UI v2.4"
              description={locale === "vi" ? "Điều hướng & 5 Chất liệu" : "Navigation & 5 Materials"}
              trigger={
                <IconButton size="sm" variant="glass" aria-label={locale === "vi" ? "Mở menu" : "Open menu"}>
                  <MenuIcon size={16} />
                </IconButton>
              }
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  {NAV_ORDER.map((id) => (
                    <Button
                      key={id}
                      variant={activePage === id ? "primary" : "glass"}
                      className="justify-start"
                      onClick={() => {
                        navigatePage(id);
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
