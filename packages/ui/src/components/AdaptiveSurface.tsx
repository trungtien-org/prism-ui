"use client";
/**
 * @registry
 * name="adaptive-surface"
 * type="ui"
 * title="AdaptiveSurface"
 * description="Semantic surface container switching cleanly between optical translucent glass, solid matte reading planes, and recessed wells while respecting prefers-reduced-transparency."
 */
import * as React from "react";
import { cn } from "../lib/cn";

export type AdaptiveSurfaceRole = "optical" | "reading" | "recessed";
export type AdaptiveSurfaceElevation = "flat" | "sm" | "md" | "lg";

export interface AdaptiveSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * "optical": translucent/material surface with directional specular edge (for stages, toolbars, overlays).
   * "reading": calm solid matte surface with 1px hairline border (for docs, prose, tables, inspectors).
   * "recessed": inset well surface for grouping controls or live previews without stacked borders.
   */
  surfaceRole?: AdaptiveSurfaceRole;
  elevation?: AdaptiveSurfaceElevation;
  specular?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const PAD_CLASS: Record<NonNullable<AdaptiveSurfaceProps["padding"]>, string> = {
  none: "",
  sm: "p-3",
  md: "p-4 sm:p-5",
  lg: "p-5 sm:p-6",
};

export const AdaptiveSurface = React.forwardRef<HTMLDivElement, AdaptiveSurfaceProps>(
  (
    {
      surfaceRole = "reading",
      elevation = "sm",
      specular = false,
      padding = "md",
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const baseClass =
      surfaceRole === "optical"
        ? elevation === "lg"
          ? "prism-surface-elevated"
          : "prism-surface"
        : surfaceRole === "recessed"
          ? "prism-well"
          : "prism-doc-surface";

    return (
      <div
        ref={ref}
        data-prism-surface-role={surfaceRole}
        className={cn(
          baseClass,
          "rounded-[var(--prism-radius-lg)]",
          surfaceRole === "optical" && specular && "prism-specular-card",
          surfaceRole === "optical" && elevation === "flat" && "shadow-none",
          PAD_CLASS[padding],
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
AdaptiveSurface.displayName = "AdaptiveSurface";
