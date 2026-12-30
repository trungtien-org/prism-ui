"use client";
/**
 * @registry
 * name="kanban-board"
 * type="block"
 * title="KanbanBoard"
 * description="Layered optical glass Kanban board with interactive column transitions, priority tags, quick card creation, and column counters."
 */
import * as React from "react";
import { ArrowRightIcon, KanbanIcon, PlusIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export type KanbanColumnId = "backlog" | "progress" | "done";

export interface KanbanCardItem {
  id: string;
  title: string;
  tag: string;
  priority: "high" | "medium" | "low";
  column: KanbanColumnId;
}

export interface KanbanBoardProps {
  initialCards?: readonly KanbanCardItem[];
  className?: string;
}

const DEFAULT_CARDS: readonly KanbanCardItem[] = [
  { id: "k1", title: "Calibrate IOR 1.48 caustic rim", tag: "Optics", priority: "high", column: "backlog" },
  { id: "k2", title: "Audit Vietnamese diacritic spacing", tag: "i18n", priority: "medium", column: "backlog" },
  { id: "k3", title: "Ship 25 v2 optical blocks", tag: "v2.0", priority: "high", column: "progress" },
  { id: "k4", title: "Wire MCP registry introspection", tag: "AI", priority: "low", column: "progress" },
  { id: "k5", title: "Verify WCAG AA across 5 materials", tag: "A11y", priority: "medium", column: "done" },
];

const COLUMNS: readonly { id: KanbanColumnId; label: string }[] = [
  { id: "backlog", label: "Queued" },
  { id: "progress", label: "In Focus" },
  { id: "done", label: "Verified" },
];

const NEXT_COLUMN: Record<KanbanColumnId, KanbanColumnId> = {
  backlog: "progress",
  progress: "done",
  done: "backlog",
};

export function KanbanBoard({
  initialCards = DEFAULT_CARDS,
  className,
}: KanbanBoardProps) {
  const { playSound } = usePrism();
  const [cards, setCards] = React.useState<KanbanCardItem[]>(() => [...initialCards]);
  const [draft, setDraft] = React.useState("");

  const advanceCard = (id: string) => {
    playSound("glass");
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, column: NEXT_COLUMN[c.column] } : c)),
    );
  };

  const addCard = (e: React.FormEvent) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    playSound("confirm");
    setCards((prev) => [
      {
        id: `k-${Date.now()}`,
        title,
        tag: "New",
        priority: "medium",
        column: "backlog",
      },
      ...prev,
    ]);
    setDraft("");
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
          <KanbanIcon size={17} className="text-[var(--prism-accent)]" />
          <h3 className="prism-display text-base font-semibold text-[var(--prism-fg)]">
            Spatial Sprint Board
          </h3>
        </div>
        <form onSubmit={addCard} className="flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Quick add card..."
            className="prism-inset h-8.5 w-44 rounded-xl px-3 text-base sm:text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
          />
          <button
            type="submit"
            aria-label="Add card"
            className="prism-interactive inline-flex h-8.5 cursor-pointer items-center gap-1 rounded-xl bg-[var(--prism-accent)] px-3 text-xs font-semibold text-[var(--prism-accent-fg)]"
          >
            <PlusIcon size={13} />
            <span>Add</span>
          </button>
        </form>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {COLUMNS.map((col) => {
          const colCards = cards.filter((c) => c.column === col.id);
          return (
            <div
              key={col.id}
              className="prism-inset flex flex-col gap-2.5 rounded-[var(--prism-radius-lg)] p-3"
            >
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-[var(--prism-fg)]">
                  {col.label}
                </span>
                <span className="prism-mono rounded-full bg-[var(--prism-surface)] px-2 py-0.5 text-[11px] text-[var(--prism-muted)]">
                  {colCards.length}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {colCards.map((card) => (
                  <div
                    key={card.id}
                    className="prism-surface flex flex-col gap-2.5 rounded-2xl p-3"
                  >
                    <p className="text-xs font-medium leading-snug text-[var(--prism-fg)]">
                      {card.title}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <Badge
                          variant={
                            card.priority === "high"
                              ? "danger"
                              : card.priority === "medium"
                                ? "warning"
                                : "glass"
                          }
                        >
                          {card.tag}
                        </Badge>
                      </div>
                      <button
                        type="button"
                        onClick={() => advanceCard(card.id)}
                        className="prism-focus-ring inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-[var(--prism-accent)] hover:bg-[var(--prism-accent-soft)]"
                      >
                        <span>Move</span>
                        <ArrowRightIcon size={11} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
