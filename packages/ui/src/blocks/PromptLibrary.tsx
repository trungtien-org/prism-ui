"use client";
/**
 * @registry
 * name="prompt-library"
 * type="block"
 * title="PromptLibrary"
 * description="Filterable optical prompt template gallery with category chips, instant search, and one-click clipboard copy with honest error feedback."
 */
import * as React from "react";
import { CheckIcon, CopyIcon, SearchIcon, SparklesIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export interface PromptTemplateItem {
  id: string;
  title: string;
  category: string;
  prompt: string;
}

export interface PromptLibraryProps {
  templates?: readonly PromptTemplateItem[];
  onSelectPrompt?: (prompt: string) => void;
  className?: string;
}

const DEFAULT_TEMPLATES: readonly PromptTemplateItem[] = [
  {
    id: "p1",
    title: "Liquid Glass Dashboard",
    category: "UI Design",
    prompt: "Create a visionOS-inspired analytics dashboard using PrismProvider liquid-glass, BentoSpotlightGrid, and OpticalChart.",
  },
  {
    id: "p2",
    title: "Contrast Floor Audit",
    category: "Quality",
    prompt: "Verify every translucent surface in {{component}} satisfies 4.5:1 contrast and reduced-transparency fallback.",
  },
  {
    id: "p3",
    title: "Bilingual EN/VI Copy",
    category: "i18n",
    prompt: "Translate UI strings for {{page}} into natural modern Vietnamese with Plus Jakarta Sans + Be Vietnam Pro safe line-height.",
  },
  {
    id: "p4",
    title: "MCP Component Composer",
    category: "AI Ops",
    prompt: "Query prism-ui MCP get_component for data-table and execution-trace, then assemble an agent observability console.",
  },
];

async function copyPromptText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === "undefined" || typeof document.execCommand !== "function") {
    return false;
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function PromptLibrary({
  templates = DEFAULT_TEMPLATES,
  onSelectPrompt,
  className,
}: PromptLibraryProps) {
  const { playSound } = usePrism();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [copyState, setCopyState] = React.useState<{
    id: string;
    status: "copied" | "error";
  } | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(templates.map((t) => t.category)))],
    [templates],
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return templates.filter((t) => {
      if (category !== "All" && t.category !== category) return false;
      if (!q) return true;
      return `${t.title} ${t.category} ${t.prompt}`.toLowerCase().includes(q);
    });
  }, [templates, query, category]);

  const copyPrompt = async (item: PromptTemplateItem) => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const ok = await copyPromptText(item.prompt);
    if (ok) {
      playSound("confirm");
      setCopyState({ id: item.id, status: "copied" });
      onSelectPrompt?.(item.prompt);
      timerRef.current = setTimeout(() => setCopyState(null), 1500);
    } else {
      playSound("error");
      setCopyState({ id: item.id, status: "error" });
      timerRef.current = setTimeout(() => setCopyState(null), 3000);
    }
  };

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SparklesIcon size={16} className="text-[var(--prism-accent)]" />
          <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
            Optical Prompt Library
          </h3>
        </div>
        <div className="prism-inset flex h-8.5 w-full items-center gap-2 rounded-xl px-3 sm:w-56">
          <SearchIcon size={13} className="text-[var(--prism-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prompts..."
            className="w-full bg-transparent text-base sm:text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              playSound("tick");
              setCategory(cat);
            }}
            className={cn(
              "cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
              category === cat
                ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                : "prism-inset text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((item) => {
          const itemStatus = copyState?.id === item.id ? copyState.status : "idle";
          return (
            <div
              key={item.id}
              className="prism-inset flex flex-col justify-between gap-3 rounded-2xl p-3.5"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold text-[var(--prism-fg)]">
                    {item.title}
                  </h4>
                  <Badge variant="glass">{item.category}</Badge>
                </div>
                <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
                  {item.prompt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyPrompt(item)}
                className="prism-surface prism-focus-ring inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-medium text-[var(--prism-fg)] hover:border-[var(--prism-accent)]"
              >
                {itemStatus === "copied" ? (
                  <>
                    <CheckIcon size={12} className="text-[var(--prism-success)]" />
                    <span>Copied</span>
                  </>
                ) : itemStatus === "error" ? (
                  <span className="text-[var(--prism-danger)]">Copy failed — retry</span>
                ) : (
                  <>
                    <CopyIcon size={12} />
                    <span>Copy Prompt</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
