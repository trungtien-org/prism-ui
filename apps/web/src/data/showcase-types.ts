import type * as React from "react";
import type { Locale } from "../i18n/translations";

export type ShowcaseGroup = "base" | "ui" | "block";

export interface ShowcaseItem {
  slug: string;
  group: ShowcaseGroup;
  category: string;
  categoryVi: string;
  title: string;
  titleVi: string;
  description: string;
  descriptionVi: string;
  code: string;
  span?: "half" | "full";
  renderDemo: (locale: Locale) => React.ReactNode;
}
