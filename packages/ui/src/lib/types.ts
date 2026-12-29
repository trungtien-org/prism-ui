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
  index: string;
  name: string;
  nameVi: string;
  tagline: string;
  taglineVi: string;
  optics: string;
  nativeMode: PrismMode;
  accentLight: string;
  accentDark: string;
}

export const PRISM_THEMES: readonly PrismMaterialMeta[] = [
  {
    id: "liquid-glass",
    index: "01",
    name: "Liquid Glass",
    nameVi: "Kính Lỏng",
    tagline: "Refractive crystal glass over vivid caustics with prismatic specular rim",
    taglineVi: "Kính lỏng trong suốt khúc xạ trên nền caustic kèm viền tán sắc cầu vồng",
    optics: "Alpha 0.26 · Blur 28px · Prismatic",
    nativeMode: "dark",
    accentLight: "#1d4ed8",
    accentDark: "#38bdf8",
  },
  {
    id: "acrylic",
    index: "02",
    name: "Acrylic",
    nameVi: "Mica Mờ",
    tagline: "Milky frosted PMMA slab with micro-noise diffusion & laser-cut edges",
    taglineVi: "Tấm mica mờ sữa phủ hạt micro-noise với cạnh cắt laser sáng mịn 4 chiều",
    optics: "Frosted 16px · Micro-Noise · 14px",
    nativeMode: "light",
    accentLight: "#4f46e5",
    accentDark: "#818cf8",
  },
  {
    id: "ceramic",
    index: "03",
    name: "Ceramic",
    nameVi: "Gốm Men Lì",
    tagline: "100% opaque Japanese matte porcelain with warm sculpted clay depth",
    taglineVi: "Gốm sứ men lì đục đặc 100%, đổ bóng điêu khắc ấm & men đất nung",
    optics: "100% Opaque · Matte Clay · 20px",
    nativeMode: "light",
    accentLight: "#c85a32",
    accentDark: "#e0764e",
  },
  {
    id: "anodized",
    index: "04",
    name: "Anodized",
    nameVi: "Nhôm CNC",
    tagline: "Machined brushed aluminum with horizontal grain & anisotropic sheen",
    taglineVi: "Nhôm phay xước CNC góc vát 6px, vân phay ngang & ánh kim dị hướng",
    optics: "Brushed Metal · CNC 6px · Sheen",
    nativeMode: "dark",
    accentLight: "#0891b2",
    accentDark: "#22d3ee",
  },
  {
    id: "obsidian",
    index: "05",
    name: "Obsidian",
    nameVi: "Đá Đen Bóng",
    tagline: "Volcanic piano black with razor 1px white-silver spotlight hairline",
    taglineVi: "Đá đen piano sâu thẳm với đường viền hairline 1px quét đèn spotlight",
    optics: "Piano #050507 · 1px Hairline · 12px",
    nativeMode: "dark",
    accentLight: "#14141c",
    accentDark: "#e6e6f2",
  },
] as const;

export const PRISM_THEME_IDS: readonly PrismTheme[] = [
  "liquid-glass",
  "acrylic",
  "ceramic",
  "anodized",
  "obsidian",
] as const;
