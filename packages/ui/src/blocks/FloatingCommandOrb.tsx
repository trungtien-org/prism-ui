"use client";
/**
 * @registry
 * name="floating-command-orb"
 * type="block"
 * title="FloatingCommandOrb"
 * description="Multi-state material-aware AI companion sphere (idle, listening, thinking, speaking) adapting to Liquid Glass, Acrylic, Ceramic, Anodized, and Obsidian surfaces."
 */
import { MicIcon, SparklesIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

export interface FloatingCommandOrbProps {
  state?: OrbState;
  size?: "sm" | "md" | "lg";
  label?: string;
  sublabel?: string;
  onActivate?: () => void;
  className?: string;
}

const STATE_VAR: Record<OrbState, string> = {
  idle: "var(--prism-orb-idle)",
  listening: "var(--prism-orb-listening)",
  thinking: "var(--prism-orb-thinking)",
  speaking: "var(--prism-orb-speaking)",
};

const STATE_COPY: Record<OrbState, string> = {
  idle: "Ready · ⌘K",
  listening: "Listening...",
  thinking: "Synthesizing...",
  speaking: "Responding",
};

export function FloatingCommandOrb({
  state = "idle",
  size = "md",
  label,
  sublabel,
  onActivate,
  className,
}: FloatingCommandOrbProps) {
  const { theme, playSound, reducedMotion } = usePrism();
  const orbDims =
    size === "sm" ? "h-14 w-14" : size === "lg" ? "h-24 w-24" : "h-18 w-18";

  const isOpaqueSolid = theme === "ceramic" || theme === "anodized";

  return (
    <div className={cn("inline-flex flex-col items-center gap-3", className)}>
      <button
        type="button"
        onClick={() => {
          playSound(theme === "ceramic" ? "ceramic" : "glass");
          onActivate?.();
        }}
        aria-label={label ?? `AI Companion (${state})`}
        className={cn(
          "prism-focus-ring group relative flex cursor-pointer items-center justify-center rounded-full border transition-transform duration-300 hover:scale-105 active:scale-95",
          orbDims,
        )}
        style={{
          borderColor: "var(--prism-orb-border)",
          boxShadow:
            theme === "obsidian"
              ? "0 16px 36px -8px rgba(0,0,0,0.85), 0 0 0 1px var(--prism-border-strong), inset 0 1px 2px rgba(255,255,255,0.42)"
              : theme === "ceramic"
                ? "8px 10px 24px -4px rgba(60,40,24,0.28), inset 0 2px 4px rgba(255,250,242,0.55), inset 0 -4px 10px rgba(40,20,10,0.32)"
                : "0 18px 40px -10px var(--prism-accent-glow), inset 0 2px 6px rgba(255,255,255,0.62), inset 0 -6px 14px rgba(15,23,42,0.42)",
        }}
      >
        {/* Material-native core surface */}
        <span
          aria-hidden="true"
          style={{ background: STATE_VAR[state] }}
          className={cn(
            "absolute inset-0 rounded-full opacity-95",
            !reducedMotion && state === "thinking"
              ? "prism-animate-spin-slow"
              : !reducedMotion
                ? "prism-animate-breathe"
                : "",
          )}
        />
        {/* Inner optical lens caustic (subtle on solid ceramic/anodized, vivid on glass) */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-[10%] rounded-full",
            isOpaqueSolid
              ? "bg-[radial-gradient(circle_at_30%_26%,rgba(255,255,255,0.34)_0%,transparent_54%,rgba(0,0,0,0.22)_100%)]"
              : "bg-[radial-gradient(circle_at_30%_26%,rgba(255,255,255,0.84)_0%,rgba(255,255,255,0.16)_42%,rgba(10,16,32,0.30)_100%)] backdrop-blur-[2px]",
          )}
        />
        {/* Specular highlight crescent */}
        <span
          aria-hidden="true"
          style={{ background: "var(--prism-specular-soft)" }}
          className={cn(
            "absolute top-[11%] left-[18%] h-[22%] w-[44%] -rotate-18 rounded-full blur-[1px]",
            theme === "ceramic" ? "opacity-45" : "opacity-85",
          )}
        />
        <span
          style={{ color: "var(--prism-orb-fg)" }}
          className="relative z-10 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
        >
          {state === "listening" ? (
            <MicIcon size={size === "lg" ? 26 : 20} />
          ) : (
            <SparklesIcon size={size === "lg" ? 26 : 20} />
          )}
        </span>
      </button>

      {label || sublabel ? (
        <div className="flex flex-col items-center text-center">
          <span className="text-sm font-semibold text-[var(--prism-fg)]">
            {label ?? STATE_COPY[state]}
          </span>
          {sublabel ? (
            <span className="text-xs text-[var(--prism-muted)]">{sublabel}</span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
