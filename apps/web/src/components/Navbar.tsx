import * as React from "react";
import {
  Button,
  IconButton,
  MenuIcon,
  MoonIcon,
  PRISM_THEMES,
  PrismLogoIcon,
  SearchIcon,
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
  onOpenSearch: () => void;
}

const PRIMARY_NAV: readonly PageId[] = [
  "home",
  "components",
  "blocks",
  "studios",
  "templates",
  "icons",
  "skills",
];

const MOBILE_NAV: readonly PageId[] = [
  ...PRIMARY_NAV,
  "releases",
];

export function Navbar({
  activePage,
  locale,
  onLocaleChange,
  onOpenSearch,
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
    <header className="sticky top-0 z-40 border-b border-[var(--prism-border)] bg-[var(--prism-surface-solid)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand */}
        <a
          href={hrefFor("/")}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            navigatePage("home");
          }}
          className="prism-focus-ring flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg py-1 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]">
            <PrismLogoIcon size={17} />
          </span>
          <span className="prism-display text-sm font-bold tracking-tight text-[var(--prism-fg)]">
            Prism UI
          </span>
        </a>

        {/* Primary Desktop Navigation — calm, uncluttered, single row */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV.map((id) => {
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
                  "prism-focus-ring whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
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

        {/* Right Controls: Search + Mode + Locale + Menu */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={locale === "vi" ? "Tìm thành phần (Ctrl+K)" : "Search components (Ctrl+K)"}
            className="prism-focus-ring prism-touch-target inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-2.5 text-xs text-[var(--prism-muted)] transition-colors hover:border-[var(--prism-border-strong)] hover:text-[var(--prism-fg)]"
          >
            <SearchIcon size={14} />
            <span className="hidden sm:inline">
              {locale === "vi" ? "Tìm nhanh…" : "Search…"}
            </span>
            <kbd className="prism-mono hidden rounded border border-[var(--prism-border)] bg-[var(--prism-surface-solid)] px-1 py-0.5 text-[11px] leading-tight text-[var(--prism-muted)] md:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => {
              playSound("tap");
              onLocaleChange(locale === "en" ? "vi" : "en");
            }}
            aria-label={locale === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"}
            className="prism-press-chip prism-touch-target prism-focus-ring prism-mono inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--prism-border)] bg-[var(--prism-surface-solid)] px-2.5 text-xs font-semibold text-[var(--prism-fg)] hover:border-[var(--prism-border-strong)]"
          >
            {locale === "en" ? "VI" : "EN"}
          </button>

          <IconButton
            size="sm"
            variant="outline"
            aria-label={mode === "dark" ? t.controls.light : t.controls.dark}
            onClick={() => toggleMode()}
          >
            {mode === "dark" ? <SunIcon size={15} /> : <MoonIcon size={15} />}
          </IconButton>

          <IconButton
            size="sm"
            variant="ghost"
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
          <div className="lg:hidden">
            <Sheet
              open={mobileOpen}
              onOpenChange={setMobileOpen}
              title="Prism UI"
              description={locale === "vi" ? "Điều hướng & 5 Vật liệu" : "Navigation & 5 Materials"}
              trigger={
                <IconButton
                  size="sm"
                  variant="outline"
                  aria-label={locale === "vi" ? "Mở menu" : "Open menu"}
                >
                  <MenuIcon size={16} />
                </IconButton>
              }
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  {MOBILE_NAV.map((id) => (
                    <Button
                      key={id}
                      variant={activePage === id ? "primary" : "outline"}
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
                        variant={theme === mat.id ? "primary" : "outline"}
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
