"use client";
/**
 * @registry
 * name="control-center"
 * type="block"
 * title="ControlCenter"
 * description="macOS and visionOS inspired optical control deck with connectivity tiles, interactive brightness, volume, and glass blur sliders."
 */
import * as React from "react";
import {
  BluetoothIcon,
  MoonIcon,
  SparklesIcon,
  SunIcon,
  VolumeOnIcon,
  WifiIcon,
} from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Slider } from "../components/Slider";

export interface ControlCenterProps {
  className?: string;
}

export function ControlCenter({ className }: ControlCenterProps) {
  const { playSound, mode, toggleMode } = usePrism();
  const [wifi, setWifi] = React.useState(true);
  const [bluetooth, setBluetooth] = React.useState(true);
  const [focus, setFocus] = React.useState(false);
  const [brightness, setBrightness] = React.useState(82);
  const [volume, setVolume] = React.useState(64);

  const tiles = [
    {
      id: "wifi",
      label: "Wi-Fi",
      sub: wifi ? "Studio 6E" : "Off",
      active: wifi,
      icon: WifiIcon,
      toggle: () => setWifi((v) => !v),
    },
    {
      id: "bt",
      label: "Bluetooth",
      sub: bluetooth ? "2 Devices" : "Off",
      active: bluetooth,
      icon: BluetoothIcon,
      toggle: () => setBluetooth((v) => !v),
    },
    {
      id: "focus",
      label: "Focus",
      sub: focus ? "Deep Work" : "Off",
      active: focus,
      icon: SparklesIcon,
      toggle: () => setFocus((v) => !v),
    },
    {
      id: "mode",
      label: mode === "dark" ? "Dark Mode" : "Light Mode",
      sub: "Surface",
      active: mode === "dark",
      icon: mode === "dark" ? MoonIcon : SunIcon,
      toggle: () => toggleMode(),
    },
  ];

  return (
    <div
      className={cn(
        "prism-surface-elevated prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="grid grid-cols-2 gap-2.5">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.id}
              type="button"
              aria-pressed={tile.active}
              onClick={() => {
                playSound("toggle");
                tile.toggle();
              }}
              className={cn(
                "prism-interactive prism-focus-ring flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition-[transform,opacity,background-color,border-color,box-shadow]",
                tile.active
                  ? "border-[var(--prism-accent)]/40 bg-[var(--prism-accent-soft)]"
                  : "prism-inset border-[var(--prism-border)]",
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                  tile.active
                    ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] shadow-[0_4px_14px_-2px_var(--prism-accent-glow)]"
                    : "bg-[var(--prism-surface)] text-[var(--prism-muted)]",
                )}
              >
                <Icon size={16} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[var(--prism-fg)]">
                  {tile.label}
                </p>
                <p className="truncate text-[11px] text-[var(--prism-muted)]">
                  {tile.sub}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="prism-inset flex flex-col gap-3.5 rounded-2xl p-4">
        <div className="flex items-center gap-2.5">
          <SunIcon size={15} className="shrink-0 text-[var(--prism-accent)]" />
          <div className="flex-1">
            <Slider
              label="Display Luminance"
              value={brightness}
              onValueChange={setBrightness}
              valueSuffix="%"
            />
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <VolumeOnIcon size={15} className="shrink-0 text-[var(--prism-accent)]" />
          <div className="flex-1">
            <Slider
              label="Acoustic Output"
              value={volume}
              onValueChange={setVolume}
              valueSuffix="%"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
