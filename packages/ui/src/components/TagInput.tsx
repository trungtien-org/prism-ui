"use client";
/**
 * @registry
 * name="tag-input"
 * type="ui"
 * title="TagInput"
 * description="Interactive optical chip and tag input supporting Enter/comma addition, Backspace deletion, duplicate guard, and max-tag limits."
 */
import * as React from "react";
import { CloseIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface TagInputProps {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  className?: string;
}

export function TagInput({
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Add tag and press Enter...",
  maxTags = 12,
  className,
}: TagInputProps) {
  const { playSound } = usePrism();
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const [draft, setDraft] = React.useState("");

  const tags = value !== undefined ? value : internal;

  const commit = (next: string[]) => {
    setInternal(next);
    onValueChange?.(next);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    if (tags.length >= maxTags) return;
    if (tags.some((t) => t.toLowerCase() === clean.toLowerCase())) {
      setDraft("");
      return;
    }
    playSound("tap");
    commit([...tags, clean]);
    setDraft("");
  };

  const removeTag = (tag: string) => {
    playSound("soft");
    commit(tags.filter((t) => t !== tag));
  };

  return (
    <div
      className={cn(
        "prism-inset flex min-h-10.5 flex-wrap items-center gap-1.5 rounded-[var(--prism-radius-sm)] px-2.5 py-1.5 focus-within:border-[var(--prism-accent)]",
        className,
      )}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="prism-surface inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium text-[var(--prism-fg)]"
        >
          <span>{tag}</span>
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            onClick={() => removeTag(tag)}
            className="cursor-pointer rounded-full text-[var(--prism-muted)] hover:text-[var(--prism-danger)]"
          >
            <CloseIcon size={11} />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={draft}
        disabled={tags.length >= maxTags}
        placeholder={tags.length >= maxTags ? `Max ${maxTags} tags` : placeholder}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addTag(draft);
          } else if (e.key === "Backspace" && !draft && tags.length > 0) {
            removeTag(tags[tags.length - 1]);
          }
        }}
        onBlur={() => {
          if (draft.trim()) addTag(draft);
        }}
        className="min-w-28 flex-1 bg-transparent px-1 py-0.5 text-base sm:text-sm text-[var(--prism-fg)] placeholder:text-[var(--prism-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--prism-ring)]"
      />
    </div>
  );
}
