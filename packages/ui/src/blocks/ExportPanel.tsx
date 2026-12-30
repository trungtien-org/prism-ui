"use client";
/**
 * @registry
 * name="export-panel"
 * type="block"
 * title="ExportPanel"
 * description="Multi-format optical token and component exporter supporting CSS Tokens, JSON, React JSX, and CLI with live Light Rig sync, real clipboard feedback, and file download."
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

const FORMAT_EXT: Record<ExportFormat, { ext: string; mime: string }> = {
  css: { ext: "css", mime: "text/css;charset=utf-8" },
  json: { ext: "json", mime: "application/json;charset=utf-8" },
  jsx: { ext: "tsx", mime: "text/plain;charset=utf-8" },
  cli: { ext: "sh", mime: "text/plain;charset=utf-8" },
};

export function ExportPanel({ className }: ExportPanelProps) {
  const { theme, mode, refraction, lightMode, lightVector, reducedTransparency, playSound } =
    usePrism();
  const [format, setFormat] = React.useState<ExportFormat>("css");
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const snippets: Record<ExportFormat, string> = {
    css: `[data-prism-theme="${theme}"][data-prism-mode="${mode}"] {\n  --prism-refraction-mode: "${refraction}";\n  --prism-light-x: ${lightVector.x}%;\n  --prism-light-y: ${lightVector.y}%;\n  --prism-light-angle: ${Math.round(lightVector.angle)}deg;\n  --prism-light-intensity: ${lightVector.intensity};\n}`,
    json: JSON.stringify(
      {
        theme,
        mode,
        refraction,
        lightMode,
        lightAngle: Math.round(lightVector.angle),
        lightIntensity: lightVector.intensity,
        reducedTransparency,
      },
      null,
      2,
    ),
    jsx: `<PrismProvider\n  defaultTheme="${theme}"\n  defaultMode="${mode}"\n  defaultLightMode="${lightMode}"\n  defaultRefraction="${refraction}"${reducedTransparency ? "\n  defaultReducedTransparency" : ""}\n>\n  <OpticalCard tilt>Ready</OpticalCard>\n</PrismProvider>`,
    cli: `npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json\nnpx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/spatial-toolbar.json`,
  };

  const activeSnippet = snippets[format];

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(activeSnippet);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok && typeof document !== "undefined" && typeof document.execCommand === "function") {
      try {
        const ta = document.createElement("textarea");
        ta.value = activeSnippet;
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

  const handleDownload = () => {
    if (typeof document === "undefined" || typeof URL === "undefined") return;
    const { ext, mime } = FORMAT_EXT[format];
    const blob = new Blob([activeSnippet], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `prism-tokens-${theme}-${mode}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    playSound("confirm");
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

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="prism-mono text-[11px] text-[var(--prism-muted)]">
          Synced: {theme} / {mode} · {Math.round(lightVector.angle)}°
        </span>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={handleDownload}>
            <DownloadIcon size={14} />
            <span>Download .{FORMAT_EXT[format].ext}</span>
          </Button>
          <Button size="sm" variant="primary" onClick={handleCopy}>
            {copyStatus === "copied" ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
            <span>
              {copyStatus === "copied"
                ? "Copied"
                : copyStatus === "error"
                  ? "Copy failed"
                  : `Copy ${format.toUpperCase()}`}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
