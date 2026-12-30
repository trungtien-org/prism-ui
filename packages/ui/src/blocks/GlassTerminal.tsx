"use client";
/**
 * @registry
 * name="glass-terminal"
 * type="block"
 * title="GlassTerminal"
 * description="Smoked optical glass interactive command-line terminal executing live built-in commands (help, status, theme, ls, prism, clear)."
 */
import * as React from "react";
import { TerminalIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

interface TerminalLine {
  id: string;
  kind: "cmd" | "out" | "accent";
  text: string;
}

export interface GlassTerminalProps {
  title?: string;
  className?: string;
}

export function GlassTerminal({
  title = "prism-shell — zsh",
  className,
}: GlassTerminalProps) {
  const { theme, mode, refraction, playSound } = usePrism();
  const [input, setInput] = React.useState("");
  const [lines, setLines] = React.useState<TerminalLine[]>([
    { id: "init-1", kind: "accent", text: "Prism UI Optical Shell v2.3 · Type 'help' to list commands." },
    { id: "init-2", kind: "out", text: "Ready: 101 registry items · 5 physical materials · MCP stdio online." },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    playSound("tap");

    if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    let response = `Unknown command: '${cmd}'. Try 'help', 'status', 'theme', 'ls', or 'clear'.`;
    let kind: TerminalLine["kind"] = "out";

    if (cmd === "help") {
      response = "Commands: help | status | theme | ls | prism | clear";
      kind = "accent";
    } else if (cmd === "status") {
      response = `Material=${theme} · Mode=${mode} · Refraction=${refraction} · WCAG=AA Pass`;
      kind = "accent";
    } else if (cmd === "theme") {
      response = `Active surface: data-prism-theme="${theme}" data-prism-mode="${mode}"`;
    } else if (cmd === "ls") {
      response = "packages/ui (58 ui, 40 blocks, 76 icons)  packages/cli  apps/web  skills/";
    } else if (cmd === "prism") {
      response = "npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json";
      kind = "accent";
    }

    setLines((prev) => [
      ...prev.slice(-14),
      { id: `c-${Date.now()}`, kind: "cmd", text: `$ ${cmd}` },
      { id: `o-${Date.now() + 1}`, kind, text: response },
    ]);
    setInput("");
  };

  return (
    <div
      className={cn(
        "prism-surface-elevated prism-specular-card flex flex-col overflow-hidden rounded-[var(--prism-radius-xl)]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--prism-danger)]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--prism-warning)]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--prism-success)]/80" />
        </div>
        <span className="prism-mono flex items-center gap-1.5 text-[11px] text-[var(--prism-muted)]">
          <TerminalIcon size={12} />
          {title}
        </span>
        <span className="prism-mono text-[11px] text-[var(--prism-accent)]">{theme}</span>
      </div>

      <div className="prism-mono flex h-48 flex-col gap-1.5 overflow-y-auto p-4 text-xs">
        {lines.map((line) => (
          <div
            key={line.id}
            className={cn(
              "leading-relaxed",
              line.kind === "cmd"
                ? "font-semibold text-[var(--prism-fg)]"
                : line.kind === "accent"
                  ? "text-[var(--prism-accent)]"
                  : "text-[var(--prism-fg-secondary)]",
            )}
          >
            {line.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
        }}
        className="flex items-center gap-2 border-t border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-4 py-2.5"
      >
        <span className="prism-mono text-xs font-bold text-[var(--prism-accent)]">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help', 'status', or 'prism'..."
          className="prism-mono prism-focus-ring w-full rounded bg-transparent px-1 text-base sm:text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)]"
        />
      </form>
    </div>
  );
}
