"use client";
/**
 * @registry
 * name="optical-404"
 * type="block"
 * title="Optical404"
 * description="Interactive optical 404 recovery screen with a pointer-following refractive lens revealing hidden coordinates and quick path search."
 */
import * as React from "react";
import { ArrowRightIcon, CompassIcon, SearchIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";

export interface Optical404Props {
  pathLabel?: string;
  locale?: "en" | "vi";
  onReturnHome?: () => void;
  onNavigateSuggestion?: (path: string) => void;
  className?: string;
}

const SUGGESTIONS = [
  "/components",
  "/blocks",
  "/studios",
  "/templates",
  "/icons",
  "/skills",
  "/releases",
];

export function Optical404({
  pathLabel = "/optics/unknown-prism",
  locale = "en",
  onReturnHome,
  onNavigateSuggestion,
  className,
}: Optical404Props) {
  const { playSound } = usePrism();
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const [lens, setLens] = React.useState({ x: 52, y: 42 });
  const [query, setQuery] = React.useState("");

  const matches = SUGGESTIONS.filter((s) =>
    s.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(
      12,
      Math.min(88, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100),
    );
    const y = Math.max(
      16,
      Math.min(84, ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100),
    );
    setLens({ x, y });
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      className={cn(
        "prism-surface-elevated prism-specular-card relative flex flex-col items-center justify-center gap-5 overflow-hidden rounded-[var(--prism-radius-xl)] px-6 py-10 text-center",
        className,
      )}
    >
      {/* Pointer-following optical lens */}
      <div
        aria-hidden="true"
        style={{
          left: `calc(${lens.x}% - 72px)`,
          top: `calc(${lens.y}% - 72px)`,
        }}
        className="pointer-events-none absolute h-36 w-36 rounded-full border border-[var(--prism-specular)] bg-[var(--prism-accent-soft)]/50 shadow-[0_0_40px_-6px_var(--prism-accent-glow)] backdrop-blur-md transition-[left,top] duration-75"
      />

      <div className="relative z-10 flex flex-col items-center gap-3">
        <Badge variant="accent" dot>
          {locale === "vi" ? "404 · Khúc Xạ Ngoài Vùng" : "404 · Refracted Out of Bounds"}
        </Badge>
        <div className="prism-display prism-mono text-6xl font-extrabold leading-[1.18] tracking-tight text-[var(--prism-fg)] sm:text-7xl">
          404
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
          {locale === "vi" ? (
            <>
              Di chuyển thấu kính để quét tọa độ (
              <span className="prism-mono">
                {Math.round(lens.x)}%, {Math.round(lens.y)}%
              </span>
              ). Không tìm thấy đường dẫn{" "}
              <code className="prism-mono rounded bg-[var(--prism-surface-inset)] px-1.5 py-0.5 text-[var(--prism-accent)]">
                {pathLabel}
              </code>
              .
            </>
          ) : (
            <>
              Move the optical lens to scan coordinates (
              <span className="prism-mono">
                {Math.round(lens.x)}%, {Math.round(lens.y)}%
              </span>
              ). Path{" "}
              <code className="prism-mono rounded bg-[var(--prism-surface-inset)] px-1.5 py-0.5 text-[var(--prism-accent)]">
                {pathLabel}
              </code>{" "}
              was not found.
            </>
          )}
        </p>

        <div className="prism-inset mt-1 flex h-9.5 w-full max-w-sm items-center gap-2 rounded-xl px-3">
          <SearchIcon size={14} className="text-[var(--prism-muted)]" />
          <input
            type="search"
            aria-label={locale === "vi" ? "Tìm đường dẫn đích" : "Locate a destination route"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === "vi" ? "Tìm đường dẫn nhanh..." : "Locate a destination route..."
            }
            className="prism-focus-ring w-full rounded bg-transparent px-1 text-base sm:text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {matches.map((route) => (
            <button
              key={route}
              type="button"
              onClick={() => {
                playSound("glass");
                onNavigateSuggestion?.(route);
              }}
              className="prism-surface prism-mono prism-focus-ring cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium text-[var(--prism-fg)] hover:border-[var(--prism-accent)]"
            >
              {route}
            </button>
          ))}
        </div>

        <Button
          variant="primary"
          size="sm"
          className="mt-2"
          onClick={() => {
            playSound("confirm");
            onReturnHome?.();
          }}
        >
          <CompassIcon size={14} />
          <span>{locale === "vi" ? "Quay về Trang chủ" : "Return to Showcase"}</span>
          <ArrowRightIcon size={13} />
        </Button>
      </div>
    </div>
  );
}
