import * as React from "react";
import type { PageId } from "../i18n/translations";

export type RouteMatch =
  | { page: "home" }
  | { page: "components" }
  | { page: "blocks" }
  | { page: "doc-detail"; slug: string }
  | { page: "studios" }
  | { page: "templates" }
  | { page: "icons" }
  | { page: "skills" }
  | { page: "releases" }
  | { page: "not-found"; rawPath: string };

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

export function stripBase(pathname: string): string {
  if (BASE && pathname.startsWith(BASE)) {
    const rest = pathname.slice(BASE.length);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname || "/";
}

export function withBase(routePath: string): string {
  const clean = routePath.startsWith("/") ? routePath : `/${routePath}`;
  if (!BASE) return clean;
  return clean === "/" ? `${BASE}/` : `${BASE}${clean}`;
}

export function pageToPath(page: PageId): string {
  switch (page) {
    case "home":
      return "/";
    case "components":
      return "/components";
    case "blocks":
      return "/blocks";
    case "studios":
      return "/studios";
    case "templates":
      return "/templates";
    case "icons":
      return "/icons";
    case "skills":
      return "/skills";
    case "releases":
      return "/releases";
  }
}

export function matchRoute(pathname: string, search = ""): RouteMatch {
  const rel = stripBase(pathname).replace(/\/+$/, "") || "/";

  // Support legacy ?page= deep links seamlessly
  if (rel === "/" && search) {
    const params = new URLSearchParams(search);
    const legacy = params.get("page");
    if (legacy) {
      if (legacy === "components") return { page: "components" };
      if (legacy === "blocks") return { page: "blocks" };
      if (legacy === "studios") return { page: "studios" };
      if (legacy === "templates") return { page: "templates" };
      if (legacy === "icons") return { page: "icons" };
      if (legacy === "skills" || legacy === "ecosystem") return { page: "skills" };
      if (legacy === "releases") return { page: "releases" };
      if (legacy === "home") return { page: "home" };
      return { page: "not-found", rawPath: `/?page=${legacy}` };
    }
  }

  if (rel === "/") return { page: "home" };
  if (rel === "/components") return { page: "components" };
  if (rel === "/blocks") return { page: "blocks" };
  if (rel === "/studios") return { page: "studios" };
  if (rel === "/templates") return { page: "templates" };
  if (rel === "/icons") return { page: "icons" };
  if (rel === "/skills" || rel === "/ecosystem") return { page: "skills" };
  if (rel === "/releases") return { page: "releases" };

  const docsMatch = rel.match(/^\/(?:docs|components)\/([a-z0-9-]+)$/);
  if (docsMatch) {
    return { page: "doc-detail", slug: docsMatch[1] };
  }

  return { page: "not-found", rawPath: rel };
}

export interface RouterContextValue {
  route: RouteMatch;
  pathname: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
  navigatePage: (page: PageId) => void;
  hrefFor: (to: string) => string;
}

const RouterContext = React.createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = React.useState(() =>
    typeof window !== "undefined"
      ? { pathname: window.location.pathname, search: window.location.search }
      : { pathname: "/", search: "" },
  );

  React.useEffect(() => {
    const onPop = () => {
      setLoc({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const hrefFor = React.useCallback((to: string) => {
    const [rawPath, rawSearch] = to.split("?");
    const baseUrl = withBase(rawPath || "/");
    if (typeof window === "undefined") {
      return rawSearch ? `${baseUrl}?${rawSearch}` : baseUrl;
    }
    const current = new URLSearchParams(window.location.search);
    const next = new URLSearchParams(rawSearch || "");
    for (const key of ["theme", "mode", "lang"]) {
      if (!next.has(key) && current.has(key)) {
        next.set(key, current.get(key)!);
      }
    }
    const qs = next.toString();
    return qs ? `${baseUrl}?${qs}` : baseUrl;
  }, []);

  const navigate = React.useCallback(
    (to: string, options?: { replace?: boolean }) => {
      const full = hrefFor(to);
      if (typeof window !== "undefined") {
        if (options?.replace) {
          window.history.replaceState(null, "", full);
        } else {
          window.history.pushState(null, "", full);
        }
        const parsed = new URL(full, window.location.origin);
        setLoc({ pathname: parsed.pathname, search: parsed.search });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [hrefFor],
  );

  const navigatePage = React.useCallback(
    (page: PageId) => {
      navigate(pageToPath(page));
    },
    [navigate],
  );

  const route = React.useMemo(
    () => matchRoute(loc.pathname, loc.search),
    [loc.pathname, loc.search],
  );

  const value = React.useMemo<RouterContextValue>(
    () => ({
      route,
      pathname: stripBase(loc.pathname),
      navigate,
      navigatePage,
      hrefFor,
    }),
    [route, loc.pathname, navigate, navigatePage, hrefFor],
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = React.useContext(RouterContext);
  if (!ctx) {
    throw new Error("useRouter must be used inside <RouterProvider>");
  }
  return ctx;
}
