export type Locale = "en" | "vi";
export type PageId = "home" | "components" | "blocks" | "studios" | "templates" | "ecosystem";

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
  ecosystem: {
    title: string;
    subtitle: string;
    dualTitle: string;
    mcpTitle: string;
    skillsTitle: string;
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
      ecosystem: "AI & MCP",
    },
    controls: {
      light: "Light",
      dark: "Dark",
      soundOn: "Sound On",
      soundOff: "Sound Off",
      material: "Material",
    },
    hero: {
      badge: "React 19 · Tailwind v4 · 5 Physical Materials · AI-Native",
      title: "Optical Glass & Tactile Materials That React To Light.",
      subtitle:
        "One accessible React component API that shifts seamlessly across Liquid Glass, Frosted Acrylic, Japanese Ceramic, CNC Anodized Aluminum, and Smoked Obsidian — powered by a 60fps pointer Light Rig.",
      ctaPrimary: "Explore 101 Live Items",
      ctaSecondary: "Browse 40 Optical Blocks",
      installHint: "Standalone npm or shadcn-compatible Registry JSON",
      copied: "Copied",
      copy: "Copy",
    },
    sections: {
      materialsTitle: "Five Physical Materials, One Unified API",
      materialsSubtitle:
        "Each specimen sits inside its native physical lighting studio (<PrismProvider target='self'>) — transparent caustic crystal, frosted micro-noise mica, 100% opaque Japanese stoneware, CNC brushed aluminum, and volcanic piano obsidian. Click any material to transform all 101 live items.",
      lightRigTitle: "Global Pointer-Reactive Light Rig",
      lightRigSubtitle:
        "Move your pointer or switch between Pointer, Ambient Orbit, and Fixed Azimuth lighting to see chamfered specular rims respond in real time.",
      signatureTitle: "Signature Optical & Spatial Surfaces",
      signatureSubtitle:
        "Purpose-built primitives for visionOS-inspired glass interfaces, AI companions, tactile rotary hardware controls, and WCAG-verified overlays.",
      architectureTitle: "Engineered For Production Products",
      architectureSubtitle:
        "Built on @base-ui/react, WCAG 2.2 contrast floors, diacritic-safe EN/VI typography, and dual npm + Registry distribution.",
    },
    components: {
      title: "100% Live Interactive Component Catalog",
      subtitle:
        "Every single item in registry.json (58 accessible Base UI primitives, 40 optical & spatial blocks, 3 foundation kits, and 76 geometric icons) rendered live with JSX & CLI copy.",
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
        "Hands-on laboratories to tune pointer lighting, optical refraction, AI companion states, and Bento surface compositions in real time.",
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
    ecosystem: {
      title: "AI-Native Ecosystem: Registry, CLI, MCP & Skills",
      subtitle:
        "Install via standalone npm package, copy source via shadcn Registry JSON, or connect the built-in zero-dependency stdio MCP server to your coding agent.",
      dualTitle: "Dual Distribution & CLI",
      mcpTitle: "Built-in Stdio MCP Server (8 Tools · 3 Resources)",
      skillsTitle: "10 Modular prism-* AI Skills",
    },
    footer: {
      tagline:
        "Open-source optical glass & tactile architectural UI system for React 19 and Tailwind CSS v4.",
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
      ecosystem: "AI & MCP",
    },
    controls: {
      light: "Sáng",
      dark: "Tối",
      soundOn: "Âm thanh: Bật",
      soundOff: "Âm thanh: Tắt",
      material: "Chất liệu",
    },
    hero: {
      badge: "React 19 · Tailwind v4 · 5 Chất liệu Vật lý · Chuẩn AI-Native",
      title: "Kính Quang Học & Bề Mặt Vật Lý Phản Chiếu Ánh Sáng Thực.",
      subtitle:
        "Một bộ API component chuẩn tiếp cận chuyển đổi mượt giữa Kính Lỏng, Mica Mờ, Gốm Men Lì Nhật Bản, Nhôm Anốt CNC và Đá Đen Bóng — dẫn động bởi hệ thống nguồn sáng 60fps theo con trỏ chuột.",
      ctaPrimary: "Khám phá 101 Mục Trực tiếp",
      ctaSecondary: "Xem 40 Khối Quang học",
      installHint: "Cài qua gói npm độc lập hoặc Registry JSON tương thích shadcn",
      copied: "Đã chép",
      copy: "Sao chép",
    },
    sections: {
      materialsTitle: "Năm Chất Liệu Kiến Trúc, Một Chuẩn API Thống Nhất",
      materialsSubtitle:
        "Mỗi vật liệu được đặt trong phòng sáng vật lý đặc trưng (<PrismProvider target='self'>) — kính lỏng khúc xạ caustic, mica mờ hạt sương, gốm sứ đục đặc 100%, nhôm phay xước CNC và đá đen piano hairline. Nhấn vào bất kỳ chất liệu nào để biến hóa toàn bộ 101 thành phần trực tiếp.",
      lightRigTitle: "Hệ Thống Nguồn Sáng Phản Ứng Theo Con Trỏ",
      lightRigSubtitle:
        "Di chuyển chuột hoặc chuyển giữa chế độ Theo chuột, Quỹ đạo tự nhiên và Góc cố định để quan sát viền specular phản xạ theo thời gian thực.",
      signatureTitle: "Các Bề Mặt Quang Học & Không Gian Đặc Trưng",
      signatureSubtitle:
        "Thiết kế chuyên biệt cho giao diện kính chuẩn visionOS, trợ lý AI đa trạng thái, núm xoay xúc giác và lớp phủ đạt chuẩn tương phản WCAG.",
      architectureTitle: "Kiến Trúc Đẳng Cấp Sản Phẩm Thương Mại",
      architectureSubtitle:
        "Nền tảng @base-ui/react, sàn tương phản WCAG 2.2 trên nền kính, typography tiếng Việt sắc nét và phân phối kép npm + Registry.",
    },
    components: {
      title: "Thư Viện 100% Thành Phần Tương Tác Trực Tiếp",
      subtitle:
        "Toàn bộ 101 mục trong registry.json (58 Base UI chuẩn tiếp cận, 40 khối quang học & ứng dụng, 3 gói nền tảng và 76 biểu tượng hình học) đều chạy thật kèm sao chép mã JSX & lệnh CLI.",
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
        "Trải nghiệm tinh chỉnh trực tiếp nguồn sáng, độ khúc xạ thấu kính, trạng thái quả cầu AI và trình dựng bố cục Bento ngay trên trình duyệt.",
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
    ecosystem: {
      title: "Hệ Sinh Thái AI-Native: Registry, CLI, MCP & Skills",
      subtitle:
        "Cài đặt qua gói npm độc lập, chép mã nguồn trực tiếp qua shadcn Registry JSON, hoặc kết nối MCP server tích hợp sẵn vào trợ lý lập trình AI.",
      dualTitle: "Phân Phối Kép & Công Cụ CLI",
      mcpTitle: "MCP Server Tích Hợp Sẵn (8 Công cụ · 3 Tài nguyên)",
      skillsTitle: "10 Kỹ Năng AI Mô-đun (prism-*)",
    },
    footer: {
      tagline:
        "Thư viện giao diện kính quang học & chất liệu vật lý mã nguồn mở cho React 19 và Tailwind CSS v4.",
      rights: "Giấy phép MIT · Phát triển bởi trungtien-org",
    },
  },
};
