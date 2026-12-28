import * as React from "react";
import {
  PRISM_THEME_IDS,
  PrismProvider,
  usePrism,
  type PrismMode,
  type PrismTheme,
} from "prism-ui";
import { Navbar } from "./components/Navbar";
import { COPY, type Locale, type PageId } from "./i18n/translations";
import { BlocksPage } from "./pages/BlocksPage";
import { ComponentsPage } from "./pages/ComponentsPage";
import { EcosystemPage } from "./pages/EcosystemPage";
import { HomePage } from "./pages/HomePage";
import { StudiosPage } from "./pages/StudiosPage";
import { TemplatesPage } from "./pages/TemplatesPage";

const VALID_PAGES: readonly PageId[] = [
  "home",
  "components",
  "blocks",
  "studios",
  "templates",
  "ecosystem",
];

function readInitialQuery() {
  if (typeof window === "undefined") {
    return {
      theme: "liquid-glass" as PrismTheme,
      mode: "dark" as PrismMode,
      locale: "en" as Locale,
      page: "home" as PageId,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get("theme") as PrismTheme | null;
  const rawMode = params.get("mode") as PrismMode | null;
  const rawLang = params.get("lang") as Locale | null;
  const rawPage = params.get("page") as PageId | null;

  return {
    theme:
      rawTheme && PRISM_THEME_IDS.includes(rawTheme) ? rawTheme : "liquid-glass",
    mode: rawMode === "light" || rawMode === "dark" ? rawMode : "dark",
    locale: rawLang === "vi" || rawLang === "en" ? rawLang : "en",
    page: rawPage && VALID_PAGES.includes(rawPage) ? rawPage : "home",
  };
}

function PrismShowcaseShell({
  initialLocale,
  initialPage,
}: {
  initialLocale: Locale;
  initialPage: PageId;
}) {
  const [locale, setLocale] = React.useState<Locale>(initialLocale);
  const [page, setPage] = React.useState<PageId>(initialPage);
  const { theme, mode } = usePrism();
  const t = COPY[locale];

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handlePageChange = (next: PageId) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="prism-canvas flex min-h-screen flex-col">
      <Navbar
        page={page}
        onPageChange={handlePageChange}
        locale={locale}
        onLocaleChange={setLocale}
      />

      <main className="flex-1 px-4 sm:px-6">
        {page === "home" ? (
          <HomePage locale={locale} onNavigate={handlePageChange} />
        ) : null}
        {page === "components" ? <ComponentsPage locale={locale} /> : null}
        {page === "blocks" ? <BlocksPage locale={locale} /> : null}
        {page === "studios" ? <StudiosPage locale={locale} /> : null}
        {page === "templates" ? <TemplatesPage locale={locale} /> : null}
        {page === "ecosystem" ? <EcosystemPage locale={locale} /> : null}
      </main>

      <footer className="border-t border-[var(--prism-border)] px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
              Prism UI · <span className="prism-mono text-xs text-[var(--prism-accent)]">{theme} / {mode}</span>
            </p>
            <p className="mt-1 text-xs text-[var(--prism-muted)]">{t.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--prism-muted)]">
            <a
              href="https://github.com/trungtien-org/prism-ui"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--prism-fg)]"
            >
              GitHub
            </a>
            <a href="./r/registry.json" className="hover:text-[var(--prism-fg)]">
              Registry JSON
            </a>
            <a href="./llms.txt" className="hover:text-[var(--prism-fg)]">
              llms.txt
            </a>
            <span>{t.footer.rights}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function App() {
  const initial = React.useMemo(() => readInitialQuery(), []);

  return (
    <PrismProvider
      defaultTheme={initial.theme}
      defaultMode={initial.mode}
      defaultLightMode="pointer"
      defaultRefraction="subtle"
    >
      <PrismShowcaseShell
        initialLocale={initial.locale}
        initialPage={initial.page}
      />
    </PrismProvider>
  );
}
