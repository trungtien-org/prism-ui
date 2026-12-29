"use client";
/**
 * @registry
 * name="light-rig-control-bar"
 * type="block"
 * title="LightRigControlBar"
 * description="Interactive optical Light Rig console controlling pointer/ambient/fixed light mode, azimuth angle, refraction, and tactile sound."
 */
import {
  ApertureIcon,
  CompassIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import type { PrismLightMode, PrismRefraction } from "../lib/types";
import { usePrism } from "../provider/PrismProvider";
import { Slider } from "../components/Slider";

export interface LightRigControlBarProps {
  locale?: "en" | "vi";
  className?: string;
}

export function LightRigControlBar({
  locale = "en",
  className,
}: LightRigControlBarProps) {
  const {
    lightMode,
    setLightMode,
    lightVector,
    setLightVector,
    refraction,
    setRefraction,
    sound,
    setSound,
    playSound,
  } = usePrism();

  const lightModes: Array<{ id: PrismLightMode; label: string }> = [
    { id: "pointer", label: locale === "vi" ? "Theo chuột" : "Pointer" },
    { id: "ambient", label: locale === "vi" ? "Quỹ đạo" : "Ambient" },
    { id: "fixed", label: locale === "vi" ? "Cố định" : "Fixed" },
  ];

  const refractions: Array<{ id: PrismRefraction; label: string }> = [
    { id: "off", label: locale === "vi" ? "Tắt" : "Off" },
    { id: "subtle", label: locale === "vi" ? "Dịu" : "Subtle" },
    { id: "vivid", label: locale === "vi" ? "Sắc nét" : "Vivid" },
  ];

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--prism-fg)]">
          <CompassIcon size={17} className="text-[var(--prism-accent)]" />
          <span>{locale === "vi" ? "Hệ thống Nguồn sáng" : "Optical Light Rig"}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            const next = !sound;
            setSound(next);
            if (next) playSound("confirm");
          }}
          className="prism-interactive prism-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-3 py-1 text-xs font-medium text-[var(--prism-fg)]"
        >
          {sound ? <VolumeOnIcon size={14} /> : <VolumeOffIcon size={14} />}
          <span>
            {sound
              ? locale === "vi"
                ? "Âm thanh: Bật"
                : "Acoustics: On"
              : locale === "vi"
                ? "Âm thanh: Tắt"
                : "Acoustics: Off"}
          </span>
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-[var(--prism-muted)]">
            {locale === "vi" ? "Chế độ chiếu sáng" : "Light Mode"}
          </span>
          <div className="prism-inset grid grid-cols-3 gap-1 rounded-[var(--prism-radius-sm)] p-1">
            {lightModes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  playSound("tap");
                  setLightMode(m.id);
                }}
                className={cn(
                  "cursor-pointer rounded-[var(--prism-radius-xs)] px-2 py-1.5 text-xs font-medium transition-[transform,opacity,background-color,border-color,box-shadow]",
                  lightMode === m.id
                    ? "bg-[var(--prism-surface-elevated)] text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)]"
                    : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--prism-muted)]">
            <ApertureIcon size={13} />
            {locale === "vi" ? "Khúc xạ thấu kính" : "Lens Refraction"}
          </span>
          <div className="prism-inset grid grid-cols-3 gap-1 rounded-[var(--prism-radius-sm)] p-1">
            {refractions.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  playSound("glass");
                  setRefraction(r.id);
                }}
                className={cn(
                  "cursor-pointer rounded-[var(--prism-radius-xs)] px-2 py-1.5 text-xs font-medium transition-[transform,opacity,background-color,border-color,box-shadow]",
                  refraction === r.id
                    ? "bg-[var(--prism-surface-elevated)] text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)]"
                    : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <Slider
            label={locale === "vi" ? "Góc ánh sáng" : "Specular Angle"}
            value={Math.round(lightVector.angle)}
            min={0}
            max={360}
            step={5}
            valueSuffix="°"
            onValueChange={(deg) => {
              setLightMode("fixed");
              const rad = ((deg - 90) * Math.PI) / 180;
              setLightVector({
                angle: deg,
                x: Number((50 + Math.cos(rad) * 38).toFixed(1)),
                y: Number((50 + Math.sin(rad) * 38).toFixed(1)),
              });
            }}
          />
        </div>
      </div>
    </div>
  );
}
