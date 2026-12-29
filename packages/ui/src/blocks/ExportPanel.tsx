"use client";
/**
 * @registry
 * name="export-panel"
 * type="block"
 * title="ExportPanel"
 * description="Multi-format optical token and component exporter supporting CSS Tokens, JSON, Tailwind v4, and React JSX with live preview and clipboard feedback."
 */
import * as React from "react";
import { CheckIcon, CopyIcon, DownloadIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Button } from "../components/Button";

type ExportFormat = "css" | "json" | "jsx" | "cli";

export interface ExportPanelProps {
  className?: string;
}

export function ExportPanel({ className }: ExportPanelProps) {
  const { theme, mode, refraction, playSound } = usePrism();
  const [format, setFormat] = React.useState<ExportFormat>("css");
  const [copied, setCopied] = React.useState(false);

  const snippets: Record<ExportFormat, string> = {
    css: `[data-prism-theme="${theme}"][data-prism-mode="${mode}"] {\n  --prism-refraction-mode: "${refraction}";\n  --prism-light-angle: 135deg;\n  --prism-light-intensity: 0.82;\n}`,
    json: JSON.stringify(
      {
        theme,
        mode,
        refraction,
        lightMode: "pointer",
        wcagFloor: "AA 4.5:1",
      },
      null,
      2,
    ),
    jsx: `<PrismProvider\n  defaultTheme="${theme}"\n  defaultMode="${mode}"\n  defaultRefraction="${refraction}"\n>\n  <OpticalCard tilt>Ready</OpticalCard>\n</PrismProvider>`,
    cli: `npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json\nnpx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/data-table.json`,
  };

  const activeSnippet = snippets[format];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet);
    } catch {
      // ignore
    }
    playSound("confirm");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <DownloadIcon size={16} className="text-[var(--prism-accent)]" />
          <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
            Optical Token Exporter
          </h3>
        </div>
        <div className="prism-inset inline-flex rounded-xl p-0.5 text-[11px]">
          {(["css", "json", "jsx", "cli"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => {
                playSound("tick");
                setFormat(fmt);
              }}
              className={cn(
                "prism-mono cursor-pointer rounded-lg px-2.5 py-1 font-semibold uppercase transition-colors",
                format === fmt
                  ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                  : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
              )}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      <pre className="prism-inset prism-mono overflow-x-auto rounded-2xl p-3.5 text-xs leading-6 text-[var(--prism-fg)]">
        <code>{activeSnippet}</code>
      </pre>

      <div className="flex items-center justify-between gap-2">
        <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
          Synced to {theme} / {mode}
        </span>
        <Button size="sm" variant="primary" onClick={handleCopy}>
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
          <span>{copied ? "Copied!" : `Copy ${format.toUpperCase()}`}</span>
        </Button>
      </div>
    </div>
  );
}
