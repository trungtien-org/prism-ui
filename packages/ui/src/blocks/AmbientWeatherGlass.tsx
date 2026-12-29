"use client";
/**
 * @registry
 * name="ambient-weather-glass"
 * type="block"
 * title="AmbientWeatherGlass"
 * description="Atmospheric optical glass weather widget with solar halo, crisp tabular temperature, and hourly outlook."
 */
import { CloudSunIcon, DropletIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { OpticalCard } from "./OpticalCard";

export interface HourlyWeatherPoint {
  time: string;
  temp: string;
}

export interface AmbientWeatherGlassProps {
  location?: string;
  condition?: string;
  temperature?: string;
  highLow?: string;
  humidity?: string;
  uvIndex?: string;
  hourly?: readonly HourlyWeatherPoint[];
  className?: string;
}

const DEFAULT_HOURLY: readonly HourlyWeatherPoint[] = [
  { time: "14:00", temp: "27°" },
  { time: "16:00", temp: "26°" },
  { time: "18:00", temp: "24°" },
  { time: "20:00", temp: "22°" },
];

export function AmbientWeatherGlass({
  location = "Đà Lạt, Việt Nam",
  condition = "Clear Optical Mist",
  temperature = "24°",
  highLow = "H 27° · L 16°",
  humidity = "62%",
  uvIndex = "UV 4",
  hourly = DEFAULT_HOURLY,
  className,
}: AmbientWeatherGlassProps) {
  return (
    <OpticalCard className={cn("overflow-hidden", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-[0.06em] text-[var(--prism-muted)]">
            {location}
          </span>
          <span className="prism-display prism-mono text-5xl font-semibold leading-[1.2] text-[var(--prism-fg)]">
            {temperature}
          </span>
          <span className="text-sm font-medium text-[var(--prism-fg-secondary)]">
            {condition}
          </span>
        </div>

        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--prism-accent-soft)] text-[var(--prism-accent)] border border-[var(--prism-border)]">
          <CloudSunIcon size={28} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[var(--prism-muted)]">
        <span className="prism-mono">{highLow}</span>
        <span>·</span>
        <span className="inline-flex items-center gap-1 prism-mono">
          <DropletIcon size={13} /> {humidity}
        </span>
        <span>·</span>
        <span className="prism-mono">{uvIndex}</span>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {hourly.map((point) => (
          <div
            key={point.time}
            className="prism-inset flex flex-col items-center gap-1 rounded-[var(--prism-radius-sm)] py-2.5 text-center"
          >
            <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
              {point.time}
            </span>
            <span className="prism-mono text-sm font-semibold text-[var(--prism-fg)]">
              {point.temp}
            </span>
          </div>
        ))}
      </div>
    </OpticalCard>
  );
}
