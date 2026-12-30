import * as React from "react";
import {
  PRISM_THEME_IDS,
  PrismProvider,
  Spinner,
  usePrism,
  type PrismMode,
  type PrismTheme,
} from "@trungtien-org/prism-ui";
import { Navbar } from "./components/Navbar";
import { SpotlightDialog } from "./components/SpotlightDialog";
import { COPY, type Locale, type PageId } from "./i18n/translations";
import { RouterProvider, useRouter, withBase } from "./lib/router";

const HomePage = React.lazy(() =>
  import("./pages/HomePage").then((m) => ({ default: m.HomePage })),
);
const ComponentsPage = React.lazy(() =>
  import("./pages/ComponentsPage").then((m) => ({ default: m.ComponentsPage })),
);
const BlocksPage = React.lazy(() =>
  import("./pages/BlocksPage").then((m) => ({ default: m.BlocksPage })),
);
const ComponentDetailPage = React.lazy(() =>
  import("./pages/ComponentDetailPage").then((m) => ({
    default: m.ComponentDetailPage,
  })),
);
const StudiosPage = React.lazy(() =>
  import("./pages/StudiosPage").then((m) => ({ default: m.StudiosPage })),
);
const TemplatesPage = React.lazy(() =>
  import("./pages/TemplatesPage").then((m) => ({ default: m.TemplatesPage })),
);
const IconsPage = React.lazy(() =>
  import("./pages/IconsPage").then((m) => ({ default: m.IconsPage })),
);
const EcosystemPage = React.lazy(() =>
  import("./pages/EcosystemPage").then((m) => ({ default: m.EcosystemPage })),
);
const ReleasesPage = React.lazy(() =>
  import("./pages/ReleasesPage").then((m) => ({ default: m.ReleasesPage })),
);
const NotFoundPage = React.lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

function readInitialPreferences() {
  if (typeof window === "undefined") {
    return {
      theme: "liquid-glass" as PrismTheme,
      mode: "light" as PrismMode,
      locale: "en" as Locale,
    };
  }
  const params = new URLSearchParams(window.location.search);
  let storedTheme: string | null = null;
  let storedMode: string | null = null;
  let storedLang: string | null = null;
  try {
    storedTheme = window.localStorage.getItem("prism-ui-theme");
    storedMode = window.localStorage.getItem("prism-ui-mode");
    storedLang = window.localStorage.getItem("prism-ui-lang");
  } catch {
    // ignore private browsing storage errors
  }

  const rawTheme = (params.get("theme") || storedTheme) as PrismTheme | null;
  const rawMode = (params.get("mode") || storedMode) as PrismMode | null;
  const rawLang = (params.get("lang") || storedLang) as Locale | null;

  return {
    theme:
      rawTheme && PRISM_THEME_IDS.includes(rawTheme) ? rawTheme : "liquid-glass",
    mode: rawMode === "light" || rawMode === "dark" ? rawMode : "light",
    locale: rawLang === "vi" || rawLang === "en" ? rawLang : "en",
  };
}

function PageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <Spinner size="md" />
    </div>
  );
}

function PrismShowcaseShell({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = React.useState<Locale>(initialLocale);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const { theme, mode } = usePrism();
  const { route, pathname, navigatePage, navigate, hrefFor } = useRouter();
  const t = COPY[locale];

  // Sync <html lang> & persist user preferences across reloads
  React.useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem("prism-ui-theme", theme);
      window.localStorage.setItem("prism-ui-mode", mode);
      window.localStorage.setItem("prism-ui-lang", locale);
    } catch {
      // ignore storage errors
    }
  }, [theme, mode, locale]);

  // Sync ?theme=...&mode=...&lang=... to URL without polluting history
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("theme", theme);
    url.searchParams.set("mode", mode);
    url.searchParams.set("lang", locale);
    url.searchParams.delete("page");
    const nextUrl = `${url.pathname}?${url.searchParams.toString()}${url.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [theme, mode, locale]);

  // Dynamic route-aware document.title & canonical link
  React.useEffect(() => {
    const base = "Prism UI";
    const titles: Record<string, string> = {
      home:
        locale === "vi"
          ? `${base} — Bề mặt Quang học & 5 Chất liệu Vật lý cho React 19`
          : `${base} — Optical Surfaces & 5 Physical Materials for React 19`,
      components: `${t.nav.components} · ${base}`,
      blocks: `${t.nav.blocks} · ${base}`,
      studios: `${t.nav.studios} · ${base}`,
      templates: `${t.nav.templates} · ${base}`,
      icons: `${t.nav.icons} · ${base}`,
      skills: `${t.nav.skills} · ${base}`,
      releases: `${t.nav.releases} · ${base}`,
      "not-found": `404 · ${base}`,
    };
    if (route.page === "doc-detail") {
      document.title = `${route.slug} · Docs · ${base}`;
    } else {
      document.title = titles[route.page] ?? base;
    }

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical && route.page !== "not-found") {
      const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
      canonical.href = `https://trungtien-org.github.io/prism-ui${cleanPath}`;
    }
  }, [route, pathname, locale, t.nav]);

  const activeNav: PageId | null =
    route.page === "doc-detail"
      ? "components"
      : route.page === "not-found"
        ? null
        : route.page;

  return (
    <div className="prism-canvas flex min-h-screen flex-col">
      <Navbar
        activePage={activeNav}
        locale={locale}
        onLocaleChange={setLocale}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <SpotlightDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        locale={locale}
      />

      <main id="main" className="flex-1 px-4 sm:px-6">
        <React.Suspense fallback={<PageFallback />}>
          {route.page === "home" ? (
            <HomePage locale={locale} onNavigate={navigatePage} />
          ) : null}
          {route.page === "components" ? <ComponentsPage locale={locale} /> : null}
          {route.page === "blocks" ? <BlocksPage locale={locale} /> : null}
          {route.page === "doc-detail" ? (
            <ComponentDetailPage slug={route.slug} locale={locale} />
          ) : null}
          {route.page === "studios" ? <StudiosPage locale={locale} /> : null}
          {route.page === "templates" ? <TemplatesPage locale={locale} /> : null}
          {route.page === "icons" ? <IconsPage locale={locale} /> : null}
          {route.page === "skills" ? <EcosystemPage locale={locale} /> : null}
          {route.page === "releases" ? <ReleasesPage locale={locale} /> : null}
          {route.page === "not-found" ? (
            <NotFoundPage rawPath={route.rawPath} locale={locale} />
          ) : null}
        </React.Suspense>
      </main>

      <footer className="border-t border-[var(--prism-border)] bg-[var(--prism-surface-solid)] px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
              Prism UI ·{" "}
              <span className="prism-mono text-xs text-[var(--prism-muted)]">
                {theme} / {mode}
              </span>
            </p>
            <p className="mt-1 text-xs text-[var(--prism-muted)]">{t.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--prism-muted)]">
            <a
              href="https://github.com/trungtien-org/prism-ui"
              target="_blank"
              rel="noreferrer"
              className="prism-focus-ring rounded hover:text-[var(--prism-fg)]"
            >
              GitHub
            </a>
            <a
              href={hrefFor("/releases")}
              onClick={(e) => {
                e.preventDefault();
                navigate("/releases");
              }}
              className="prism-focus-ring rounded hover:text-[var(--prism-fg)]"
            >
              {t.nav.releases}
            </a>
            <a
              href={withBase("/r/registry.json")}
              className="prism-focus-ring rounded hover:text-[var(--prism-fg)]"
            >
              Registry JSON
            </a>
            <a
              href={withBase("/llms.txt")}
              className="prism-focus-ring rounded hover:text-[var(--prism-fg)]"
            >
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
  const initial = React.useMemo(() => readInitialPreferences(), []);

  return (
    <RouterProvider>
      <PrismProvider
        defaultTheme={initial.theme}
        defaultMode={initial.mode}
        defaultLightMode="fixed"
        defaultRefraction="subtle"
      >
        <PrismShowcaseShell initialLocale={initial.locale} />
      </PrismProvider>
    </RouterProvider>
  );
}
