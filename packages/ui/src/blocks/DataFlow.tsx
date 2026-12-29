"use client";
/**
 * @registry
 * name="data-flow"
 * type="block"
 * title="DataFlow"
 * description="Interactive optical pipeline graph with luminous SVG bezier light beams, selectable refractive nodes, and live telemetry readout."
 */
import * as React from "react";
import { ActivityIcon, CpuIcon, LayersIcon, SparklesIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export interface DataFlowNode {
  id: string;
  label: string;
  subtitle: string;
  x: number;
  y: number;
  status?: "active" | "idle" | "warning";
  metric?: string;
}

export interface DataFlowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface DataFlowProps {
  title?: string;
  nodes?: readonly DataFlowNode[];
  edges?: readonly DataFlowEdge[];
  className?: string;
}

const DEFAULT_NODES: readonly DataFlowNode[] = [
  { id: "ingest", label: "Pointer Rig", subtitle: "60fps rAF stream", x: 14, y: 50, status: "active", metric: "1.2ms" },
  { id: "optics", label: "Optics Solver", subtitle: "IOR 1.48 shader", x: 39, y: 24, status: "active", metric: "0.4ms" },
  { id: "contrast", label: "WCAG Guard", subtitle: "4.5:1 floor check", x: 39, y: 76, status: "active", metric: "Pass" },
  { id: "compose", label: "Surface Specular", subtitle: "5 materials sync", x: 65, y: 50, status: "active", metric: "100%" },
  { id: "render", label: "Viewport Output", subtitle: "GPU composited", x: 87, y: 50, status: "active", metric: "60fps" },
];

const DEFAULT_EDGES: readonly DataFlowEdge[] = [
  { from: "ingest", to: "optics" },
  { from: "ingest", to: "contrast" },
  { from: "optics", to: "compose" },
  { from: "contrast", to: "compose" },
  { from: "compose", to: "render" },
];

export function DataFlow({
  title = "Optical Signal Pipeline",
  nodes = DEFAULT_NODES,
  edges = DEFAULT_EDGES,
  className,
}: DataFlowProps) {
  const { playSound } = usePrism();
  const [selectedId, setSelectedId] = React.useState<string>(nodes[0]?.id ?? "");
  const nodeMap = React.useMemo(
    () => new Map(nodes.map((n) => [n.id, n])),
    [nodes],
  );
  const selected = nodeMap.get(selectedId) ?? nodes[0];

  const icons = [ActivityIcon, SparklesIcon, LayersIcon, CpuIcon];

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
            {title}
          </h3>
          <p className="text-xs text-[var(--prism-muted)]">
            Click any optical node to inspect live beam telemetry.
          </p>
        </div>
        {selected ? (
          <Badge variant="accent" dot>
            {selected.label}: {selected.metric ?? selected.status}
          </Badge>
        ) : null}
      </div>

      <div className="prism-inset relative h-64 w-full overflow-hidden rounded-[var(--prism-radius-lg)]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="prism-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--prism-accent)" stopOpacity="0.25" />
              <stop offset="50%" stopColor="var(--prism-accent)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--prism-specular)" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          {edges.map((edge) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const cx = (from.x + to.x) / 2;
            const d = `M ${from.x} ${from.y} C ${cx} ${from.y}, ${cx} ${to.y}, ${to.x} ${to.y}`;
            const isActive = selectedId === edge.from || selectedId === edge.to;
            return (
              <path
                key={`${edge.from}-${edge.to}`}
                d={d}
                fill="none"
                stroke={isActive ? "url(#prism-beam-grad)" : "var(--prism-border-strong)"}
                strokeWidth={isActive ? "1.1" : "0.65"}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {nodes.map((node, idx) => {
          const Icon = icons[idx % icons.length];
          const active = selectedId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => {
                playSound("glass");
                setSelectedId(node.id);
              }}
              style={{
                left: `calc(${node.x}% - 64px)`,
                top: `calc(${node.y}% - 22px)`,
              }}
              className={cn(
                "prism-surface prism-focus-ring absolute cursor-pointer rounded-2xl px-3 py-2 text-left transition-[transform,border-color,box-shadow]",
                active
                  ? "z-10 scale-105 border-[var(--prism-accent)] shadow-[0_0_24px_-4px_var(--prism-accent-glow)]"
                  : "hover:border-[var(--prism-border-strong)]",
              )}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
                  <Icon size={13} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold whitespace-nowrap text-[var(--prism-fg)]">
                    {node.label}
                  </p>
                  <p className="prism-mono text-[11px] whitespace-nowrap text-[var(--prism-muted)]">
                    {node.metric ?? node.subtitle}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selected ? (
        <div className="prism-inset flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-xs">
          <span className="font-semibold text-[var(--prism-fg)]">
            Selected: {selected.label}
          </span>
          <span className="text-[var(--prism-muted)]">{selected.subtitle}</span>
          <span className="prism-mono font-semibold text-[var(--prism-accent)]">
            {selected.metric ?? "Nominal"}
          </span>
        </div>
      ) : null}
    </div>
  );
}
