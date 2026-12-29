import * as React from "react";
import {
  Badge,
  CheckIcon,
  CodeBlock,
  CodeIcon,
  CopyIcon,
  TerminalIcon,
  cn,
  usePrism,
} from "prism-ui";
import type { Locale } from "../i18n/translations";
import type { ShowcaseItem } from "../data/showcase-types";

interface ShowcaseCardProps {
  item: ShowcaseItem;
  locale: Locale;
}

export function ShowcaseCard({ item, locale }: ShowcaseCardProps) {
  const { playSound } = usePrism();
  const [showCode, setShowCode] = React.useState(false);
  const [copiedCli, setCopiedCli] = React.useState(false);
  const cliCmd = `npx @prism-ui/cli add ${item.slug}`;

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCmd);
    } catch {
      // ignore in headless/non-https
    }
    playSound("confirm");
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1500);
  };

  return (
    <article
      id={`item-${item.slug}`}
      data-showcase-slug={item.slug}
      data-showcase-group={item.group}
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        item.span === "full" && "lg:col-span-2",
      )}
    >
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
            <h3 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
              {locale === "vi" ? item.titleVi : item.title}
            </h3>
            <span className="prism-mono rounded-lg border border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-2 py-0.5 text-[11px] font-medium text-[var(--prism-accent)]">
              {item.slug}
            </span>
            <Badge variant="glass">
              {locale === "vi" ? item.categoryVi : item.category}
            </Badge>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyCli}
              title={cliCmd}
              className="prism-focus-ring inline-flex h-7.5 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] px-2.5 text-[11px] font-medium text-[var(--prism-fg)] transition-colors hover:border-[var(--prism-accent)]"
            >
              {copiedCli ? (
                <>
                  <CheckIcon size={12} className="text-[var(--prism-success)]" />
                  <span>{locale === "vi" ? "Đã chép CLI" : "CLI Copied"}</span>
                </>
              ) : (
                <>
                  <TerminalIcon size={12} className="text-[var(--prism-accent)]" />
                  <span className="hidden sm:inline">CLI</span>
                  <CopyIcon size={11} className="opacity-70" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playSound("soft");
                setShowCode((s) => !s);
              }}
              aria-expanded={showCode}
              className={cn(
                "prism-focus-ring inline-flex h-7.5 cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 text-[11px] font-medium transition-colors",
                showCode
                  ? "border-[var(--prism-accent)] bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                  : "border-[var(--prism-border)] bg-[var(--prism-surface-subtle)] text-[var(--prism-fg)] hover:border-[var(--prism-border-strong)]",
              )}
            >
              <CodeIcon size={12} />
              <span>
                {showCode
                  ? locale === "vi"
                    ? "Ẩn JSX"
                    : "Hide JSX"
                  : "JSX"}
              </span>
            </button>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
          {locale === "vi" ? item.descriptionVi : item.description}
        </p>
      </div>

      {/* Live Interactive Stage */}
      <div className="prism-inset flex min-h-28 w-full items-center justify-center rounded-[var(--prism-radius-md)] p-4">
        <div className="w-full">{item.renderDemo(locale)}</div>
      </div>

      {/* Expandable JSX + CLI Drawer */}
      {showCode ? (
        <div className="flex flex-col gap-2">
          <div className="prism-inset flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs">
            <code className="prism-mono truncate text-[var(--prism-accent)]">
              {cliCmd}
            </code>
            <button
              type="button"
              onClick={handleCopyCli}
              className="cursor-pointer text-[11px] font-semibold text-[var(--prism-fg)] hover:text-[var(--prism-accent)]"
            >
              {copiedCli
                ? locale === "vi"
                  ? "Đã chép"
                  : "Copied"
                : locale === "vi"
                  ? "Chép"
                  : "Copy"}
            </button>
          </div>
          <CodeBlock code={item.code} language="tsx" filename={`${item.slug}.tsx`} />
        </div>
      ) : null}
    </article>
  );
}
