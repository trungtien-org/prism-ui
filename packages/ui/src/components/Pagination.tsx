"use client";
/**
 * @registry
 * name="pagination"
 * type="ui"
 * title="Pagination"
 * description="Tactile glass pagination controls with keyboard focus and tabular numerals."
 */
import { ChevronLeftIcon, ChevronRightIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const { playSound } = usePrism();
  const safeTotal = Math.max(1, totalPages);
  const pages = Array.from({ length: safeTotal }, (_, i) => i + 1);

  const go = (next: number) => {
    const clamped = Math.max(1, Math.min(safeTotal, next));
    if (clamped !== page) {
      playSound("tap");
      onPageChange(clamped);
    }
  };

  return (
    <nav
      aria-label="Pagination"
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => go(page - 1)}
        className="prism-surface prism-interactive prism-focus-ring inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-[var(--prism-radius-xs)] text-[var(--prism-fg)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeftIcon size={15} />
      </button>
      {pages.map((num) => (
        <button
          key={num}
          type="button"
          aria-current={num === page ? "page" : undefined}
          onClick={() => go(num)}
          className={cn(
            "prism-interactive prism-focus-ring prism-mono inline-flex h-8.5 min-w-8.5 cursor-pointer items-center justify-center rounded-[var(--prism-radius-xs)] px-2 text-xs font-medium",
            num === page
              ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] shadow-[0_4px_14px_-2px_var(--prism-accent-glow)]"
              : "prism-surface text-[var(--prism-fg-secondary)] hover:text-[var(--prism-fg)]",
          )}
        >
          {num}
        </button>
      ))}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= safeTotal}
        onClick={() => go(page + 1)}
        className="prism-surface prism-interactive prism-focus-ring inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-[var(--prism-radius-xs)] text-[var(--prism-fg)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRightIcon size={15} />
      </button>
    </nav>
  );
}
