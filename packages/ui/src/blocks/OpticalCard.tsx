"use client";
/**
 * @registry
 * name="optical-card"
 * type="block"
 * title="OpticalCard"
 * description="Signature refracting optical surface card with local pointer specular tracking, chamfered light rim, chromatic sheen, and optional micro-tilt."
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";

export interface OpticalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Track pointer locally on this card for precision spotlight sheen */
  interactiveLight?: boolean;
  /** Enable subtle 3D optical micro-tilt (disabled automatically when reducedMotion is active) */
  tilt?: boolean;
  /** Enable chromatic edge refraction accent */
  chromatic?: boolean;
  /** Elevation intensity */
  elevation?: "sm" | "md" | "lg";
}

export const OpticalCard = React.forwardRef<HTMLDivElement, OpticalCardProps>(
  (
    {
      className,
      interactiveLight = true,
      tilt = false,
      chromatic = true,
      elevation = "md",
      onPointerMove,
      onPointerLeave,
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const { reducedMotion } = usePrism();
    const innerRef = React.useRef<HTMLDivElement | null>(null);
    const [tiltStyle, setTiltStyle] = React.useState<string>("");

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (!interactiveLight && !tilt) return;
      const el = innerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      el.style.setProperty("--prism-local-x", `${x.toFixed(1)}%`);
      el.style.setProperty("--prism-local-y", `${y.toFixed(1)}%`);

      if (tilt && !reducedMotion) {
        const rx = ((50 - y) / 50) * 4.5;
        const ry = ((x - 50) / 50) * 5.5;
        setTiltStyle(
          `perspective(960px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
        );
      }
    };

    const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      if (tilt) setTiltStyle("");
    };

    const shadowClass =
      elevation === "lg"
        ? "prism-surface-elevated"
        : elevation === "sm"
          ? "prism-surface shadow-[var(--prism-shadow-sm)]"
          : "prism-surface";

    return (
      <div
        ref={setRefs}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          ...style,
          transform: tiltStyle || style?.transform,
        }}
        className={cn(
          shadowClass,
          "prism-specular-card rounded-[var(--prism-radius-xl)] p-6",
          chromatic && "prism-chromatic-rim",
          className,
        )}
        {...props}
      >
        <span aria-hidden="true" className="prism-noise-layer" />
        <span aria-hidden="true" className="prism-brush-layer" />
        <div className="relative z-10">{children}</div>
      </div>
    );
  },
);
OpticalCard.displayName = "OpticalCard";
