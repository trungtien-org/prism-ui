export type Locale = "en" | "vi";
export type PageId =
  | "home"
  | "components"
  | "blocks"
  | "studios"
  | "templates"
  | "icons"
  | "skills"
  | "releases";

export interface CopyDictionary {
  nav: Record<PageId, string>;
  controls: {
    light: string;
    dark: string;
    soundOn: string;
    soundOff: string;
    material: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    installHint: string;
    installNote: string;
    copied: string;
    copy: string;
  };
  sections: {
    materialsTitle: string;
    materialsSubtitle: string;
    lightRigTitle: string;
    lightRigSubtitle: string;
    signatureTitle: string;
    signatureSubtitle: string;
    architectureTitle: string;
    architectureSubtitle: string;
  };
  components: {
    title: string;
    subtitle: string;
    baseTitle: string;
    blocksTitle: string;
    iconsTitle: string;
    searchPlaceholder: string;
    openDialog: string;
    openSheet: string;
  };
  blocks: {
    title: string;
    subtitle: string;
  };
  studios: {
    title: string;
    subtitle: string;
    tabLightLab: string;
    tabAiCenter: string;
    tabBentoComposer: string;
  };
  templates: {
    title: string;
    subtitle: string;
    tabAi: string;
    tabFintech: string;
    tabSmartHome: string;
  };
  icons: {
    title: string;
    subtitle: string;
  };
  skills: {
    title: string;
    subtitle: string;
    dualTitle: string;
    mcpTitle: string;
    skillsTitle: string;
  };
  releases: {
    title: string;
    subtitle: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const COPY: Record<Locale, CopyDictionary> = {
  en: {
    nav: {
      home: "Studio",
      components: "Components",
      blocks: "Blocks",
      studios: "Labs",
      templates: "Templates",
      icons: "Icons",
      skills: "CLI & MCP",
      releases: "Releases",
    },
    controls: {
      light: "Light",
      dark: "Dark",
      soundOn: "Sound On",
      soundOff: "Sound Off",
      material: "Material",
    },
    hero: {
      badge: "Optical Surface Studio",
      title: "Optical surfaces shaped by real light.",
      subtitle:
        "Pick a physical material, drag the studio key light, and test real React 19 & Tailwind v4 components — Liquid Glass, Acrylic, Ceramic, Anodized, and Obsidian.",
      ctaPrimary: "Browse Components",
      ctaSecondary: "App Templates",
      installHint: "Install directly into any shadcn + Tailwind v4 project:",
      installNote:
        "Scoped packages @trungtien-org/prism-ui & @trungtien-org/prism-ui-cli are distributed via GitHub / local tarball (not yet on npmjs.org).",
      copied: "Copied",
      copy: "Copy",
    },
    sections: {
      materialsTitle: "Five Physical Materials, One Unified API",
      materialsSubtitle:
        "Each specimen renders inside an isolated <PrismProvider target='self'> bench — refractive Liquid Glass, frosted Acrylic, 100% opaque Japanese Ceramic, CNC brushed Anodized aluminum, and volcanic Obsidian. Select any material to transform the entire studio.",
      lightRigTitle: "Pointer & Studio Light Rig",
      lightRigSubtitle:
        "Move the key light or switch between Manual, Pointer, and Orbit modes to inspect specular edges and cast shadows.",
      signatureTitle: "Optical & Spatial Surfaces",
      signatureSubtitle:
        "Purpose-built primitives for floating toolbars, optical inspectors, rotary controls, and calm matte reading planes.",
      architectureTitle: "Engineered For Real Interfaces",
      architectureSubtitle:
        "Built on @base-ui/react with measured contrast across all 10 material × mode combinations, Vietnamese-safe typography, and full-URL shadcn Registry JSON.",
    },
    components: {
      title: "Component Catalog",
      subtitle:
        "Interactive previews for every UI primitive, optical block, and foundation kit in registry.json — each with its own /docs/:slug page and shadcn install command.",
      baseTitle: "UI Primitives",
      blocksTitle: "Optical & Spatial Blocks",
      iconsTitle: "Geometric Icon Pack (76)",
      searchPlaceholder: "Filter icons by name...",
      openDialog: "Open Dialog",
      openSheet: "Open Sheet",
    },
    blocks: {
      title: "Optical & Spatial Blocks",
      subtitle:
        "Composable blocks for Data, AI, Workspace, Controls, and Optical Studios across Liquid Glass, Acrylic, Ceramic, Anodized, and Obsidian.",
    },
    studios: {
      title: "Optical Calibration Labs",
      subtitle:
        "Tune directional light rigs, refraction lenses, AI companion surfaces, Bento layouts, and export CSS/JSON tokens.",
      tabLightLab: "Light & Material Lab",
      tabAiCenter: "Spatial AI Companion",
      tabBentoComposer: "Surface Composer",
    },
    templates: {
      title: "Application Templates",
      subtitle:
        "Three complete interactive workspaces showing how Prism UI adapts across AI tools, wealth dashboards, and connected living.",
      tabAi: "Spatial AI Workspace",
      tabFintech: "Wealth & Portfolio",
      tabSmartHome: "Home & Media Hub",
    },
    icons: {
      title: "Geometric Optical Icons",
      subtitle:
        "76 fine-stroke SVG icons crafted for glass, matte ceramic, and machined metal interfaces. Click any icon to copy JSX.",
    },
    skills: {
      title: "Registry, CLI, MCP & AI Skills",
      subtitle:
        "Add individual items with npx shadcn@latest add, or run @trungtien-org/prism-ui-cli standalone with bundled offline registry JSON, 10 skills, and stdio MCP.",
      dualTitle: "shadcn Registry & Standalone CLI",
      mcpTitle: "Built-in Stdio MCP Server (8 Tools · 3 Resources)",
      skillsTitle: "10 Modular prism-* AI Skills",
    },
    releases: {
      title: "Releases & Changelog",
      subtitle:
        "Engineering history for @trungtien-org/prism-ui, @trungtien-org/prism-ui-cli, and the hosted shadcn Registry.",
    },
    footer: {
      tagline:
        "Open-source optical & architectural material UI system for React 19, Tailwind CSS v4, and shadcn.",
      rights: "MIT License · trungtien-org",
    },
  },
  vi: {
    nav: {
      home: "Phòng sáng",
      components: "Thành phần",
      blocks: "Khối UI",
      studios: "Phòng Lab",
      templates: "Mẫu Ứng dụng",
      icons: "Biểu tượng",
      skills: "CLI & MCP",
      releases: "Phát hành",
    },
    controls: {
      light: "Sáng",
      dark: "Tối",
      soundOn: "Âm thanh: Bật",
      soundOff: "Âm thanh: Tắt",
      material: "Chất liệu",
    },
    hero: {
      badge: "Phòng Hiệu Chỉnh Quang Học",
      title: "Bề mặt quang học định hình bởi ánh sáng thật.",
      subtitle:
        "Chọn chất liệu vật lý, kéo hướng đèn studio và thử trực tiếp các thành phần React 19 & Tailwind v4 — Kính Lỏng, Mica Mờ, Gốm Men Lì, Nhôm CNC và Đá Đen.",
      ctaPrimary: "Xem Danh mục",
      ctaSecondary: "Mẫu Ứng dụng",
      installHint: "Cài trực tiếp vào mọi dự án shadcn + Tailwind v4:",
      installNote:
        "Gói @trungtien-org/prism-ui & @trungtien-org/prism-ui-cli hiện phân phối qua GitHub / tarball nội bộ (chưa publish lên npmjs.org).",
      copied: "Đã chép",
      copy: "Sao chép",
    },
    sections: {
      materialsTitle: "Năm Chất Liệu Vật Lý, Một Chuẩn API",
      materialsSubtitle:
        "Mỗi mẫu đặt trong vùng sáng riêng (<PrismProvider target='self'>) — Kính Lỏng khúc xạ, Mica Mờ tán xạ, Gốm Men Lì đục đặc 100%, Nhôm Phay CNC và Đá Đen Piano hairline 1px. Nhấn bất kỳ chất liệu nào để áp dụng cho toàn bộ phòng sáng.",
      lightRigTitle: "Hệ Thống Nguồn Sáng Studio",
      lightRigSubtitle:
        "Kéo nguồn sáng hoặc chuyển giữa Kéo tay, Con trỏ và Quỹ đạo để quan sát mép sáng và bóng đổ theo thời gian thực.",
      signatureTitle: "Bề Mặt Quang Học & Không Gian",
      signatureSubtitle:
        "Thanh công cụ nổi mảnh, bảng inspector gọn gàng, núm xoay xúc giác và nền đọc lì ổn định.",
      architectureTitle: "Thiết Kế Cho Sản Phẩm Thực Tế",
      architectureSubtitle:
        "Nền tảng @base-ui/react, tương phản đo thật trên cả 10 tổ hợp chất liệu × Sáng/Tối, chữ tiếng Việt rõ dấu và shadcn Registry URL đầy đủ.",
    },
    components: {
      title: "Danh Mục Thành Phần",
      subtitle:
        "Bản xem trước tương tác thật cho từng thành phần UI, khối giao diện và gói nền tảng trong registry.json kèm trang /docs/:slug và lệnh cài shadcn.",
      baseTitle: "Thành Phần UI Cơ Bản",
      blocksTitle: "Khối Quang Học & Không Gian",
      iconsTitle: "Bộ Biểu Tượng Hình Học (76)",
      searchPlaceholder: "Lọc biểu tượng theo tên...",
      openDialog: "Mở Hộp thoại",
      openSheet: "Mở Ngăn bên",
    },
    blocks: {
      title: "Khối Quang Học & Không Gian",
      subtitle:
        "Các khối dựng sẵn cho Dữ liệu, AI, Không gian làm việc và phòng ánh sáng trên cả 5 chất liệu Kính Lỏng, Mica Mờ, Gốm, Nhôm CNC và Đá Đen.",
    },
    studios: {
      title: "Phòng Lab Hiệu Chỉnh Quang Học",
      subtitle:
        "Tinh chỉnh nguồn sáng, thấu kính khúc xạ, không gian trợ lý AI, bố cục bề mặt và xuất bộ token CSS/JSON trực tiếp.",
      tabLightLab: "Lab Ánh sáng & Vật liệu",
      tabAiCenter: "Trợ lý AI Không gian",
      tabBentoComposer: "Trình dựng Bề mặt",
    },
    templates: {
      title: "Mẫu Ứng Dụng Thực Tế",
      subtitle:
        "Ba không gian làm việc hoàn chỉnh cho công cụ AI, bảng tài sản và điều khiển nhà thông minh.",
      tabAi: "Không gian AI",
      tabFintech: "Tài sản & Danh mục",
      tabSmartHome: "Nhà & Media",
    },
    icons: {
      title: "Biểu Tượng Quang Học Hình Học",
      subtitle:
        "76 biểu tượng SVG nét mảnh thiết kế cho giao diện kính, gốm lì và kim loại phay. Nhấn vào biểu tượng để sao chép JSX.",
    },
    skills: {
      title: "Registry, CLI, MCP & Kỹ Năng AI",
      subtitle:
        "Cài từng mục bằng npx shadcn@latest add, hoặc chạy @trungtien-org/prism-ui-cli độc lập kèm Registry offline, 10 kỹ năng và máy chủ stdio MCP.",
      dualTitle: "shadcn Registry & CLI Độc Lập",
      mcpTitle: "MCP Server Tích Hợp Sẵn (8 Công cụ · 3 Tài nguyên)",
      skillsTitle: "10 Kỹ Năng AI Mô-đun (prism-*)",
    },
    releases: {
      title: "Lịch Sử Phát Hành",
      subtitle:
        "Các mốc kỹ thuật của @trungtien-org/prism-ui, @trungtien-org/prism-ui-cli và shadcn Registry.",
    },
    footer: {
      tagline:
        "Hệ thống giao diện kính quang học & chất liệu vật lý mã nguồn mở cho React 19, Tailwind CSS v4 và shadcn.",
      rights: "Giấy phép MIT · trungtien-org",
    },
  },
};
