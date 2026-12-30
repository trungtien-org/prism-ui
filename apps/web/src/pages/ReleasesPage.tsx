import { AdaptiveSurface, Badge, SparklesIcon } from "@trungtien-org/prism-ui";
import { COPY, type Locale } from "../i18n/translations";

interface ReleasesPageProps {
  locale: Locale;
}

interface ReleaseEntry {
  version: string;
  date: string;
  tag: string;
  titleEn: string;
  titleVi: string;
  highlightsEn: string[];
  highlightsVi: string[];
}

const RELEASES: readonly ReleaseEntry[] = [
  {
    version: "2.4.0",
    date: "2026-12-30",
    tag: "Latest",
    titleEn: "12 Optical Micro-Components, Tactile Craft Overhaul & Tabs Fix",
    titleVi: "12 Vi điều khiển Quang học Mới, Đại tu Độ tinh xảo Xúc giác & Sửa Active Tab",
    highlightsEn: [
      "Added 12 new zero-bloat optical micro-components (113 total registry items: 3 base + 70 UI + 40 blocks): OpticalSegmentedControl, NumberStepper, StatusDot, OpticalCallout, CopyField, InlineEdit, AvatarGroup, PrismRating, OpticalSparkline, OpticalMeter, SlideToConfirm, and EmptyState.",
      "Fixed invisible active tab indicator in Tabs.tsx (Base UI v1 uses data-active / aria-selected='true' rather than data-selected).",
      "Refined all 5 optical material CSS tokens (restrained Anodized highlight & Liquid Glass dark ambient, concentric inner radius tokens, color-scheme sync, transition-storm guard on theme switch, and .prism-well reducing border nesting to <= 2 layers).",
      "Upgraded tactile & responsive ergonomics: removed hover hit-target lift, added 3-tier press scales (0.97 / 0.94 / 0.90), 44x44px coarse-pointer touch target expansion, 16px mobile inputs, 100dvh + overflow-x: clip, and zero-FOUC inline theme boot script.",
      "Fixed Avatar img width/height attributes, semantic status tokens, and Badge top-alignment on wrapping labels.",
    ],
    highlightsVi: [
      "Bổ sung 12 vi điều khiển quang học mới (tổng 113 mục registry: 3 base + 70 UI + 40 blocks): OpticalSegmentedControl, NumberStepper, StatusDot, OpticalCallout, CopyField, InlineEdit, AvatarGroup, PrismRating, OpticalSparkline, OpticalMeter, SlideToConfirm và EmptyState.",
      "Sửa dứt điểm lỗi tab đang chọn vô hình trong Tabs.tsx (Base UI v1 gắn data-active / aria-selected='true' thay vì data-selected).",
      "Tinh chỉnh tiết chế 5 vật liệu quang học (hạ chói sáng Anodized & ambient Liquid Glass tối, thêm bo góc đồng tâm, đồng bộ color-scheme, cờ chống bão transition khi đổi theme và lớp .prism-well giảm chồng viền <= 2 lớp).",
      "Nâng cấp công thái học xúc giác & di động: bỏ nhấc -1px khi hover, chuẩn hóa 3 mức nhấn (0.97 / 0.94 / 0.90), vùng chạm 44×44px trên cảm ứng, input 16px mobile, 100dvh + overflow-x: clip và boot script chống chớp FOUC.",
      "Bổ sung kích thước width/height cho ảnh Avatar, token ngữ nghĩa và căn chấm tròn đầu dòng cho Badge khi xuống hàng.",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-12-29",
    tag: "Optical",
    titleEn: "Competitor Optical Study, Liquid Glass / Acrylic / Anodized Polish & Flagship Docs",
    titleVi: "Soi đối thủ trực tiếp, Tinh chỉnh quang học Kính Lỏng / Mica / Nhôm CNC & Đại tu README",
    highlightsEn: [
      "Published clean-room competitor benchmark study (docs/competitor-study.md) inspecting Liquid Glass UI, Glassy UI, Mo Ui Kit, ABM UI, Ti UI Library, and Gallium UI.",
      "Refined Liquid Glass optical meniscus (1px crisp prismatic rim, curved-dome catchlight, opposing TIR edge bounce) and added a refractive grid + caustic ribbon stage behind Hero OpticalCard.",
      "Upgraded Acrylic frost clarity (blur 18px, saturate 148%, cleaner luminance scatter) and Anodized CNC liquid-metal triple-band anisotropic luster — 100% pure CSS 60fps with 10/10 WCAG 2.1 AA contrast.",
      "Added instant 1-click 5-Material switcher & proof strip in the Hero plus Exclusive badges on Ceramic, Anodized, and Obsidian in MaterialSwatchLab.",
      "Rewrote root & package READMEs with v2.3.0 verified screenshots, full 101-item linked docs index, AI-Native CLI/MCP/Skills guide, and trungtien-org sister libraries directory.",
    ],
    highlightsVi: [
      "Xuất bản báo cáo nghiên cứu đối thủ trực tiếp (docs/competitor-study.md) khảo sát Liquid Glass UI, Glassy UI, Mo Ui Kit, ABM UI, Ti UI Library và Gallium UI.",
      "Tinh chỉnh viền quang học Liquid Glass (meniscus tán sắc 1px sắc nét, điểm bắt sáng mái vòm, phản xạ nội toàn phần cạnh đối diện) và bổ sung lưới + dải màu khúc xạ phía sau OpticalCard ở Hero.",
      "Nâng cấp độ trong khuếch tán của Acrylic (blur 18px, saturate 148%) và ánh kim lỏng 3 dải dị hướng CNC của Anodized — thuần CSS 60fps, giữ trọn 10/10 WCAG 2.1 AA.",
      "Bổ sung thanh chuyển nhanh 5 chất liệu 1-nhấn & dải thông số nổi bật ngay trên Hero cùng nhãn Độc quyền trên Ceramic, Anodized, Obsidian trong MaterialSwatchLab.",
      "Viết lại toàn diện README gốc & README từng gói với ảnh chụp v2.3.0 thật, danh mục đầy đủ 101 mục có link /docs/:slug, hướng dẫn CLI/MCP/Skills và bảng hệ sinh thái trungtien-org.",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-12-29",
    tag: "Registry",
    titleEn: "Production shadcn Registry, Scoped Packages, Router, /docs/:slug & WCAG AA Overhaul",
    titleVi: "Chuẩn hóa shadcn Registry, Scope @trungtien-org/*, Router SPA, /docs/:slug & Kiểm toán WCAG AA",
    highlightsEn: [
      "Migrated package scope to @trungtien-org/prism-ui & @trungtien-org/prism-ui-cli (v2.2.0) and removed unsafe unscoped npm install prism-ui commands.",
      "Upgraded shadcn Registry generator: 100% full-URL registryDependencies, automatic @/components/ui/prism/* and @/lib/prism/* import rewriting, auto external dependency detection, and 'use client' directives.",
      "Bundled offline r/*.json, llms.txt, and 10 skills into @trungtien-org/prism-ui-cli dist/assets so CLI and stdio MCP run 100% standalone outside the monorepo.",
      "Added History SPA Router with URL state sync (?theme&mode&lang), 101 dedicated /docs/:slug API detail pages, /icons, /skills, /releases, and Optical404 recovery page.",
      "Mathematically fixed WCAG 2.1 AA contrast (>= 4.5:1) across all 10 material × mode pairs (Anodized Light & Ceramic Light upgraded > 5.7:1), fixed mobile Liquid Glass horizontal overflow (0px), and fixed Vietnamese display line-height (>= 1.22).",
      "Applied Knowns UI Skills checkers (surface-theming, alignment, accessibility, data-presentation, motion-choreography) achieving 0 errors.",
      "Deepened material identity: Gallium-inspired anisotropic Anodized sheen, Ti UI frosted Acrylic diffusion, material-aware FloatingCommandOrb & LiquidProgressBar, and fixed Obsidian Dark switch contrast.",
    ],
    highlightsVi: [
      "Đổi sang scope chung @trungtien-org/prism-ui & @trungtien-org/prism-ui-cli (v2.2.0) và loại bỏ hoàn toàn lệnh npm install prism-ui dễ cài nhầm gói bên ngoài.",
      "Nâng cấp trình sinh shadcn Registry: 100% registryDependencies dùng full URL, tự động viết lại import sang alias @/components/ui/prism/* và @/lib/prism/*, kê đủ dependencies ngoài và chèn directive 'use client'.",
      "Đóng gói sẵn r/*.json, llms.txt và 10 skills vào packages/cli/dist/assets/ giúp CLI & stdio MCP chạy độc lập 100% từ bất kỳ thư mục nào.",
      "Bổ sung SPA Router đồng bộ trạng thái URL (?theme&mode&lang), 101 trang chi tiết API /docs/:slug, /icons, /skills, /releases và trang 404 Optical404 riêng.",
      "Sửa triệt để tương phản WCAG 2.1 AA (>= 4.5:1) trên đủ 10 tổ hợp vật liệu × chế độ (Nhôm CNC Sáng & Gốm Sáng > 5.7:1), xóa lỗi tràn ngang mobile Kính Lỏng (0px) và chuẩn hóa line-height tiêu đề tiếng Việt (>= 1.22).",
      "Áp dụng bộ kiểm định Knowns UI Skills (surface-theming, alignment, accessibility, data-presentation, motion-choreography) đạt 0 lỗi.",
      "Tăng chiều sâu 5 vật liệu: ánh kim dị hướng cho Anodized, tán xạ mịn cho Acrylic, FloatingCommandOrb & LiquidProgressBar biến hóa theo vật liệu và sửa tương phản nút gạt Obsidian Dark.",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-12-29",
    tag: "Materials",
    titleEn: "Five Physically Distinct Architectural Materials & Native Swatch Studios",
    titleVi: "Đại tu Bản sắc 5 Chất liệu Vật lý Khác biệt & Phòng sáng Riêng",
    highlightsEn: [
      "Separated optical physics across Liquid Glass (blur 28px), Acrylic (frosted micro-noise 16px), 100% opaque Ceramic, 100% opaque CNC brushed Anodized, and volcanic piano Obsidian.",
      "Upgraded MaterialSwatchLab with isolated <PrismProvider target='self'> studio environments.",
    ],
    highlightsVi: [
      "Tách biệt hoàn toàn vật lý bề mặt giữa Kính Lỏng (blur 28px), Mica Mờ (16px hạt sương), Gốm đục đặc 100%, Nhôm phay CNC đục đặc 100% và Đá Đen Piano.",
      "Nâng cấp MaterialSwatchLab với phòng sáng độc lập <PrismProvider target='self'>.",
    ],
  },
  {
    version: "2.0.0",
    date: "2026-12-28",
    tag: "Parity",
    titleEn: "101 Registry Items, 76 Geometric Icons & 100% Live Interactive Showcase",
    titleVi: "101 Thành phần Registry, 76 Biểu tượng & 100% Showcase Chạy Thật",
    highlightsEn: [
      "Expanded library to 58 accessible Base UI primitives, 40 optical & commercial blocks, 3 foundation kits, and 76 geometric SVG icons.",
      "Added automated 100% showcase coverage verification (verify-showcase-coverage.mjs).",
    ],
    highlightsVi: [
      "Mở rộng thư viện lên 58 Base UI chuẩn tiếp cận, 40 khối quang học & thương mại, 3 gói nền tảng và 76 biểu tượng SVG.",
      "Bổ sung kiểm định độ phủ 100% demo trực tiếp (verify-showcase-coverage.mjs).",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-12-28",
    tag: "Genesis",
    titleEn: "Initial Prism UI Architecture, 60fps Light Rig, CLI, MCP & 10 Skills",
    titleVi: "Khởi tạo Kiến trúc Prism UI, Nguồn sáng 60fps, CLI, MCP & 10 Skills",
    highlightsEn: [
      "Built core rAF-throttled Light Rig, SVG refraction filters, Web Audio acoustic synth, stdio MCP server (8 tools, 3 resources), and bilingual EN/VI docs.",
    ],
    highlightsVi: [
      "Xây dựng hệ thống nguồn sáng rAF 60fps, bộ lọc khúc xạ SVG, tổng hợp âm thanh Web Audio, máy chủ MCP stdio (8 công cụ, 3 tài nguyên) và tài liệu song ngữ EN/VI.",
    ],
  },
];

export function ReleasesPage({ locale }: ReleasesPageProps) {
  const t = COPY[locale];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 pt-8 pb-20">
      <div className="flex flex-col gap-2">
        <p className="prism-mono text-xs font-medium text-[var(--prism-muted)]">
          CHANGELOG · v2.4.0
        </p>
        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
          {t.releases.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
          {t.releases.subtitle}
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {RELEASES.map((rel) => (
          <AdaptiveSurface key={rel.version} surfaceRole="reading" padding="lg" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <SparklesIcon size={17} className="text-[var(--prism-accent)]" />
                <span className="prism-mono text-base font-bold text-[var(--prism-fg)]">
                  v{rel.version}
                </span>
                <Badge variant={rel.version === "2.4.0" ? "accent" : "glass"}>
                  {rel.tag}
                </Badge>
              </div>
              <time className="prism-mono text-xs text-[var(--prism-muted)]">
                {rel.date}
              </time>
            </div>

            <h2 className="prism-display text-xl font-semibold text-[var(--prism-fg)]">
              {locale === "vi" ? rel.titleVi : rel.titleEn}
            </h2>

            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
              {(locale === "vi" ? rel.highlightsVi : rel.highlightsEn).map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--prism-accent)]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </AdaptiveSurface>
        ))}
      </div>
    </div>
  );
}
