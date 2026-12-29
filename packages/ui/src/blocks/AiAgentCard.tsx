"use client";
/**
 * @registry
 * name="ai-agent-card"
 * type="block"
 * title="AiAgentCard"
 * description="Autonomous AI agent telemetry card with reactive optical orb status (idle, thinking, tool-call, streaming), active tool pill, token throughput, and interactive state controls."
 */
import * as React from "react";
import { CpuIcon, PauseIcon, PlayIcon, SparklesIcon, ZapIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";

export type AiAgentStatus = "idle" | "thinking" | "tool-call" | "streaming";

export interface AiAgentCardProps {
  name?: string;
  model?: string;
  initialStatus?: AiAgentStatus;
  activeTool?: string;
  tokensPerSec?: number;
  summary?: string;
  className?: string;
}

const STATUS_META: Record<
  AiAgentStatus,
  { label: string; tone: "glass" | "accent" | "warning" | "success" }
> = {
  idle: { label: "Standby", tone: "glass" },
  thinking: { label: "Reasoning", tone: "accent" },
  "tool-call": { label: "Tool Call", tone: "warning" },
  streaming: { label: "Streaming", tone: "success" },
};

const CYCLE: readonly AiAgentStatus[] = ["thinking", "tool-call", "streaming", "idle"];

export function AiAgentCard({
  name = "Prism Optics Architect",
  model = "claude-4.5 / neon",
  initialStatus = "thinking",
  activeTool = "generate_light_rig_spec",
  tokensPerSec = 148,
  summary = "Synthesizing WCAG-calibrated translucent elevation tokens across 5 architectural materials.",
  className,
}: AiAgentCardProps) {
  const { playSound } = usePrism();
  const [status, setStatus] = React.useState<AiAgentStatus>(initialStatus);

  const meta = STATUS_META[status];

  const cycleStatus = () => {
    playSound("glass");
    const next = CYCLE[(CYCLE.indexOf(status) + 1) % CYCLE.length];
    setStatus(next);
  };

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--prism-border-strong)]",
              status !== "idle" && "prism-animate-breathe",
            )}
            style={{
              background:
                "radial-gradient(circle at 30% 30%, var(--prism-specular), var(--prism-accent) 62%, transparent 100%)",
              boxShadow:
                status !== "idle" ? "0 0 22px -2px var(--prism-accent-glow)" : undefined,
            }}
          >
            <SparklesIcon size={18} className="text-[var(--prism-accent-fg)]" />
          </span>
          <div>
            <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
              {name}
            </h3>
            <p className="prism-mono text-[11px] text-[var(--prism-muted)]">{model}</p>
          </div>
        </div>
        <Badge variant={meta.tone} dot>
          {meta.label}
        </Badge>
      </div>

      <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
        {summary}
      </p>

      <div className="grid grid-cols-2 gap-2">
        <div className="prism-inset flex items-center gap-2 rounded-xl px-3 py-2">
          <CpuIcon size={14} className="text-[var(--prism-accent)]" />
          <div className="min-w-0">
            <p className="text-[11px] text-[var(--prism-muted)]">Active Tool</p>
            <p className="prism-mono truncate text-[11px] font-semibold text-[var(--prism-fg)]">
              {status === "idle" ? "none" : activeTool}
            </p>
          </div>
        </div>
        <div className="prism-inset flex items-center gap-2 rounded-xl px-3 py-2">
          <ZapIcon size={14} className="text-[var(--prism-success)]" />
          <div>
            <p className="text-[11px] text-[var(--prism-muted)]">Throughput</p>
            <p className="prism-mono text-[11px] font-semibold text-[var(--prism-fg)]">
              {status === "idle" ? "0 tok/s" : `${tokensPerSec} tok/s`}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1">
          {CYCLE.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => {
                playSound("tick");
                setStatus(st);
              }}
              className={cn(
                "cursor-pointer rounded-lg px-2 py-1 text-[11px] font-medium capitalize transition-colors",
                status === st
                  ? "bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                  : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
              )}
            >
              {st}
            </button>
          ))}
        </div>
        <Button size="xs" variant="glass" onClick={cycleStatus}>
          {status === "idle" ? <PlayIcon size={12} /> : <PauseIcon size={12} />}
          <span>{status === "idle" ? "Resume" : "Step"}</span>
        </Button>
      </div>
    </div>
  );
}
