export type PrismTheme =
  | "liquid-glass"
  | "acrylic"
  | "ceramic"
  | "anodized"
  | "obsidian";

export type PrismMode = "light" | "dark";

export type PrismLightMode = "pointer" | "ambient" | "fixed";

export type PrismRefraction = "off" | "subtle" | "vivid";

export type PrismSoundCue =
  | "tap"
  | "glass"
  | "ceramic"
  | "toggle"
  | "confirm"
  | "soft"
  | "tick"
  | "open"
  | "close"
  | "error";

export interface PrismLightVector {
  /** Horizontal light origin in percent (0-100) */
  x: number;
  /** Vertical light origin in percent (0-100) */
  y: number;
  /** Directional specular gradient angle in degrees (0-360) */
  angle: number;
  /** Specular intensity (0-1) */
  intensity: number;
}

export interface PrismMaterialMeta {
  id: PrismTheme;
  name: string;
  nameVi: string;
  tagline: string;
  taglineVi: string;
  optics: string;
  accentLight: string;
  accentDark: string;
}

export const PRISM_THEMES: readonly PrismMaterialMeta[] = [
  {
    id: "liquid-glass",
    name: "Liquid Glass",
    nameVi: "Kính Lỏng",
    tagline: "visionOS optical crystal with chromatic specular rims",
    taglineVi: "Kính lỏng quang học khúc xạ kiểu visionOS với viền sáng sắc",
    optics: "IOR 1.48 · Blur 24px · Chromatic Rim",
    accentLight: "#1d4ed8",
    accentDark: "#38bdf8",
  },
  {
    id: "acrylic",
    name: "Acrylic",
    nameVi: "Mica Mờ",
    tagline: "Architectural frosted mica with fine micro-noise diffusion",
    taglineVi: "Mica mờ kiến trúc kèm hạt micro-noise mịn và tán sáng dịu",
    optics: "Diffusion 28px · Micro-Grain · Edge Light",
    accentLight: "#4338ca",
    accentDark: "#818cf8",
  },
  {
    id: "ceramic",
    name: "Ceramic",
    nameVi: "Gốm Men Lì",
    tagline: "Japanese matte glazed porcelain with sculpted warm depth",
    taglineVi: "Gốm men lì Nhật Bản ấm tay với độ nổi mềm đa tầng tinh tế",
    optics: "Matte Glaze · Multi-Tier Elevation · Warm Stone",
    accentLight: "#b84a27",
    accentDark: "#e58359",
  },
  {
    id: "anodized",
    name: "Anodized",
    nameVi: "Nhôm Anốt",
    tagline: "CNC brushed aluminum with pointer-reactive anisotropic sheen",
    taglineVi: "Nhôm anốt xước mịn CNC với ánh phản xạ dị hướng theo chuột",
    optics: "Brushed Grain · Anisotropic Conic Sheen",
    accentLight: "#0f766e",
    accentDark: "#2dd4bf",
  },
  {
    id: "obsidian",
    name: "Obsidian",
    nameVi: "Đá Đen Bóng",
    tagline: "Smoked volcanic glass with razor hairline specular edges",
    taglineVi: "Kính khói đá đen tối giản siêu sang với viền hairline mảnh",
    optics: "Sub-Surface Slate · Hairline Rim · High Contrast",
    accentLight: "#6d28d9",
    accentDark: "#a78bfa",
  },
] as const;

export const PRISM_THEME_IDS: readonly PrismTheme[] = [
  "liquid-glass",
  "acrylic",
  "ceramic",
  "anodized",
  "obsidian",
] as const;
