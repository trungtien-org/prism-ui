import type { ShowcaseItem } from "../data/showcase-types";

const SEARCH_ALIASES: Record<string, readonly string[]> = {
  button: ["btn", "cta", "action", "submit", "nút"],
  "icon-button": ["iconbtn", "toolbar button", "nút biểu tượng"],
  "action-button": ["async button", "loading button", "nút trạng thái"],
  "hold-button": ["press and hold", "long press", "giữ xác nhận"],
  input: ["text field", "textfield", "form input", "ô nhập"],
  textarea: ["multiline", "memo", "vùng văn bản"],
  dialog: ["modal", "popup", "lightbox", "hộp thoại"],
  "alert-dialog": ["confirm", "confirmation modal", "xác nhận"],
  sheet: ["side panel", "slideover", "ngăn bên"],
  drawer: ["bottom sheet", "mobile drawer", "ngăn kéo"],
  popover: ["floating panel", "dropdown panel", "khung nổi"],
  "command-palette": ["spotlight", "spotlight search", "cmdk", "quick search", "tìm nhanh"],
  "spatial-dock": ["floating dock", "macos dock", "dock", "thanh dock"],
  "spatial-toolbar": ["floating toolbar", "toolbar", "studio bar", "thanh công cụ"],
  "glass-inspector": ["inspector", "properties panel", "sidebar inspector", "bảng thông số"],
  "material-picker": ["theme picker", "material switcher", "chọn vật liệu", "đổi theme"],
  "adaptive-surface": ["surface", "reading surface", "glass panel", "bề mặt"],
  "depth-slider": ["elevation slider", "light slider", "range", "thanh trượt độ sâu"],
  "optical-media-player": ["media control", "audio player", "music player", "trình phát"],
  "spatial-window": ["floating panel", "window", "frame", "cửa sổ nổi"],
  "refraction-lens": ["lens", "magnifier", "glass lens", "thấu kính"],
  "light-rig-control-bar": ["light rig", "lighting", "azimuth", "nguồn sáng"],
  "material-swatch-lab": ["swatch", "compare materials", "5 materials", "so sánh chất liệu"],
  "segmented-control": ["segmented", "pill tabs", "chọn phân đoạn"],
  select: ["dropdown", "picker", "chọn danh sách"],
  combobox: ["autocomplete", "searchable select", "gợi ý"],
  switch: ["toggle", "công tắc"],
  "ceramic-toggle": ["toggle", "switch", "công tắc gốm"],
  slider: ["range", "scrubber", "thanh trượt"],
  table: ["data grid", "bảng"],
  "data-table": ["grid", "sortable table", "bảng dữ liệu"],
  tabs: ["tabbar", "tab panel", "thẻ tab"],
  toast: ["snackbar", "notification", "thông báo nổi"],
  "optical-404": ["not found", "404", "không tìm thấy"],
};

export function rankShowcaseItems(
  items: readonly ShowcaseItem[],
  rawQuery: string,
): ShowcaseItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [...items];

  const scored: Array<{ item: ShowcaseItem; score: number }> = [];

  for (const item of items) {
    const slug = item.slug.toLowerCase();
    const title = item.title.toLowerCase();
    const titleVi = item.titleVi.toLowerCase();
    const cat = `${item.category} ${item.categoryVi}`.toLowerCase();
    const desc = `${item.description} ${item.descriptionVi}`.toLowerCase();
    const aliases = SEARCH_ALIASES[item.slug] ?? [];

    let score = 0;

    if (slug === q || title === q || titleVi === q) {
      score = 1000;
    } else if (slug.startsWith(q) || title.startsWith(q) || titleVi.startsWith(q)) {
      score = 820;
    } else if (
      slug.split("-").some((part) => part === q) ||
      title.split(/\s+/).some((part) => part === q)
    ) {
      score = 740;
    } else if (aliases.some((a) => a === q)) {
      score = 680;
    } else if (aliases.some((a) => a.includes(q))) {
      score = 600;
    } else if (slug.includes(q) || title.includes(q) || titleVi.includes(q)) {
      score = 520;
    } else if (cat.includes(q)) {
      score = 340;
    } else if (desc.includes(q)) {
      score = 200;
    }

    if (score > 0) {
      // Slight preference for Base UI primitives on identical scores (e.g. Button before ActionButton)
      const groupBonus = item.group === "ui" ? 15 : item.group === "block" ? 8 : 0;
      scored.push({ item, score: score + groupBonus });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.map((entry) => entry.item);
}
