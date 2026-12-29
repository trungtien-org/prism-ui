"use client";
/**
 * @registry
 * name="breadcrumb"
 * type="ui"
 * title="Breadcrumb"
 * description="Clean accessible optical breadcrumb trail with crisp separators."
 */
import * as React from "react";
import { ChevronRightIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center flex-wrap gap-1.5 text-xs", className)}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 ? (
              <ChevronRightIcon size={13} className="text-[var(--prism-muted)] opacity-60" />
            ) : null}
            {isLast ? (
              <span aria-current="page" className="font-medium text-[var(--prism-fg)]">
                {item.label}
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                onClick={item.onClick}
                className="text-[var(--prism-muted)] transition-colors hover:text-[var(--prism-fg)]"
              >
                {item.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={item.onClick}
                className="cursor-pointer text-[var(--prism-muted)] transition-colors hover:text-[var(--prism-fg)]"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
