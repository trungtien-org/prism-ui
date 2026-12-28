/**
 * @registry
 * name="floating-command-orb"
 * type="block"
 * title="FloatingCommandOrb"
 * description="Multi-state optical AI companion sphere (idle, listening, thinking, speaking) with caustic spectral core and specular glass shell."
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

const STATE_RING: Record<OrbState, string> = {
  idle: "from-sky-400/75 via-indigo-400/65 to-cyan-300/70",
  listening: "from-emerald-400/85 via-cyan-400/80 to-sky-400/80",
  thinking: "from-violet-400/90 via-fuchsia-400/80 to-indigo-400/85",
  speaking: "from-amber-300/85 via-rose-400/80 to-violet-400/85",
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
  const { playSound, reducedMotion } = usePrism();
  const orbDims =
    size === "sm" ? "h-14 w-14" : size === "lg" ? "h-24 w-24" : "h-18 w-18";

  return (
    <div className={cn("inline-flex flex-col items-center gap-3", className)}>
      <button
        type="button"
        onClick={() => {
          playSound("glass");
          onActivate?.();
        }}
        aria-label={label ?? `AI Companion (${state})`}
        className={cn(
          "prism-focus-ring group relative flex cursor-pointer items-center justify-center rounded-full border border-white/35 transition-transform duration-300 hover:scale-105 active:scale-95",
          orbDims,
        )}
        style={{
          boxShadow:
            "0 18px 40px -10px var(--prism-accent-glow), inset 0 2px 6px rgba(255,255,255,0.68), inset 0 -6px 14px rgba(15,23,42,0.45)",
        }}
      >
        {/* Spectral refracting interior */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 rounded-full bg-gradient-to-br opacity-90",
            STATE_RING[state],
            !reducedMotion && state === "thinking"
              ? "prism-animate-spin-slow"
              : !reducedMotion
                ? "prism-animate-breathe"
                : "",
          )}
        />
        {/* Inner optical lens caustic */}
        <span
          aria-hidden="true"
          className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_30%_26%,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.22)_40%,rgba(10,16,32,0.32)_100%)] backdrop-blur-[2px]"
        />
        {/* Specular highlight crescent */}
        <span
          aria-hidden="true"
          className="absolute top-[11%] left-[18%] h-[22%] w-[44%] -rotate-18 rounded-full bg-white/75 blur-[1px]"
        />
        <span className="relative z-10 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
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
