"use client";
/**
 * @registry
 * name="accordion"
 * type="ui"
 * title="Accordion"
 * description="Smooth accessible disclosure accordion built on @base-ui/react/accordion."
 * dependencies="@base-ui/react"
 */
import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";

export interface AccordionItemData {
  value: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: readonly AccordionItemData[];
  defaultValue?: string[];
  className?: string;
}

export function Accordion({ items, defaultValue, className }: AccordionProps) {
  return (
    <BaseAccordion.Root
      defaultValue={defaultValue}
      className={cn("flex flex-col gap-2.5", className)}
    >
      {items.map((item) => (
        <BaseAccordion.Item
          key={item.value}
          value={item.value}
          className="prism-surface rounded-[var(--prism-radius-md)] overflow-hidden"
        >
          <BaseAccordion.Header>
            <BaseAccordion.Trigger className="prism-focus-ring group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-[var(--prism-fg)] transition-colors hover:bg-[var(--prism-surface-subtle)]">
              <span>{item.title}</span>
              <ChevronDownIcon
                size={16}
                className="shrink-0 text-[var(--prism-muted)] transition-transform duration-200 group-data-[panel-open]:rotate-180"
              />
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel className="overflow-hidden transition-opacity duration-[var(--prism-duration-base)] ease-[var(--prism-ease-out)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0">
            <div className="px-4 pb-4 text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
              {item.content}
            </div>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
}
