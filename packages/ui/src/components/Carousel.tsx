"use client";
/**
 * @registry
 * name="carousel"
 * type="ui"
 * title="Carousel"
 * description="Spatial optical card carousel with depth perspective, smooth spring slides, keyboard navigation, and luminous dot indicators."
 */
import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface CarouselSlide {
  id: string;
  content: React.ReactNode;
}

export interface CarouselProps {
  slides: readonly CarouselSlide[];
  loop?: boolean;
  className?: string;
}

export function Carousel({ slides, loop = true, className }: CarouselProps) {
  const { playSound } = usePrism();
  const [index, setIndex] = React.useState(0);
  const total = slides.length;

  const goTo = (next: number) => {
    if (total === 0) return;
    const bounded = loop
      ? ((next % total) + total) % total
      : Math.max(0, Math.min(total - 1, next));
    if (bounded !== index) {
      playSound("soft");
      setIndex(bounded);
    }
  };

  if (total === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goTo(index - 1);
        if (e.key === "ArrowRight") goTo(index + 1);
      }}
      className={cn(
        "prism-focus-ring flex flex-col gap-3 rounded-[var(--prism-radius-xl)]",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[var(--prism-radius-xl)]">
        <div
          className="flex transition-transform duration-300 ease-[var(--prism-ease-spring)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              aria-hidden={idx !== index}
              className="w-full shrink-0 px-0.5 transition-[transform,opacity,background-color,border-color,box-shadow] duration-300"
              style={{
                transform: idx === index ? "scale(1)" : "scale(0.96)",
                opacity: idx === index ? 1 : 0.65,
              }}
            >
              {slide.content}
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          disabled={!loop && index === 0}
          onClick={() => goTo(index - 1)}
          className="prism-surface-elevated prism-focus-ring absolute top-1/2 left-3 z-10 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--prism-fg)] disabled:opacity-35"
        >
          <ChevronLeftIcon size={16} />
        </button>

        <button
          type="button"
          aria-label="Next slide"
          disabled={!loop && index === total - 1}
          onClick={() => goTo(index + 1)}
          className="prism-surface-elevated prism-focus-ring absolute top-1/2 right-3 z-10 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--prism-fg)] disabled:opacity-35"
        >
          <ChevronRightIcon size={16} />
        </button>
      </div>

      <div className="flex items-center justify-center gap-2">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Slide ${idx + 1}`}
            aria-current={idx === index}
            onClick={() => goTo(idx)}
            className={cn(
              "h-2 cursor-pointer rounded-full transition-[transform,opacity,background-color,border-color,box-shadow]",
              idx === index
                ? "w-7 bg-[var(--prism-accent)] shadow-[0_0_10px_var(--prism-accent-glow)]"
                : "w-2 bg-[var(--prism-border-strong)] hover:bg-[var(--prism-muted)]",
            )}
          />
        ))}
      </div>
    </div>
  );
}
