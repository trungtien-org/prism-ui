"use client";
/**
 * @registry
 * name="file-dropzone"
 * type="ui"
 * title="FileDropzone"
 * description="Drag-and-drop optical file upload zone with glowing specular perimeter on drag-over, format and size validation, and removable file queue."
 */
import * as React from "react";
import { CloseIcon, FileIcon, UploadIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface DroppedFileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
}

export interface FileDropzoneProps {
  accept?: string;
  maxSizeMb?: number;
  multiple?: boolean;
  initialFiles?: readonly DroppedFileItem[];
  onFilesChange?: (files: DroppedFileItem[]) => void;
  title?: string;
  subtitle?: string;
  className?: string;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FileDropzone({
  accept = ".png,.jpg,.svg,.pdf,.json",
  maxSizeMb = 20,
  multiple = true,
  initialFiles = [],
  onFilesChange,
  title = "Drop optical assets here, or click to browse",
  subtitle = "Supports SVG, PNG, PDF, JSON up to 20 MB",
  className,
}: FileDropzoneProps) {
  const { playSound } = usePrism();
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [files, setFiles] = React.useState<DroppedFileItem[]>(() => [...initialFiles]);

  const ingest = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    const maxBytes = maxSizeMb * 1024 * 1024;
    const accepted: DroppedFileItem[] = [];

    for (const f of Array.from(fileList)) {
      if (f.size > maxBytes) {
        setError(`"${f.name}" exceeds the ${maxSizeMb} MB limit.`);
        playSound("error");
        continue;
      }
      accepted.push({
        id: `${f.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: f.name,
        size: f.size,
        type: f.type || "application/octet-stream",
        progress: 100,
      });
    }

    if (accepted.length > 0) {
      playSound("confirm");
      const next = multiple ? [...files, ...accepted] : accepted.slice(0, 1);
      setFiles(next);
      onFilesChange?.(next);
    }
  };

  const removeFile = (id: string) => {
    playSound("soft");
    const next = files.filter((f) => f.id !== id);
    setFiles(next);
    onFilesChange?.(next);
  };

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  const handleZoneKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={handleZoneKeyDown}
        onClick={openFilePicker}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          ingest(e.dataTransfer.files);
        }}
        className={cn(
          "prism-surface prism-specular-card prism-focus-ring flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[var(--prism-radius-xl)] border-dashed px-6 py-8 text-center transition-[transform,background-color,border-color,box-shadow]",
          dragging
            ? "scale-[1.01] border-[var(--prism-accent)] bg-[var(--prism-accent-soft)] shadow-[0_0_28px_-4px_var(--prism-accent-glow)]"
            : "border-[var(--prism-border-strong)] hover:border-[var(--prism-accent)]/70",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => ingest(e.target.files)}
          className="hidden"
        />
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
          <UploadIcon size={20} />
        </span>
        <div>
          <p className="text-sm font-semibold text-[var(--prism-fg)]">{title}</p>
          <p className="mt-0.5 text-xs text-[var(--prism-muted)]">{subtitle}</p>
        </div>
      </div>

      {error ? (
        <p className="text-xs font-medium text-[var(--prism-danger)]">{error}</p>
      ) : null}

      {files.length > 0 ? (
        <div className="flex flex-col gap-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="prism-inset flex items-center justify-between gap-3 rounded-[var(--prism-radius-md)] px-3.5 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
                  <FileIcon size={15} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[var(--prism-fg)]">
                    {file.name}
                  </p>
                  <p className="prism-mono text-[11px] text-[var(--prism-muted)]">
                    {formatBytes(file.size)} · {file.progress}%
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => removeFile(file.id)}
                className="prism-focus-ring inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--prism-muted)] hover:bg-[var(--prism-surface-subtle)] hover:text-[var(--prism-danger)]"
              >
                <CloseIcon size={13} />
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
