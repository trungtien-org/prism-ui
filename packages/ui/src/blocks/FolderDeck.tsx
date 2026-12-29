"use client";
/**
 * @registry
 * name="folder-deck"
 * type="block"
 * title="FolderDeck"
 * description="Subtle 3D layered optical glass folder stack with interactive fan-out selection, document counters, and active folder preview."
 */
import * as React from "react";
import { FileIcon, FolderIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Badge } from "../components/Badge";

export interface FolderDeckItem {
  id: string;
  name: string;
  count: number;
  updated: string;
  previewFiles: readonly string[];
}

export interface FolderDeckProps {
  folders?: readonly FolderDeckItem[];
  className?: string;
}

const DEFAULT_FOLDERS: readonly FolderDeckItem[] = [
  {
    id: "f1",
    name: "Optical Materials",
    count: 5,
    updated: "Just now",
    previewFiles: ["liquid-glass.css", "ceramic.css", "obsidian.css"],
  },
  {
    id: "f2",
    name: "UI Primitives",
    count: 58,
    updated: "12m ago",
    previewFiles: ["ActionButton.tsx", "Combobox.tsx", "OtpInput.tsx"],
  },
  {
    id: "f3",
    name: "Spatial Blocks",
    count: 40,
    updated: "Today",
    previewFiles: ["DataTable.tsx", "ControlCenter.tsx", "Optical404.tsx"],
  },
];

export function FolderDeck({
  folders = DEFAULT_FOLDERS,
  className,
}: FolderDeckProps) {
  const { playSound } = usePrism();
  const [activeId, setActiveId] = React.useState(folders[0]?.id ?? "");
  const active = folders.find((f) => f.id === activeId) ?? folders[0];

  return (
    <div
      className={cn(
        "prism-surface prism-specular-card flex flex-col gap-4 rounded-[var(--prism-radius-xl)] p-5",
        className,
      )}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {folders.map((folder) => {
          const isSelected = folder.id === active?.id;
          return (
            <button
              key={folder.id}
              type="button"
              onClick={() => {
                playSound("glass");
                setActiveId(folder.id);
              }}
              className="group relative cursor-pointer pt-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
            >
              {/* Back layered glass sheets */}
              <span
                aria-hidden="true"
                className={cn(
                  "prism-inset absolute inset-x-3 top-0.5 h-6 rounded-t-2xl transition-transform duration-200",
                  isSelected ? "-translate-y-1.5" : "group-hover:-translate-y-1",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "prism-surface absolute inset-x-1.5 top-1.5 h-6 rounded-t-2xl transition-transform duration-200",
                  isSelected ? "-translate-y-0.5" : "group-hover:-translate-y-0.5",
                )}
              />
              <div
                className={cn(
                  "prism-surface relative flex flex-col gap-2 rounded-2xl p-3.5 transition-[transform,opacity,background-color,border-color,box-shadow]",
                  isSelected &&
                    "border-[var(--prism-accent)] shadow-[0_10px_28px_-8px_var(--prism-accent-glow)]",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
                    <FolderIcon size={16} />
                  </span>
                  <Badge variant={isSelected ? "accent" : "glass"}>
                    {folder.count}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--prism-fg)]">
                    {folder.name}
                  </p>
                  <p className="text-[11px] text-[var(--prism-muted)]">
                    {folder.updated}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {active ? (
        <div className="prism-inset flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-2.5">
          <span className="text-xs font-semibold text-[var(--prism-fg)]">
            {active.name}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {active.previewFiles.map((file) => (
              <span
                key={file}
                className="prism-mono inline-flex items-center gap-1 rounded-lg bg-[var(--prism-surface)] px-2 py-0.5 text-[11px] text-[var(--prism-fg-secondary)]"
              >
                <FileIcon size={11} className="text-[var(--prism-accent)]" />
                {file}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
