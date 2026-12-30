import * as React from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  CodeBlock,
  CodeIcon,
  CopyField,
  CopyIcon,
  TerminalIcon,
  cn,
  usePrism,
} from "@trungtien-org/prism-ui";
import type { Locale } from "../i18n/translations";
import type { ShowcaseItem } from "../data/showcase-types";
import { copyTextSafely } from "../lib/clipboard";
import { useRouter } from "../lib/router";

interface ShowcaseCardProps {
  item: ShowcaseItem;
  locale: Locale;
}

const REGISTRY_BASE = "https://trungtien-org.github.io/prism-ui/r";

export function ShowcaseCard({ item, locale }: ShowcaseCardProps) {
  const { playSound } = usePrism();
  const { navigate, hrefFor } = useRouter();
  const [showCode, setShowCode] = React.useState(false);
  const [copiedCli, setCopiedCli] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE}/${item.slug}.json`;

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyCli = async () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const ok = await copyTextSafely(shadcnCmd);
    if (ok) {
      playSound("confirm");
      setCopiedCli("copied");
      timerRef.current = setTimeout(() => setCopiedCli("idle"), 1600);
    } else {
      playSound("error");
      setCopiedCli("error");
      timerRef.current = setTimeout(() => setCopiedCli("idle"), 3000);
    }
  };

  return (
    <article
      id={`item-${item.slug}`}
      data-showcase-slug={item.slug}
      data-showcase-group={item.group}
      className={cn(
        "prism-doc-surface flex min-w-0 flex-col gap-4 rounded-[var(--prism-radius-lg)] p-5",
        item.span === "full" && "lg:col-span-2",
      )}
    >
      {/* Calm Header — title & plain category, uncluttered action controls */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-2">
              <a
                href={hrefFor(`/docs/${item.slug}`)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  playSound("soft");
                  navigate(`/docs/${item.slug}`);
                }}
                className="prism-focus-ring group inline-flex items-center gap-1 rounded"
              >
                <h2 className="prism-display text-base font-semibold text-[var(--prism-fg)] group-hover:text-[var(--prism-accent)]">
                  {locale === "vi" ? item.titleVi : item.title}
                </h2>
              </a>
              <span className="text-xs text-[var(--prism-muted)]">
                {locale === "vi" ? item.categoryVi : item.category}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={hrefFor(`/docs/${item.slug}`)}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                playSound("soft");
                navigate(`/docs/${item.slug}`);
              }}
              className="prism-press-chip prism-touch-target prism-focus-ring inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--prism-border)] bg-[var(--prism-surface-solid)] px-2.5 text-xs font-medium text-[var(--prism-fg)] transition-colors hover:border-[var(--prism-accent)]"
            >
              <span>{locale === "vi" ? "Tài liệu" : "Docs"}</span>
              <ArrowRightIcon size={12} />
            </a>

            <button
              type="button"
              onClick={handleCopyCli}
              title={shadcnCmd}
              aria-label={locale === "vi" ? `Chép lệnh cài ${item.slug}` : `Copy install command for ${item.slug}`}
              className="prism-press-chip prism-touch-target prism-focus-ring inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--prism-border)] bg-[var(--prism-surface-solid)] px-2.5 text-xs font-medium text-[var(--prism-fg-secondary)] transition-colors hover:border-[var(--prism-border-strong)] hover:text-[var(--prism-fg)]"
            >
              {copiedCli === "copied" ? (
                <>
                  <CheckIcon size={12} className="text-[var(--prism-success)]" />
                  <span>{locale === "vi" ? "Đã chép" : "Copied"}</span>
                </>
              ) : copiedCli === "error" ? (
                <span className="text-[var(--prism-danger)]">
                  {locale === "vi" ? "Lỗi chép" : "Failed"}
                </span>
              ) : (
                <>
                  <TerminalIcon size={12} />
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
                "prism-press-chip prism-touch-target prism-focus-ring inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
                showCode
                  ? "border-[var(--prism-accent)] bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]"
                  : "border-[var(--prism-border)] bg-[var(--prism-surface-solid)] text-[var(--prism-fg-secondary)] hover:border-[var(--prism-border-strong)] hover:text-[var(--prism-fg)]",
              )}
            >
              <CodeIcon size={12} />
              <span>{showCode ? (locale === "vi" ? "Ẩn" : "Hide") : "JSX"}</span>
            </button>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
          {locale === "vi" ? item.descriptionVi : item.description}
        </p>
      </div>

      {/* Live Interactive Optical Stage */}
      <div className="prism-well flex min-h-28 w-full min-w-0 items-center justify-center rounded-[var(--prism-radius-inner)] p-4">
        <div className="w-full min-w-0">{item.renderDemo(locale)}</div>
      </div>

      {/* Expandable JSX + shadcn Drawer */}
      <div className="prism-fold" data-open={showCode ? "true" : "false"}>
        <div className={cn("flex min-w-0 flex-col gap-2", !showCode && "pointer-events-none")}>
          {showCode ? (
            <>
              <CopyField
                value={shadcnCmd}
                copyLabel={locale === "vi" ? "Chép" : "Copy"}
                copiedLabel={locale === "vi" ? "Đã chép" : "Copied"}
              />
              <CodeBlock code={item.code} language="tsx" filename={`${item.slug}.tsx`} />
            </>
          ) : null}
        </div>
      </div>
    </article>
  );
}
