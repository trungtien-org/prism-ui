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
      home: "Showcase",
      components: "Components",
      blocks: "Blocks",
      studios: "Studios",
      templates: "Templates",
      icons: "Icons",
      skills: "Skills & MCP",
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
      badge: "Free & Open-Source · 101+ shadcn Registry Items · 5 Physical Materials",
      title: "Liquid Glass & Physical Materials Ready For shadcn.",
      subtitle:
        "One accessible React 19 & Tailwind v4 API switching across Liquid Glass, Frosted Acrylic, and 3 exclusive materials nobody else builds — Japanese Ceramic, CNC Anodized Aluminum, and Smoked Obsidian — all free with a 60fps pointer Light Rig.",
      ctaPrimary: "Explore 101 Live Items",
      ctaSecondary: "Browse 40 Optical Blocks",
      installHint: "Install directly into any shadcn + Tailwind v4 project (works immediately):",
      installNote:
        "Scoped packages @trungtien-org/prism-ui & @trungtien-org/prism-ui-cli are distributed via GitHub / local tarball (not yet on npmjs.org).",
      copied: "Copied",
      copy: "Copy",
    },
    sections: {
      materialsTitle: "Five Physical Materials, One Unified API",
      materialsSubtitle:
        "Each specimen sits inside its native physical lighting studio (<PrismProvider target='self'>) — refractive Liquid Glass, frosted Acrylic, plus 3 exclusive materials: 100% opaque Japanese Ceramic, CNC Anodized Aluminum, and volcanic Obsidian. Click any material to transform all 101 items live.",
      lightRigTitle: "Global Pointer-Reactive Light Rig",
      lightRigSubtitle:
        "Move your pointer or switch between Pointer, Ambient Orbit, and Fixed Azimuth lighting to see chamfered specular rims respond in real time.",
      signatureTitle: "Signature Optical & Spatial Surfaces",
      signatureSubtitle:
        "Purpose-built primitives for visionOS-inspired glass interfaces, AI companions, tactile rotary hardware controls, and WCAG AA verified overlays.",
      architectureTitle: "Engineered For Production Products",
      architectureSubtitle:
        "Built on @base-ui/react, mathematically verified WCAG 2.2 AA contrast floors across all 10 theme × mode pairs, diacritic-safe EN/VI typography, and full-URL shadcn Registry JSON.",
    },
    components: {
      title: "100% Live Interactive Component Catalog",
      subtitle:
        "Every single item in registry.json (58 accessible Base UI primitives, 40 optical & spatial blocks, 3 foundation kits, and 76 geometric icons) rendered live with dedicated /docs/:slug API pages and shadcn add commands.",
      baseTitle: "Accessible Base Primitives",
      blocksTitle: "Signature Optical & Spatial Blocks",
      iconsTitle: "Minimal Geometric Icon Pack (76)",
      searchPlaceholder: "Filter icons by name...",
      openDialog: "Open Optical Dialog",
      openSheet: "Open Glass Sheet",
    },
    blocks: {
      title: "40 Optical Glass & Ceramic Blocks",
      subtitle:
        "Production-ready Data, Ops, AI, Workspace, Productivity, SaaS, and Spatial Optical blocks crafted purely in Liquid Glass, Acrylic, Ceramic, Anodized, and Obsidian.",
    },
    studios: {
      title: "Interactive Optical Studios",
      subtitle:
        "Hands-on laboratories to tune pointer lighting, optical refraction, AI companion states, Bento compositions, and export calibrated CSS/JSON tokens live.",
      tabLightLab: "Material & Light-Rig Lab",
      tabAiCenter: "Spatial AI Companion",
      tabBentoComposer: "Bento Surface Composer",
    },
    templates: {
      title: "Commercial Full-App Templates",
      subtitle:
        "Three complete production-grade workspaces demonstrating how Prism UI adapts across AI tools, private wealth fintech, and connected living.",
      tabAi: "Spatial AI Workspace",
      tabFintech: "Fintech & Wealth Glass",
      tabSmartHome: "Smart-Home & Media Hub",
    },
    icons: {
      title: "76 Minimal Geometric Optical Icons",
      subtitle:
        "Precision 1.65px-stroke SVG icons engineered for glass, ceramic, and machined metal interfaces. Click any icon to copy its JSX snippet.",
    },
    skills: {
      title: "AI-Native Ecosystem: shadcn Registry, CLI, MCP & Skills",
      subtitle:
        "Install any component directly with npx shadcn@latest add, or run our standalone @trungtien-org/prism-ui-cli (bundled with offline registry JSON, 10 modular skills, and zero-dependency stdio MCP server).",
      dualTitle: "shadcn Registry & Standalone CLI",
      mcpTitle: "Built-in Stdio MCP Server (8 Tools · 3 Resources)",
      skillsTitle: "10 Modular prism-* AI Skills",
    },
    releases: {
      title: "Releases & Changelog",
      subtitle:
        "Versioned engineering milestones for @trungtien-org/prism-ui, @trungtien-org/prism-ui-cli, and the hosted shadcn Registry.",
    },
    footer: {
      tagline:
        "Open-source optical glass & tactile architectural UI system for React 19, Tailwind CSS v4, and shadcn.",
      rights: "MIT License · Crafted by trungtien-org",
    },
  },
  vi: {
    nav: {
      home: "Tổng quan",
      components: "Thành phần",
      blocks: "Khối UI",
      studios: "Phòng Lab",
      templates: "Mẫu Ứng dụng",
      icons: "Biểu tượng",
      skills: "Skills & MCP",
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
      badge: "Miễn phí Mã nguồn mở · 101+ Mục shadcn Registry · 5 Chất liệu Vật lý",
      title: "Kính Lỏng & 5 Chất Liệu Vật Lý Chạy Thật Trên shadcn.",
      subtitle:
        "Một bộ API React 19 & Tailwind v4 chuẩn tiếp cận chuyển đổi mượt giữa Kính Lỏng, Mica Mờ và 3 chất liệu độc quyền chưa thư viện nào làm — Gốm Men Lì Nhật Bản, Nhôm Anốt CNC và Đá Đen Bóng — hoàn toàn miễn phí kèm nguồn sáng 60fps.",
      ctaPrimary: "Khám phá 101 Mục Trực tiếp",
      ctaSecondary: "Xem 40 Khối Quang học",
      installHint: "Cài trực tiếp vào mọi dự án shadcn + Tailwind v4 (chạy thật ngay lập tức):",
      installNote:
        "Gói @trungtien-org/prism-ui & @trungtien-org/prism-ui-cli hiện phân phối qua GitHub / tarball nội bộ (chưa publish lên npmjs.org).",
      copied: "Đã chép",
      copy: "Sao chép",
    },
    sections: {
      materialsTitle: "Năm Chất Liệu Kiến Trúc, Một Chuẩn API Thống Nhất",
      materialsSubtitle:
        "Mỗi mẫu đặt trong phòng sáng vật lý đặc trưng (<PrismProvider target='self'>) — Kính Lỏng khúc xạ, Mica Mờ hạt sương cùng 3 chất liệu độc quyền: Gốm Sứ đục đặc 100%, Nhôm Phay CNC ánh kim lỏng và Đá Đen Piano hairline 1px. Nhấn bất kỳ chất liệu nào để biến hóa 101 thành phần trực tiếp.",
      lightRigTitle: "Hệ Thống Nguồn Sáng Phản Ứng Theo Con Trỏ",
      lightRigSubtitle:
        "Di chuyển chuột hoặc chuyển giữa chế độ Theo chuột, Quỹ đạo tự nhiên và Góc cố định để quan sát viền phản chiếu hoạt động theo thời gian thực.",
      signatureTitle: "Các Bề Mặt Quang Học & Không Gian Đặc Trưng",
      signatureSubtitle:
        "Thiết kế chuyên biệt cho giao diện kính chuẩn visionOS, trợ lý AI đa trạng thái, núm xoay xúc giác và lớp phủ đạt chuẩn tương phản WCAG AA.",
      architectureTitle: "Kiến Trúc Đẳng Cấp Sản Phẩm Thương Mại",
      architectureSubtitle:
        "Nền tảng @base-ui/react, kiểm toán tương phản WCAG 2.2 AA đo thật trên đủ 10 tổ hợp vật liệu × chế độ, typography tiếng Việt sắc nét và shadcn Registry URL đầy đủ.",
    },
    components: {
      title: "Thư Viện 100% Thành Phần Tương Tác Trực Tiếp",
      subtitle:
        "Toàn bộ 101 mục trong registry.json (58 Base UI chuẩn tiếp cận, 40 khối quang học & ứng dụng, 3 gói nền tảng và 76 biểu tượng hình học) đều chạy thật kèm trang tài liệu /docs/:slug và lệnh cài shadcn.",
      baseTitle: "Thành Phần Nền Tảng Chuẩn Tiếp Cận",
      blocksTitle: "Khối Quang Học & Không Gian Đặc Trưng",
      iconsTitle: "Bộ Biểu Tượng Hình Học Tối Giản (76)",
      searchPlaceholder: "Lọc biểu tượng theo tên...",
      openDialog: "Mở Hộp thoại Kính",
      openSheet: "Mở Ngăn kéo Trượt",
    },
    blocks: {
      title: "40 Khối Giao Diện Kính Quang Học & Gốm",
      subtitle:
        "Bộ khối hoàn chỉnh cho Dữ liệu, Vận hành, AI, Không gian làm việc, Năng suất và SaaS chế tác thuần chất liệu Kính Lỏng, Mica Mờ, Gốm Men Lì, Nhôm Anốt và Đá Đen.",
    },
    studios: {
      title: "Phòng Thí Nghiệm Quang Học Tương Tác",
      subtitle:
        "Trải nghiệm tinh chỉnh trực tiếp nguồn sáng, độ khúc xạ thấu kính, trạng thái quả cầu AI, trình dựng bố cục Bento và xuất bộ token CSS/JSON tức thì.",
      tabLightLab: "Lab Vật liệu & Ánh sáng",
      tabAiCenter: "Trợ lý AI Không gian",
      tabBentoComposer: "Trình dựng Bento",
    },
    templates: {
      title: "Bộ Mẫu Ứng Dụng Thương Mại Hoàn Chỉnh",
      subtitle:
        "Ba không gian làm việc thực chiến minh họa khả năng thích biến của Prism UI cho công cụ AI, quản lý tài sản Fintech và điều khiển Nhà thông minh.",
      tabAi: "Không gian AI",
      tabFintech: "Fintech & Tài sản",
      tabSmartHome: "Nhà thông minh & Media",
    },
    icons: {
      title: "76 Biểu Tượng Quang Học Hình Học Tối Giản",
      subtitle:
        "Bộ biểu tượng SVG nét mảnh 1.65px thiết kế riêng cho giao diện kính, gốm và kim loại phay. Nhấn vào bất kỳ biểu tượng nào để sao chép mã JSX.",
    },
    skills: {
      title: "Hệ Sinh Thái AI-Native: shadcn Registry, CLI, MCP & Skills",
      subtitle:
        "Cài bất kỳ thành phần nào ngay bằng npx shadcn@latest add, hoặc chạy @trungtien-org/prism-ui-cli độc lập (đóng gói sẵn Registry offline, 10 kỹ năng mô-đun và máy chủ stdio MCP).",
      dualTitle: "shadcn Registry & CLI Độc Lập",
      mcpTitle: "MCP Server Tích Hợp Sẵn (8 Công cụ · 3 Tài nguyên)",
      skillsTitle: "10 Kỹ Năng AI Mô-đun (prism-*)",
    },
    releases: {
      title: "Lịch Sử Phát Hành & Thay Đổi",
      subtitle:
        "Nhật ký phiên bản của @trungtien-org/prism-ui, @trungtien-org/prism-ui-cli và hệ thống shadcn Registry.",
    },
    footer: {
      tagline:
        "Thư viện giao diện kính quang học & chất liệu vật lý mã nguồn mở cho React 19, Tailwind CSS v4 và shadcn.",
      rights: "Giấy phép MIT · Phát triển bởi trungtien-org",
    },
  },
};
