"use client";
/**
 * @registry
 * name="code-block"
 * type="ui"
 * title="CodeBlock"
 * description="Optical glass code viewer with line numbers, highlight lines, collapse toggle, one-click copy feedback, and recursive JsonInspector."
 */
import * as React from "react";
import { CheckIcon, ChevronDownIcon, CodeIcon, CopyIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: readonly number[];
  maxCollapsedLines?: number;
  className?: string;
}

export function CodeBlock({
  code,
  language = "tsx",
  filename,
  showLineNumbers = true,
  highlightLines = [],
  maxCollapsedLines,
  className,
}: CodeBlockProps) {
  const { playSound } = usePrism();
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const [expanded, setExpanded] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const lines = React.useMemo(() => code.replace(/\n$/, "").split("\n"), [code]);
  const highlightSet = React.useMemo(() => new Set(highlightLines), [highlightLines]);
  const isCollapsible =
    typeof maxCollapsedLines === "number" && lines.length > maxCollapsedLines;
  const visibleLines =
    isCollapsible && !expanded ? lines.slice(0, maxCollapsedLines) : lines;

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(code);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok && typeof document !== "undefined" && typeof document.execCommand === "function") {
      try {
        const ta = document.createElement("textarea");
        ta.value = code;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      playSound("confirm");
      setCopyStatus("copied");
      timerRef.current = setTimeout(() => setCopyStatus("idle"), 1600);
    } else {
      playSound("error");
      setCopyStatus("error");
      timerRef.current = setTimeout(() => setCopyStatus("idle"), 3000);
    }
  };

  return (
    <div
      className={cn(
        "prism-surface overflow-hidden rounded-[var(--prism-radius-lg)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-3.5 py-2">
        <div className="flex items-center gap-2 text-xs text-[var(--prism-muted)]">
          <CodeIcon size={14} className="text-[var(--prism-accent)]" />
          <span className="prism-mono font-medium text-[var(--prism-fg)]">
            {filename ?? language}
          </span>
          {filename ? (
            <span className="prism-mono rounded-md bg-[var(--prism-surface-inset)] px-1.5 py-0.5 text-[11px] uppercase">
              {language}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="prism-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--prism-border)] bg-[var(--prism-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--prism-fg)] transition-colors hover:border-[var(--prism-border-strong)]"
        >
          {copyStatus === "copied" ? (
            <>
              <CheckIcon size={12} className="text-[var(--prism-success)]" />
              <span>Copied</span>
            </>
          ) : copyStatus === "error" ? (
            <span className="text-[var(--prism-danger)]">Copy failed</span>
          ) : (
            <>
              <CopyIcon size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-3.5">
        <pre className="prism-mono text-xs leading-6 text-[var(--prism-fg)]">
          <code>
            {visibleLines.map((line, idx) => {
              const lineNo = idx + 1;
              const isHighlighted = highlightSet.has(lineNo);
              return (
                <div
                  key={lineNo}
                  className={cn(
                    "flex gap-3 rounded px-1.5",
                    isHighlighted &&
                      "bg-[var(--prism-accent-soft)] text-[var(--prism-fg)]",
                  )}
                >
                  {showLineNumbers ? (
                    <span
                      aria-hidden="true"
                      className="w-6 shrink-0 text-right text-[var(--prism-muted)] select-none opacity-65"
                    >
                      {lineNo}
                    </span>
                  ) : null}
                  <span className="whitespace-pre">{line || " "}</span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>

      {isCollapsible ? (
        <button
          type="button"
          onClick={() => {
            playSound("soft");
            setExpanded((prev) => !prev);
          }}
          className="flex w-full cursor-pointer items-center justify-center gap-1.5 border-t border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] py-1.5 text-xs font-medium text-[var(--prism-accent)] hover:bg-[var(--prism-surface-inset)]"
        >
          <ChevronDownIcon
            size={13}
            className={cn("transition-transform", expanded && "rotate-180")}
          />
          <span>
            {expanded
              ? "Collapse code"
              : `Show all ${lines.length} lines`}
          </span>
        </button>
      ) : null}
    </div>
  );
}

export interface JsonInspectorProps {
  data: unknown;
  name?: string;
  defaultExpandedDepth?: number;
  className?: string;
}

function JsonNode({
  label,
  value,
  depth,
  defaultExpandedDepth,
}: {
  label?: string;
  value: unknown;
  depth: number;
  defaultExpandedDepth: number;
}) {
  const isObject = value !== null && typeof value === "object";
  const [open, setOpen] = React.useState(depth < defaultExpandedDepth);

  if (!isObject) {
    const colorClass =
      typeof value === "string"
        ? "text-[var(--prism-success)]"
        : typeof value === "number"
          ? "text-[var(--prism-accent)]"
          : typeof value === "boolean"
            ? "text-[var(--prism-warning)]"
            : "text-[var(--prism-muted)]";

    return (
      <div className="prism-mono flex items-baseline gap-1.5 py-0.5 text-xs">
        {label !== undefined ? (
          <span className="text-[var(--prism-fg-secondary)]">&quot;{label}&quot;:</span>
        ) : null}
        <span className={colorClass}>
          {typeof value === "string" ? `"${value}"` : String(value)}
        </span>
      </div>
    );
  }

  const isArray = Array.isArray(value);
  const entries = isArray
    ? value.map((v, i) => [String(i), v] as const)
    : Object.entries(value as Record<string, unknown>);

  return (
    <div className="prism-mono text-xs">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex cursor-pointer items-center gap-1 py-0.5 text-left text-[var(--prism-fg)] hover:text-[var(--prism-accent)]"
      >
        <ChevronDownIcon
          size={12}
          className={cn("transition-transform", !open && "-rotate-90")}
        />
        {label !== undefined ? (
          <span className="text-[var(--prism-fg-secondary)]">&quot;{label}&quot;:</span>
        ) : null}
        <span className="text-[var(--prism-muted)]">
          {isArray ? `[${entries.length}]` : `{${entries.length}}`}
        </span>
      </button>
      {open ? (
        <div className="ml-4 border-l border-[var(--prism-border)] pl-3">
          {entries.map(([k, v]) => (
            <JsonNode
              key={k}
              label={isArray ? undefined : k}
              value={v}
              depth={depth + 1}
              defaultExpandedDepth={defaultExpandedDepth}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function JsonInspector({
  data,
  name = "root",
  defaultExpandedDepth = 2,
  className,
}: JsonInspectorProps) {
  return (
    <div
      className={cn(
        "prism-inset rounded-[var(--prism-radius-md)] p-3.5",
        className,
      )}
    >
      <JsonNode
        label={name}
        value={data}
        depth={0}
        defaultExpandedDepth={defaultExpandedDepth}
      />
    </div>
  );
}
