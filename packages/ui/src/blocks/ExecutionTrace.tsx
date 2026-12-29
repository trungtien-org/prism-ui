"use client";
/**
 * @registry
 * name="execution-trace"
 * type="block"
 * title="ExecutionTrace"
 * description="Step-by-step AI agent execution trace inspector with proportional latency bars, token metrics, status icons, and expandable JSON payload details."
 */
import * as React from "react";
import { ActivityIcon, CheckIcon, ChevronDownIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export interface TraceSpan {
  id: string;
  name: string;
  kind: "llm" | "tool" | "verify";
  durationMs: number;
  tokens: number;
  status: "ok" | "running" | "error";
  detail: string;
}

export interface ExecutionTraceProps {
  traceId?: string;
  spans?: readonly TraceSpan[];
  className?: string;
}

const DEFAULT_SPANS: readonly TraceSpan[] = [
  {
    id: "s1",
    name: "list_materials_and_tokens",
    kind: "tool",
    durationMs: 42,
    tokens: 310,
    status: "ok",
    detail: '{"materials": 5, "lightModes": ["pointer","ambient","fixed"]}',
  },
  {
    id: "s2",
    name: "Synthesize Optical Glass Card",
    kind: "llm",
    durationMs: 680,
    tokens: 1420,
    status: "ok",
    detail: "Generated OpticalCard + specular rim with WCAG 2.2 AA floor (6.8:1).",
  },
  {
    id: "s3",
    name: "audit-wcag-contrast",
    kind: "verify",
    durationMs: 118,
    tokens: 185,
    status: "ok",
    detail: '{"reducedTransparency": true, "reducedMotion": true, "violations": 0}',
  },
];

export function ExecutionTrace({
  traceId = "tr_01J9PRISM",
  spans = DEFAULT_SPANS,
  className,
}: ExecutionTraceProps) {
  const { playSound } = usePrism();
  const [openId, setOpenId] = React.useState<string | null>(spans[0]?.id ?? null);

  const totalMs = spans.reduce((sum, s) => sum + s.durationMs, 0);
  const totalTokens = spans.reduce((sum, s) => sum + s.tokens, 0);
  const maxMs = Math.max(1, ...spans.map((s) => s.durationMs));

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-3.5 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ActivityIcon size={16} className="text-[var(--prism-accent)]" />
          <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
            Agent Execution Trace
          </h3>
          <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
            {traceId}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="glass">{totalMs}ms</Badge>
          <Badge variant="accent">{totalTokens.toLocaleString("en-US")} tok</Badge>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {spans.map((span) => {
          const expanded = openId === span.id;
          const barPct = Math.max(10, Math.round((span.durationMs / maxMs) * 100));
          return (
            <div
              key={span.id}
              className="prism-inset overflow-hidden rounded-[var(--prism-radius-md)]"
            >
              <button
                type="button"
                onClick={() => {
                  playSound("soft");
                  setOpenId(expanded ? null : span.id);
                }}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--prism-surface-subtle)]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--prism-success-soft)] text-[var(--prism-success)]">
                    <CheckIcon size={11} />
                  </span>
                  <span className="prism-mono rounded-md bg-[var(--prism-surface)] px-1.5 py-0.5 text-[11px] uppercase text-[var(--prism-accent)]">
                    {span.kind}
                  </span>
                  <span className="truncate text-xs font-semibold text-[var(--prism-fg)]">
                    {span.name}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[var(--prism-surface-subtle)] sm:block">
                    <div
                      className="h-full rounded-full bg-[var(--prism-accent)]"
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                  <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
                    {span.durationMs}ms
                  </span>
                  <ChevronDownIcon
                    size={13}
                    className={cn(
                      "text-[var(--prism-muted)] transition-transform",
                      expanded && "rotate-180",
                    )}
                  />
                </div>
              </button>

              {expanded ? (
                <div className="border-t border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-3.5 py-2.5">
                  <p className="prism-mono break-all text-[11px] leading-relaxed text-[var(--prism-fg-secondary)]">
                    {span.detail}
                  </p>
                  <p className="prism-mono mt-1.5 text-[11px] text-[var(--prism-muted)]">
                    Tokens consumed: {span.tokens} · Status: {span.status}
                  </p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
