"use client";
/**
 * @registry
 * name="optical-media-player"
 * type="block"
 * title="OpticalMediaPlayer"
 * description="Translucent glass audio/media player with animated acoustic spectrum bars, scrubbing, and playback controls."
 */
import * as React from "react";
import {
  MusicIcon,
  PauseIcon,
  PlayIcon,
  SkipNextIcon,
  SkipPrevIcon,
} from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { LiquidProgressBar } from "../components/LiquidProgressBar";
import { OpticalCard } from "./OpticalCard";

export interface OpticalMediaPlayerProps {
  trackTitle?: string;
  artist?: string;
  album?: string;
  durationSec?: number;
  className?: string;
}

const BARS = [36, 64, 48, 86, 72, 42, 92, 58, 76, 44, 68, 52];

export function OpticalMediaPlayer({
  trackTitle = "Refraction in Kyoto",
  artist = "Atelier Prism Ensemble",
  album = "Spatial Acoustics · 24-bit Lossless",
  durationSec = 234,
  className,
}: OpticalMediaPlayerProps) {
  const { playSound, reducedMotion } = usePrism();
  const [playing, setPlaying] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(86);

  React.useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => (prev + 1 >= durationSec ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, durationSec]);

  const fmt = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <OpticalCard className={cn("flex flex-col gap-5", className)}>
      <div className="flex items-center gap-4">
        <div
          className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/25 text-white shadow-lg"
          style={{
            background:
              "linear-gradient(135deg, var(--prism-accent) 0%, #6366f1 55%, #ec4899 100%)",
          }}
        >
          <MusicIcon size={26} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate prism-display text-base font-semibold text-[var(--prism-fg)]">
            {trackTitle}
          </p>
          <p className="truncate text-sm text-[var(--prism-fg-secondary)]">
            {artist}
          </p>
          <p className="truncate text-xs text-[var(--prism-muted)]">{album}</p>
        </div>
      </div>

      {/* Acoustic spectrum visual */}
      <div
        aria-hidden="true"
        className="prism-inset flex h-12 items-end justify-between gap-1.5 rounded-[var(--prism-radius-md)] px-4 py-2.5"
      >
        {BARS.map((height, idx) => (
          <span
            key={idx}
            className="flex-1 rounded-full bg-[var(--prism-accent)] transition-[transform,opacity,background-color,border-color,box-shadow] duration-300"
            style={{
              height: `${playing && !reducedMotion ? ((height + ((elapsed * 19 + idx * 17) % 35)) % 85) + 15 : Math.round(height * 0.55)}%`,
              opacity: playing ? 0.92 : 0.42,
            }}
          />
        ))}
      </div>

      <LiquidProgressBar
        value={elapsed}
        max={durationSec}
        label={fmt(elapsed)}
        caption={fmt(durationSec)}
        tone="spectrum"
        size="sm"
      />

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous track"
          onClick={() => {
            playSound("tap");
            setElapsed(0);
          }}
          className="prism-surface prism-interactive prism-focus-ring flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--prism-fg)]"
        >
          <SkipPrevIcon size={17} />
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => {
            playSound("glass");
            setPlaying((p) => !p);
          }}
          className="prism-interactive prism-focus-ring flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] shadow-[0_10px_24px_-4px_var(--prism-accent-glow)]"
        >
          {playing ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
        </button>
        <button
          type="button"
          aria-label="Next track"
          onClick={() => {
            playSound("tap");
            setElapsed(Math.min(durationSec - 1, elapsed + 30));
          }}
          className="prism-surface prism-interactive prism-focus-ring flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--prism-fg)]"
        >
          <SkipNextIcon size={17} />
        </button>
      </div>
    </OpticalCard>
  );
}
