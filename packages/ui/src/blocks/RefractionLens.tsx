"use client";
/**
 * @registry
 * name="refraction-lens"
 * type="block"
 * title="RefractionLens"
 * description="Interactive draggable optical glass lens demonstrating curved bevel highlights, backdrop magnification, and optional SVG displacement."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface RefractionLensProps {
  title?: string;
  subtitle?: string;
  lensSize?: number;
  className?: string;
  children?: React.ReactNode;
}

export function RefractionLens({
  title = "Optical Refraction Stage",
  subtitle = "Drag the glass lens to inspect specular dispersion & contrast floor",
  lensSize = 136,
  className,
  children,
}: RefractionLensProps) {
  const { refraction, playSound } = usePrism();
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = React.useState({ x: 76, y: 54 });
  const [dragging, setDragging] = React.useState(false);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(12, Math.min(88, ((clientX - rect.left) / Math.max(1, rect.width)) * 100));
    const y = Math.max(18, Math.min(82, ((clientY - rect.top) / Math.max(1, rect.height)) * 100));
    setPos({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={(e) => {
        if (!dragging) return;
        updateFromPointer(e.clientX, e.clientY);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className={cn(
        "prism-surface relative h-68 w-full select-none overflow-hidden rounded-[var(--prism-radius-xl)] p-6",
        className,
      )}
    >
      {/* Crisp geometric background artwork to make optical refraction visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            "radial-gradient(circle at 24% 30%, rgba(56,189,248,0.42), transparent 46%), radial-gradient(circle at 76% 68%, rgba(167,139,250,0.40), transparent 48%), repeating-linear-gradient(90deg, var(--prism-border) 0 1px, transparent 1px 28px), repeating-linear-gradient(0deg, var(--prism-border) 0 1px, transparent 1px 28px)",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between pointer-events-none">
        <div>
          <p className="prism-mono text-[11px] uppercase tracking-[0.08em] text-[var(--prism-accent)] font-semibold">
            IOR 1.48 · {refraction.toUpperCase()}
          </p>
          <h4 className="prism-display mt-1 text-xl font-semibold text-[var(--prism-fg)]">
            {title}
          </h4>
          <p className="mt-1 max-w-xs sm:max-w-sm text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
            {subtitle}
          </p>
        </div>

        {children ?? (
          <div className="flex flex-wrap items-center gap-4 text-xs prism-mono text-[var(--prism-fg)]">
            <span className="rounded-full bg-[var(--prism-surface-elevated)] px-3 py-1 border border-[var(--prism-border)]">
              LENS X: {pos.x.toFixed(0)}%
            </span>
            <span className="rounded-full bg-[var(--prism-surface-elevated)] px-3 py-1 border border-[var(--prism-border)]">
              LENS Y: {pos.y.toFixed(0)}%
            </span>
          </div>
        )}
      </div>

      {/* Draggable Optical Lens */}
      <button
        type="button"
        aria-label="Draggable optical refraction lens"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          setDragging(true);
          playSound("glass");
          updateFromPointer(e.clientX, e.clientY);
        }}
        onKeyDown={(e) => {
          const step = 4;
          if (e.key === "ArrowRight") setPos((p) => ({ ...p, x: Math.min(88, p.x + step) }));
          if (e.key === "ArrowLeft") setPos((p) => ({ ...p, x: Math.max(12, p.x - step) }));
          if (e.key === "ArrowDown") setPos((p) => ({ ...p, y: Math.min(82, p.y + step) }));
          if (e.key === "ArrowUp") setPos((p) => ({ ...p, y: Math.max(18, p.y - step) }));
        }}
        style={{
          width: lensSize,
          height: lensSize,
          left: `calc(${pos.x}% - ${Math.round(lensSize / 2)}px)`,
          top: `calc(${pos.y}% - ${Math.round(lensSize / 2)}px)`,
          transform: `scale(${dragging ? 1.05 : 1})`,
          backdropFilter: "blur(3px) saturate(210%) brightness(1.08) contrast(1.06)",
          WebkitBackdropFilter: "blur(3px) saturate(210%) brightness(1.08) contrast(1.06)",
          background: "var(--prism-specular-soft)",
          boxShadow:
            "0 20px 44px -10px rgba(0,0,0,0.42), inset 0 2px 4px rgba(255,255,255,0.85), inset 0 -4px 10px rgba(56,189,248,0.32), inset 2px 0 6px rgba(244,114,182,0.28)",
        }}
        className={cn(
          "prism-refract-lens prism-focus-ring absolute z-20 flex cursor-grab items-center justify-center rounded-full border border-white/60 transition-transform duration-150 active:cursor-grabbing",
        )}
      >
        <span
          aria-hidden="true"
          style={{ background: "var(--prism-specular)" }}
          className="pointer-events-none absolute top-[12%] left-[18%] h-[20%] w-[46%] -rotate-20 rounded-full opacity-65 blur-[2px]"
        />
        <span className="prism-mono rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
          1.48×
        </span>
      </button>
    </div>
  );
}
