"use client";
/**
 * @registry
 * name="project-checklist"
 * type="block"
 * title="ProjectChecklist"
 * description="Interactive optical milestone checklist with liquid progress indicator, category pills, toggleable tasks, and quick-add input."
 */
import * as React from "react";
import { CheckIcon, PlusIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";
import { LiquidProgressBar } from "../components/LiquidProgressBar";

export interface ChecklistTask {
  id: string;
  label: string;
  tag: string;
  done: boolean;
}

export interface ProjectChecklistProps {
  title?: string;
  initialTasks?: readonly ChecklistTask[];
  className?: string;
}

const DEFAULT_TASKS: readonly ChecklistTask[] = [
  { id: "c1", label: "Lock 5 physical materials × Light/Dark tokens", tag: "Core", done: true },
  { id: "c2", label: "Ship 58 accessible Base UI primitives", tag: "UI", done: true },
  { id: "c3", label: "Verify 100% live web showcase coverage", tag: "Web", done: true },
  { id: "c4", label: "Run Playwright Visual QA across mobile & desktop", tag: "QA", done: false },
];

export function ProjectChecklist({
  title = "Release Launch Checklist",
  initialTasks = DEFAULT_TASKS,
  className,
}: ProjectChecklistProps) {
  const { playSound } = usePrism();
  const [tasks, setTasks] = React.useState<ChecklistTask[]>(() => [...initialTasks]);
  const [draft, setDraft] = React.useState("");

  const completed = tasks.filter((t) => t.done).length;
  const pct = Math.round((completed / Math.max(1, tasks.length)) * 100);

  const toggle = (id: string) => {
    playSound("toggle");
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const label = draft.trim();
    if (!label) return;
    playSound("confirm");
    setTasks((prev) => [
      ...prev,
      { id: `t-${Date.now()}`, label, tag: "Task", done: false },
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
      <div className="flex items-center justify-between gap-2">
        <h3 className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
          {title}
        </h3>
        <Badge variant={pct === 100 ? "success" : "accent"}>
          {completed}/{tasks.length} done
        </Badge>
      </div>

      <LiquidProgressBar value={pct} label="Milestone Completion" tone="spectrum" />

      <div className="flex flex-col gap-2">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => toggle(task.id)}
            className="prism-inset flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors hover:border-[var(--prism-border-strong)]"
          >
            <span className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                  task.done
                    ? "border-[var(--prism-success)] bg-[var(--prism-success)] text-white"
                    : "border-[var(--prism-border-strong)] bg-[var(--prism-surface)]",
                )}
              >
                {task.done ? <CheckIcon size={12} /> : null}
              </span>
              <span
                className={cn(
                  "text-xs font-medium",
                  task.done
                    ? "text-[var(--prism-muted)] line-through"
                    : "text-[var(--prism-fg)]",
                )}
              >
                {task.label}
              </span>
            </span>
            <Badge variant="glass">{task.tag}</Badge>
          </button>
        ))}
      </div>

      <form onSubmit={add} className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add milestone task..."
          className="prism-inset h-9 flex-1 rounded-xl px-3 text-base sm:text-xs text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
        />
        <button
          type="submit"
          aria-label="Add task"
          className="prism-interactive inline-flex h-9 cursor-pointer items-center gap-1 rounded-xl bg-[var(--prism-accent)] px-3 text-xs font-semibold text-[var(--prism-accent-fg)]"
        >
          <PlusIcon size={13} />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
}
