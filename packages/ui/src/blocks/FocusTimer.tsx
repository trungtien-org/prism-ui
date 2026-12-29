"use client";
/**
 * @registry
 * name="focus-timer"
 * type="block"
 * title="FocusTimer"
 * description="Interactive optical Pomodoro focus ring timer with SVG luminous progress arc, Focus/Break presets, play/pause/reset, and session tracking."
 */
import * as React from "react";
import { PauseIcon, PlayIcon, RefreshIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Button } from "../components/Button";

type TimerPreset = "focus" | "short" | "long";

const PRESETS: Record<TimerPreset, { label: string; seconds: number }> = {
  focus: { label: "Focus", seconds: 25 * 60 },
  short: { label: "Short Break", seconds: 5 * 60 },
  long: { label: "Long Break", seconds: 15 * 60 },
};

export interface FocusTimerProps {
  className?: string;
}

export function FocusTimer({ className }: FocusTimerProps) {
  const { playSound } = usePrism();
  const [preset, setPreset] = React.useState<TimerPreset>("focus");
  const [secondsLeft, setSecondsLeft] = React.useState(PRESETS.focus.seconds);
  const [running, setRunning] = React.useState(false);
  const [sessions, setSessions] = React.useState(2);

  React.useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setSessions((s) => s + 1);
          playSound("confirm");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, playSound]);

  const selectPreset = (next: TimerPreset) => {
    playSound("tick");
    setPreset(next);
    setRunning(false);
    setSecondsLeft(PRESETS[next].seconds);
  };

  const total = PRESETS[preset].seconds;
  const pct = 1 - secondsLeft / Math.max(1, total);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col items-center gap-4 rounded-[var(--prism-radius-xl)] p-5 text-center",
        className,
      )}
    >
      <div className="prism-inset inline-flex rounded-full p-1 text-xs">
        {(Object.keys(PRESETS) as TimerPreset[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => selectPreset(key)}
            className={cn(
              "cursor-pointer rounded-full px-3 py-1 font-medium transition-colors",
              preset === key
                ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
            )}
          >
            {PRESETS[key].label}
          </button>
        ))}
      </div>

      <div className="relative flex h-36 w-36 items-center justify-center">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="var(--prism-border)"
            strokeWidth="8"
          />
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="var(--prism-accent)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-300"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="prism-mono text-2xl font-bold text-[var(--prism-fg)] tabular-nums">
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--prism-muted)]">
            Session #{sessions}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="primary"
          onClick={() => {
            playSound("tap");
            setRunning((r) => !r);
          }}
        >
          {running ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
          <span>{running ? "Pause" : "Start Focus"}</span>
        </Button>
        <Button
          size="sm"
          variant="glass"
          aria-label="Reset timer"
          onClick={() => {
            playSound("soft");
            setRunning(false);
            setSecondsLeft(PRESETS[preset].seconds);
          }}
        >
          <RefreshIcon size={14} />
        </Button>
      </div>
    </div>
  );
}
