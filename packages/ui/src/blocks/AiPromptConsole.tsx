"use client";
/**
 * @registry
 * name="ai-prompt-console"
 * type="block"
 * title="AiPromptConsole"
 * description="High-contrast optical AI assistant chat & prompt orchestration console with model badges, quick prompts, and live message thread."
 */
import * as React from "react";
import { SendIcon, SparklesIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { OpticalCard } from "./OpticalCard";

export interface AiConsoleMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  meta?: string;
}

export interface AiPromptConsoleProps {
  title?: string;
  modelLabel?: string;
  initialMessages?: readonly AiConsoleMessage[];
  suggestions?: readonly string[];
  placeholder?: string;
  onSend?: (prompt: string) => string | void;
  className?: string;
}

const DEFAULT_MESSAGES: readonly AiConsoleMessage[] = [
  {
    id: "m1",
    role: "assistant",
    content:
      "Optical Light Rig calibrated at 135°. Ask me to generate a liquid-glass dashboard, audit WCAG contrast, or switch material tokens.",
    meta: "Prism Copilot · 18ms",
  },
];

export function AiPromptConsole({
  title = "Spatial AI Console",
  modelLabel = "Prism Optical v1",
  initialMessages = DEFAULT_MESSAGES,
  suggestions = [
    "Audit glass contrast floor",
    "Compose Bento metrics layout",
    "Generate MCP config",
  ],
  placeholder = "Ask Prism AI to compose an optical surface...",
  onSend,
  className,
}: AiPromptConsoleProps) {
  const { playSound, theme, mode } = usePrism();
  const [messages, setMessages] = React.useState<AiConsoleMessage[]>([
    ...initialMessages,
  ]);
  const [input, setInput] = React.useState("");

  const submit = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    playSound("confirm");
    const userMsg: AiConsoleMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      meta: "Just now",
    };
    const customReply = onSend?.(text);
    const aiMsg: AiConsoleMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      content:
        typeof customReply === "string"
          ? customReply
          : `Synthesized for active material "${theme}" (${mode} mode): applied 1px specular rim, WCAG >= 4.5:1 contrast floor, and rAF pointer lighting.`,
      meta: `${modelLabel} · ${theme}`,
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  return (
    <OpticalCard className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--prism-border)] pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
            <SparklesIcon size={16} />
          </span>
          <span className="prism-display text-base font-semibold text-[var(--prism-fg)]">
            {title}
          </span>
        </div>
        <Badge variant="accent" dot>
          {modelLabel}
        </Badge>
      </div>

      <div className="flex max-h-64 flex-col gap-3 overflow-y-auto pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex flex-col gap-1 rounded-[var(--prism-radius-md)] px-4 py-3 text-sm leading-relaxed",
              msg.role === "user"
                ? "ml-auto max-w-[85%] bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                : "mr-auto max-w-[90%] prism-inset text-[var(--prism-fg)]",
            )}
          >
            <p>{msg.content}</p>
            {msg.meta ? (
              <span
                className={cn(
                  "prism-mono text-[11px]",
                  msg.role === "user"
                    ? "text-white/75"
                    : "text-[var(--prism-muted)]",
                )}
              >
                {msg.meta}
              </span>
            ) : null}
          </div>
        ))}
      </div>

      {suggestions.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map((sug) => (
            <button
              key={sug}
              type="button"
              onClick={() => submit(sug)}
              className="prism-interactive cursor-pointer rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-3 py-1 text-xs text-[var(--prism-fg-secondary)] hover:text-[var(--prism-fg)]"
            >
              {sug}
            </button>
          ))}
        </div>
      ) : null}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="prism-inset prism-focus-ring h-10 flex-1 rounded-[var(--prism-radius-sm)] px-3.5 text-base sm:text-sm text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)]"
        />
        <Button type="submit" variant="primary" size="md">
          <SendIcon size={15} />
        </Button>
      </form>
    </OpticalCard>
  );
}
