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
  onReturnHome?: () => void;
  onNavigateSuggestion?: (path: string) => void;
  className?: string;
}

const SUGGESTIONS = [
  "/components",
  "/blocks",
  "/studios",
  "/templates",
  "/ecosystem",
];

export function Optical404({
  pathLabel = "/optics/unknown-prism",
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
    const x = Math.max(12, Math.min(88, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100));
    const y = Math.max(16, Math.min(84, ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100));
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
          left: `${lens.x}%`,
          top: `${lens.y}%`,
        }}
        className="pointer-events-none absolute h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--prism-specular)] bg-[var(--prism-accent-soft)]/50 shadow-[0_0_40px_-6px_var(--prism-accent-glow)] backdrop-blur-md transition-[left,top] duration-75"
      />

      <div className="relative z-10 flex flex-col items-center gap-3">
        <Badge variant="accent" dot>
          404 · Refracted Out of Bounds
        </Badge>
        <div className="prism-display prism-mono text-6xl font-extrabold tracking-tight text-[var(--prism-fg)] sm:text-7xl">
          404
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
          Move the optical lens to scan coordinates (<span className="prism-mono">{Math.round(lens.x)}%, {Math.round(lens.y)}%</span>). Path{" "}
          <code className="prism-mono rounded bg-[var(--prism-surface-inset)] px-1.5 py-0.5 text-[var(--prism-accent)]">
            {pathLabel}
          </code>{" "}
          was not found.
        </p>

        <div className="prism-inset mt-1 flex h-9.5 w-full max-w-sm items-center gap-2 rounded-xl px-3">
          <SearchIcon size={14} className="text-[var(--prism-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Locate a destination route..."
            className="w-full bg-transparent text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none"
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
              className="prism-surface prism-mono cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium text-[var(--prism-fg)] hover:border-[var(--prism-accent)]"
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
          <span>Return to Showcase</span>
          <ArrowRightIcon size={13} />
        </Button>
      </div>
    </div>
  );
}
