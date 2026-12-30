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
    tagline: "Refractive optical glass with crisp 1px meniscus edge on a calm neutral stage",
    taglineVi: "Kính lỏng khúc xạ với mép bắt sáng 1px sắc nét trên nền trung tính",
    optics: "Blur 28px · Card 26px · Optical Rim",
    nativeMode: "light",
    accentLight: "#0f4c81",
    accentDark: "#67b8f7",
  },
  {
    id: "acrylic",
    index: "02",
    name: "Acrylic",
    nameVi: "Mica Mờ",
    tagline: "Milky frosted PMMA slab with micro-noise diffusion & laser-cut edges",
    taglineVi: "Tấm mica mờ sữa phủ hạt micro-noise với cạnh cắt laser sáng mịn 4 chiều",
    optics: "Blur 16px · Card 14px · Micro-Noise",
    nativeMode: "light",
    accentLight: "#4338ca",
    accentDark: "#a5b4fc",
  },
  {
    id: "ceramic",
    index: "03",
    name: "Ceramic",
    nameVi: "Gốm Men Lì",
    tagline: "100% opaque Japanese matte porcelain with warm sculpted clay depth",
    taglineVi: "Gốm sứ men lì đục đặc 100%, đổ bóng điêu khắc ấm & men đất nung",
    optics: "100% Opaque · Card 20px · Clay",
    nativeMode: "light",
    accentLight: "#a23f1d",
    accentDark: "#ee8962",
  },
  {
    id: "anodized",
    index: "04",
    name: "Anodized",
    nameVi: "Nhôm CNC",
    tagline: "Machined brushed aluminum with liquid-metal anisotropic sheen",
    taglineVi: "Nhôm phay xước CNC góc vát 8px, vân phay ngang & ánh kim dị hướng",
    optics: "100% Opaque · Card 8px · CNC",
    nativeMode: "dark",
    accentLight: "#0c5e73",
    accentDark: "#22d3ee",
  },
  {
    id: "obsidian",
    index: "05",
    name: "Obsidian",
    nameVi: "Đá Đen Bóng",
    tagline: "Volcanic piano black with razor 1px white-silver spotlight hairline",
    taglineVi: "Đá đen piano sâu thẳm với đường viền hairline 1px quét đèn spotlight",
    optics: "Blur 10px · Card 12px · 1px Hairline",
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
