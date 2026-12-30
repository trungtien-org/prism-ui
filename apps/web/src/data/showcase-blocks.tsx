import * as React from "react";
import {
  AiAgentCard,
  AiPromptConsole,
  AmbientWeatherGlass,
  ApertureIcon,
  AppShell,
  AuthCard,
  Badge,
  BentoSpotlightGrid,
  CompassIcon,
  ControlCenter,
  DataFlow,
  DataTable,
  ExecutionTrace,
  ExportPanel,
  FloatingCommandOrb,
  FocusTimer,
  FolderDeck,
  FullChat,
  GlassInspector,
  GlassMetricStrip,
  GlassTerminal,
  GridIcon,
  HomeIcon,
  KanbanBoard,
  LampIcon,
  Leaderboard,
  LightRigControlBar,
  MarketingShowcase,
  MaterialSwatchLab,
  NotificationCenter,
  Optical404,
  OpticalCard,
  OpticalChart,
  OpticalMediaPlayer,
  PalettePicker,
  PricingGlassMatrix,
  ProjectChecklist,
  PromptLibrary,
  Questionnaire,
  RefractionLens,
  ShieldIcon,
  SmartDeviceTile,
  SparklesIcon,
  SpatialDock,
  SpatialNotificationStack,
  SpatialToolbar,
  SpatialWindow,
  TactileDialControl,
  Timeline,
  UptimeHeatmap,
} from "@trungtien-org/prism-ui";
import type { ShowcaseItem } from "./showcase-types";

function SpatialToolbarDemo({ locale }: { locale: "en" | "vi" }) {
  const [active, setActive] = React.useState("light");
  return (
    <div className="flex justify-center">
      <SpatialToolbar
        activeId={active}
        onSelect={setActive}
        ariaLabel={locale === "vi" ? "Thanh công cụ phòng sáng" : "Studio toolbar"}
        items={[
          { id: "light", label: locale === "vi" ? "Nguồn sáng" : "Light", icon: <CompassIcon size={14} /> },
          { id: "lens", label: locale === "vi" ? "Thấu kính" : "Lens", icon: <ApertureIcon size={14} /> },
          { id: "grid", label: locale === "vi" ? "Lưới đo" : "Grid", icon: <GridIcon size={14} />, dividerBefore: true },
        ]}
        trailing={<span className="prism-mono text-xs text-[var(--prism-muted)]">135°</span>}
      />
    </div>
  );
}

function TactileDialDemo() {
  const [val, setVal] = React.useState(22);
  return (
    <TactileDialControl
      label="Studio Ambient"
      value={val}
      min={16}
      max={30}
      unit="°C"
      onChange={setVal}
    />
  );
}

function SmartDeviceDemo() {
  const [active, setActive] = React.useState(true);
  return (
    <SmartDeviceTile
      name="Atelier Ceramic Lamp"
      room="Living Studio"
      statusText={active ? "2700K · 76%" : "Off"}
      metric={active ? "18W" : "0W"}
      icon={<LampIcon size={20} />}
      active={active}
      onToggle={setActive}
    />
  );
}

function SpatialDockDemo() {
  const [activeId, setActiveId] = React.useState("optics");
  return (
    <div className="flex justify-center py-2">
      <SpatialDock
        activeId={activeId}
        onSelect={setActiveId}
        items={[
          { id: "optics", label: "Optics", icon: <ApertureIcon size={18} /> },
          { id: "home", label: "Studio", icon: <HomeIcon size={18} /> },
          { id: "grid", label: "Catalog", icon: <GridIcon size={18} /> },
          { id: "ai", label: "Copilot", icon: <SparklesIcon size={18} />, badge: 3 },
        ]}
      />
    </div>
  );
}

interface SampleMetricRow {
  id: string;
  surface: string;
  blur: string;
  contrast: number;
  status: string;
}

const SAMPLE_TABLE_ROWS: readonly SampleMetricRow[] = [
  { id: "1", surface: "liquid-glass", blur: "24px", contrast: 7.4, status: "Verified" },
  { id: "2", surface: "acrylic", blur: "28px", contrast: 6.9, status: "Verified" },
  { id: "3", surface: "ceramic", blur: "10px", contrast: 9.2, status: "Verified" },
  { id: "4", surface: "anodized", blur: "14px", contrast: 8.1, status: "Verified" },
  { id: "5", surface: "obsidian", blur: "20px", contrast: 11.4, status: "Verified" },
  { id: "6", surface: "liquid-glass (light)", blur: "24px", contrast: 6.8, status: "Verified" },
];

export const SHOWCASE_BLOCK_ITEMS: readonly ShowcaseItem[] = [
  // =========================================================================
  // 1. Optical & Spatial Signature Blocks (15 original)
  // =========================================================================
  {
    slug: "optical-card",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "OpticalCard",
    titleVi: "OpticalCard",
    description: "Refracting specular surface card with local pointer tracking, chamfered 1px rim, and optional 3D micro-tilt.",
    descriptionVi: "Thẻ kính khúc xạ theo tọa độ con trỏ, viền specular 1px và nghiêng vi mô 3D tùy chọn.",
    code: `<OpticalCard tilt chromatic elevation="lg">\n  <h4>Optical Surface</h4>\n</OpticalCard>`,
    renderDemo: () => (
      <OpticalCard tilt chromatic>
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="prism-display text-sm font-semibold text-[var(--prism-fg)]">
              Interactive Tilt & Specular Rim
            </p>
            <p className="mt-1 text-xs text-[var(--prism-fg-secondary)]">
              Move your pointer across this card to trace the specular light highlight.
            </p>
          </div>
          <Badge variant="accent">IOR 1.48</Badge>
        </div>
      </OpticalCard>
    ),
  },
  {
    slug: "spatial-dock",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "SpatialDock",
    titleVi: "SpatialDock",
    description: "visionOS/macOS floating dock with pointer proximity spring magnification and notification badges.",
    descriptionVi: "Thanh dock nổi kiểu visionOS/macOS phóng đại đàn hồi theo con trỏ chuột.",
    code: `<SpatialDock activeId="optics" items={dockItems} />`,
    renderDemo: () => <SpatialDockDemo />,
  },
  {
    slug: "floating-command-orb",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "FloatingCommandOrb",
    titleVi: "FloatingCommandOrb",
    description: "Multi-state optical AI orb (idle, listening, thinking, speaking) with chromatic breathing aurora.",
    descriptionVi: "Quả cầu trợ lý AI đa trạng thái với hiệu ứng thở quang phổ dịu nhẹ.",
    code: `<FloatingCommandOrb state="thinking" label="Prism Orb" />`,
    renderDemo: () => <FloatingOrbDemo />,
  },
  {
    slug: "refraction-lens",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "RefractionLens",
    titleVi: "RefractionLens",
    description: "Interactive draggable liquid-glass lens revealing curved optical dispersion across content.",
    descriptionVi: "Thấu kính kính lỏng kéo thả tương tác trực tiếp bằng chuột hoặc phím mũi tên.",
    span: "full",
    code: `<RefractionLens title="Interactive Optical Lens" />`,
    renderDemo: () => (
      <RefractionLens
        title="Interactive Optical Refraction Lens"
        subtitle="Drag the lens across the glass grid to observe curved specular dispersion."
      />
    ),
  },
  {
    slug: "ambient-weather-glass",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "AmbientWeatherGlass",
    titleVi: "AmbientWeatherGlass",
    description: "Atmospheric glass weather tile with subtle ambient radiance and hourly optical forecast.",
    descriptionVi: "Thẻ thời tiết kính quang học kèm bầu không khí ánh sáng động.",
    code: `<AmbientWeatherGlass location="Kyoto · Higashiyama" temperature="22°" />`,
    renderDemo: () => <AmbientWeatherGlass location="Kyoto · Higashiyama" />,
  },
  {
    slug: "material-swatch-lab",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "MaterialSwatchLab",
    titleVi: "MaterialSwatchLab",
    description: "Live side-by-side material comparator running 5 isolated scoped PrismProviders.",
    descriptionVi: "Phòng thí nghiệm so sánh trực tiếp 5 vật liệu vật lý độc lập nhau.",
    span: "full",
    code: `<MaterialSwatchLab locale="en" />`,
    renderDemo: (locale) => <MaterialSwatchLab locale={locale} />,
  },
  {
    slug: "bento-spotlight-grid",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "BentoSpotlightGrid",
    titleVi: "BentoSpotlightGrid",
    description: "Responsive Bento architecture grid with seamless pointer spotlight illumination.",
    descriptionVi: "Lưới Bento chiếu spotlight liền mạch theo chuyển động con trỏ chuột.",
    span: "full",
    code: `<BentoSpotlightGrid items={bentoItems} />`,
    renderDemo: () => (
      <BentoSpotlightGrid
        items={[
          {
            id: "s1",
            eyebrow: "OPTICS",
            title: "Pointer-Reactive Specular",
            description: "Real-time angle & intensity CSS variables updated via 60fps rAF.",
            metric: "60 FPS",
            span: "2",
            icon: <CompassIcon size={17} />,
          },
          {
            id: "s2",
            eyebrow: "ACCESSIBILITY",
            title: "WCAG AA Floor",
            description: "Reduced-transparency opaque fallback across all 5 surfaces.",
            metric: "≥ 4.5:1",
            span: "1",
            icon: <ShieldIcon size={17} />,
          },
        ]}
      />
    ),
  },
  {
    slug: "light-rig-control-bar",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "LightRigControlBar",
    titleVi: "LightRigControlBar",
    description: "Live control dock for Light Mode (Pointer/Ambient/Fixed), Refraction level, and Acoustics.",
    descriptionVi: "Thanh điều khiển trực tiếp chế độ ánh sáng, mức khúc xạ và âm thanh xúc giác.",
    span: "full",
    code: `<LightRigControlBar locale="en" />`,
    renderDemo: (locale) => <LightRigControlBar locale={locale} />,
  },
  {
    slug: "glass-metric-strip",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "GlassMetricStrip",
    titleVi: "GlassMetricStrip",
    description: "Layered translucent KPI metric strip paired with crisp inline SVG sparklines.",
    descriptionVi: "Dải chỉ số KPI kính nhiều lớp đi kèm biểu đồ sparkline SVG sắc nét.",
    span: "full",
    code: `<GlassMetricStrip items={metrics} />`,
    renderDemo: () => (
      <GlassMetricStrip
        items={[
          { id: "m1", label: "Registry Items", value: "101", delta: "+98% v2", positive: true, sparkline: [24, 38, 44, 51, 78, 101] },
          { id: "m2", label: "Frame Latency", value: "1.2 ms", delta: "-0.3ms", positive: true, sparkline: [2.4, 2.1, 1.8, 1.5, 1.3, 1.2] },
          { id: "m3", label: "WCAG Score", value: "100%", delta: "AA Pass", positive: true, sparkline: [90, 92, 95, 97, 99, 100] },
        ]}
      />
    ),
  },
  {
    slug: "spatial-notification-stack",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "SpatialNotificationStack",
    titleVi: "SpatialNotificationStack",
    description: "Depth-layered floating notification stack with dismissible translucent cards.",
    descriptionVi: "Ngăn xếp thông báo nổi phân tầng chiều sâu quang học.",
    code: `<SpatialNotificationStack items={items} />`,
    renderDemo: () => (
      <SpatialNotificationStack
        title="Optical Feed"
        items={[
          { id: "n1", app: "Light Rig", title: "Specular synced", message: "Pointer azimuth 135°", time: "Now", tone: "accent" },
          { id: "n2", app: "Registry", title: "101 items live", message: "All demos verified", time: "2m", tone: "success" },
        ]}
      />
    ),
  },
  {
    slug: "optical-media-player",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "OpticalMediaPlayer",
    titleVi: "OpticalMediaPlayer",
    description: "Glass hi-res audio & media controller with reactive waveform bars and tactile playback.",
    descriptionVi: "Trình phát âm thanh kính quang học kèm sóng phổ động và nút điều khiển xúc giác.",
    code: `<OpticalMediaPlayer trackTitle="Nocturne in Glass" artist="Sora Takahashi" />`,
    renderDemo: () => (
      <OpticalMediaPlayer
        trackTitle="Nocturne in Liquid Glass"
        artist="Sora Takahashi"
        album="Spatial Hi-Res · Atmos"
      />
    ),
  },
  {
    slug: "tactile-dial-control",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "TactileDialControl",
    titleVi: "TactileDialControl",
    description: "Physical rotary knob for climate, luminance, or audio with pointer drag and arrow-key control.",
    descriptionVi: "Núm xoay vật lý cho nhiệt độ, ánh sáng hoặc âm lượng hỗ trợ kéo chuột và phím.",
    code: `<TactileDialControl label="Climate" value={22} unit="°C" onChange={setVal} />`,
    renderDemo: () => <TactileDialDemo />,
  },
  {
    slug: "ai-prompt-console",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "AiPromptConsole",
    titleVi: "AiPromptConsole",
    description: "Translucent WCAG-calibrated AI copilot console with quick prompt chips and live replies.",
    descriptionVi: "Khung trò chuyện trợ lý AI trong suốt chuẩn WCAG kèm gợi ý nhanh.",
    code: `<AiPromptConsole title="Prism Copilot" modelLabel="Optical-4.5" />`,
    renderDemo: () => <AiPromptConsole title="Prism Copilot" modelLabel="Optical-4.5" />,
  },
  {
    slug: "pricing-glass-matrix",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "PricingGlassMatrix",
    titleVi: "PricingGlassMatrix",
    description: "Commercial multi-tier optical pricing table with highlighted specular flagship card.",
    descriptionVi: "Bảng giá thương mại nhiều gói với điểm nhấn specular nổi bật.",
    span: "full",
    code: `<PricingGlassMatrix tiers={tiers} />`,
    renderDemo: (locale) => <PricingMatrixDemo locale={locale} />,
  },
  {
    slug: "smart-device-tile",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "SmartDeviceTile",
    titleVi: "SmartDeviceTile",
    description: "Connected smart-home glass control tile with live illuminated active state.",
    descriptionVi: "Ô điều khiển thiết bị thông minh phát sáng trạng thái bật/tắt sống động.",
    code: `<SmartDeviceTile name="Atelier Lamp" room="Studio" active={true} onToggle={setActive} />`,
    renderDemo: () => <SmartDeviceDemo />,
  },

  // =========================================================================
  // 2. Data & Ops Blocks (7 new v2 blocks)
  // =========================================================================
  {
    slug: "data-table",
    group: "block",
    category: "Data & Ops",
    categoryVi: "Dữ liệu & Vận hành",
    title: "DataTable",
    titleVi: "DataTable",
    description: "Full optical glass/ceramic data grid with sorting, live search, multi-row selection, and pagination.",
    descriptionVi: "Bảng dữ liệu kính/gốm đầy đủ sắp xếp cột, tìm kiếm tức thì, chọn nhiều dòng và phân trang.",
    span: "full",
    code: `<DataTable title="Material Telemetry" columns={columns} data={rows} pageSize={4} />`,
    renderDemo: () => (
      <DataTable
        title="Optical Material Telemetry"
        pageSize={4}
        data={SAMPLE_TABLE_ROWS}
        columns={[
          { key: "surface", header: "Surface", sortable: true },
          { key: "blur", header: "Backdrop Blur", sortable: true },
          {
            key: "contrast",
            header: "WCAG Ratio",
            sortable: true,
            align: "right",
            render: (r) => <span className="prism-mono font-semibold">{r.contrast}:1</span>,
          },
          {
            key: "status",
            header: "Status",
            render: (r) => <Badge variant="success" dot>{r.status}</Badge>,
          },
        ]}
      />
    ),
  },
  {
    slug: "data-flow",
    group: "block",
    category: "Data & Ops",
    categoryVi: "Dữ liệu & Vận hành",
    title: "DataFlow",
    titleVi: "DataFlow",
    description: "Optical node graph connected by smooth luminous SVG bezier light beams with selectable inspection.",
    descriptionVi: "Sơ đồ node quang học nối tia sáng bezier mượt kèm chọn node xem thông số.",
    span: "full",
    code: `<DataFlow title="Optical Signal Pipeline" />`,
    renderDemo: () => <DataFlow />,
  },
  {
    slug: "kanban-board",
    group: "block",
    category: "Data & Ops",
    categoryVi: "Dữ liệu & Vận hành",
    title: "KanbanBoard",
    titleVi: "KanbanBoard",
    description: "Layered glass column board supporting live card transitions across columns and quick task creation.",
    descriptionVi: "Bảng Kanban kính phân tầng hỗ trợ chuyển cột thật và thêm thẻ công việc nhanh.",
    span: "full",
    code: `<KanbanBoard />`,
    renderDemo: () => <KanbanBoard />,
  },
  {
    slug: "timeline",
    group: "block",
    category: "Data & Ops",
    categoryVi: "Dữ liệu & Vận hành",
    title: "Timeline",
    titleVi: "Timeline",
    description: "Luminous optical milestone timeline with glowing active indicators and status badges.",
    descriptionVi: "Dòng thời gian phát sáng với mốc hoàn thành, đang chạy và kế hoạch.",
    span: "full",
    code: `<Timeline />`,
    renderDemo: () => <Timeline />,
  },
  {
    slug: "uptime-heatmap",
    group: "block",
    category: "Data & Ops",
    categoryVi: "Dữ liệu & Vận hành",
    title: "UptimeHeatmap",
    titleVi: "UptimeHeatmap",
    description: "90-day optical reliability matrix with luminous status cells and hover latency inspector.",
    descriptionVi: "Lưới 90 ngày trạng thái dịch vụ có phát sáng độ tin cậy và tooltip độ trễ.",
    span: "full",
    code: `<UptimeHeatmap serviceName="Prism Registry CDN" />`,
    renderDemo: () => <UptimeHeatmap />,
  },
  {
    slug: "optical-chart",
    group: "block",
    category: "Data & Ops",
    categoryVi: "Dữ liệu & Vận hành",
    title: "OpticalChart",
    titleVi: "OpticalChart",
    description: "Apple Health / Linear inspired translucent SVG area, line, and bar chart with live mode switch.",
    descriptionVi: "Biểu đồ cột, đường và vùng kính mờ kiểu Apple Health / Linear có chuyển đổi chế độ.",
    code: `<OpticalChart title="Optical Frame Budget" unit="fps" />`,
    renderDemo: () => <OpticalChart />,
  },
  {
    slug: "leaderboard",
    group: "block",
    category: "Data & Ops",
    categoryVi: "Dữ liệu & Vận hành",
    title: "Leaderboard",
    titleVi: "Leaderboard",
    description: "Architectural ranking board with specular rank badges, proportional score bars, and trend deltas.",
    descriptionVi: "Bảng xếp hạng sang trọng với huy hiệu thứ hạng, thanh điểm và chỉ số tăng trưởng.",
    code: `<Leaderboard title="Design Engineering Rankings" />`,
    renderDemo: () => <Leaderboard />,
  },

  // =========================================================================
  // 3. AI & Developer Blocks (6 new v2 blocks)
  // =========================================================================
  {
    slug: "ai-agent-card",
    group: "block",
    category: "AI & Developer",
    categoryVi: "AI & Lập trình",
    title: "AiAgentCard",
    titleVi: "AiAgentCard",
    description: "Autonomous AI agent card with breathing optical orb states (idle, thinking, tool-call, streaming).",
    descriptionVi: "Thẻ tác tử AI kèm quả cầu quang học đa trạng thái và thông số token/công cụ.",
    code: `<AiAgentCard name="Prism Optics Architect" initialStatus="thinking" />`,
    renderDemo: () => <AiAgentCard />,
  },
  {
    slug: "execution-trace",
    group: "block",
    category: "AI & Developer",
    categoryVi: "AI & Lập trình",
    title: "ExecutionTrace",
    titleVi: "ExecutionTrace",
    description: "Step-by-step agent trace inspector with proportional latency bars, token counts, and expandable payloads.",
    descriptionVi: "Bộ soi vết tác tử AI từng bước kèm độ trễ, lượng token và chi tiết JSON.",
    code: `<ExecutionTrace traceId="tr_01J9PRISM" />`,
    renderDemo: () => <ExecutionTrace />,
  },
  {
    slug: "full-chat",
    group: "block",
    category: "AI & Developer",
    categoryVi: "AI & Lập trình",
    title: "FullChat",
    titleVi: "FullChat",
    description: "Multi-room optical AI workspace chat with frosted channel sidebar and live interactive replies.",
    descriptionVi: "Không gian trò chuyện AI đa phòng với thanh kênh kính mờ và gửi tin nhắn thật.",
    span: "full",
    code: `<FullChat />`,
    renderDemo: () => <FullChat />,
  },
  {
    slug: "prompt-library",
    group: "block",
    category: "AI & Developer",
    categoryVi: "AI & Lập trình",
    title: "PromptLibrary",
    titleVi: "PromptLibrary",
    description: "Searchable and filterable optical prompt gallery with category pills and one-click copy.",
    descriptionVi: "Thư viện mẫu prompt lọc theo nhóm, tìm kiếm tức thì và sao chép 1 chạm.",
    span: "full",
    code: `<PromptLibrary />`,
    renderDemo: () => <PromptLibrary />,
  },
  {
    slug: "glass-terminal",
    group: "block",
    category: "AI & Developer",
    categoryVi: "AI & Lập trình",
    title: "GlassTerminal",
    titleVi: "GlassTerminal",
    description: "Smoked optical interactive shell where you can run live commands (help, status, theme, ls, prism, clear).",
    descriptionVi: "Terminal kính khói tương tác gõ lệnh chạy thật (help, status, theme, ls, prism, clear).",
    code: `<GlassTerminal title="prism-shell — zsh" />`,
    renderDemo: () => <GlassTerminal />,
  },
  {
    slug: "notification-center",
    group: "block",
    category: "AI & Developer",
    categoryVi: "AI & Lập trình",
    title: "NotificationCenter",
    titleVi: "NotificationCenter",
    description: "Frosted glass inbox with All/Unread filters, mark-all-read action, and individual dismiss.",
    descriptionVi: "Trung tâm thông báo kính mờ lọc chưa đọc, đánh dấu đã đọc và xóa từng mục.",
    code: `<NotificationCenter />`,
    renderDemo: () => <NotificationCenter />,
  },

  // =========================================================================
  // 4. Workspace & Productivity Blocks (9 new v2 blocks)
  // =========================================================================
  {
    slug: "app-shell",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "AppShell",
    titleVi: "AppShell",
    description: "Spatial application shell with collapsible frosted sidebar, floating topbar, and workspace canvas.",
    descriptionVi: "Khung ứng dụng không gian với thanh bên kính thu gọn được, thanh trên và vùng nội dung.",
    span: "full",
    code: `<AppShell brand="Prism Workspace" />`,
    renderDemo: () => <AppShell />,
  },
  {
    slug: "control-center",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "ControlCenter",
    titleVi: "ControlCenter",
    description: "macOS/visionOS inspired optical control deck with connectivity tiles and brightness/volume sliders.",
    descriptionVi: "Bảng điều khiển kiểu macOS/visionOS với các ô kết nối và thanh trượt độ sáng/âm lượng.",
    code: `<ControlCenter />`,
    renderDemo: () => <ControlCenter />,
  },
  {
    slug: "focus-timer",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "FocusTimer",
    titleVi: "FocusTimer",
    description: "Live Pomodoro optical ring timer with SVG luminous progress arc, presets, and session tracking.",
    descriptionVi: "Vòng tròn quang học đếm giờ Pomodoro chạy thật với các chế độ tập trung/nghỉ.",
    code: `<FocusTimer />`,
    renderDemo: () => <FocusTimer />,
  },
  {
    slug: "project-checklist",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "ProjectChecklist",
    titleVi: "ProjectChecklist",
    description: "Milestone checklist with liquid progress bar, toggleable tasks, and quick add input.",
    descriptionVi: "Danh sách tiến độ dự án có thanh chất lỏng, đánh dấu hoàn thành và thêm việc nhanh.",
    code: `<ProjectChecklist title="Release Launch Checklist" />`,
    renderDemo: () => <ProjectChecklist />,
  },
  {
    slug: "export-panel",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "ExportPanel",
    titleVi: "ExportPanel",
    description: "Multi-format optical exporter synced to active theme for CSS, JSON, React JSX, and CLI.",
    descriptionVi: "Bảng xuất mã đồng bộ chất liệu hiện tại cho CSS Tokens, JSON, JSX và lệnh CLI.",
    code: `<ExportPanel />`,
    renderDemo: () => <ExportPanel />,
  },
  {
    slug: "palette-picker",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "PalettePicker",
    titleVi: "PalettePicker",
    description: "Optical material & light configurator with live swatches across all 5 surfaces and sheen slider.",
    descriptionVi: "Bộ chọn ánh sáng và sắc thái bề mặt chuyển đổi tức thì 5 vật liệu vật lý.",
    code: `<PalettePicker />`,
    renderDemo: () => <PalettePicker />,
  },
  {
    slug: "questionnaire",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "Questionnaire",
    titleVi: "Questionnaire",
    description: "Multi-step optical onboarding wizard with selectable glass option cards and completion profile.",
    descriptionVi: "Wizard thiết lập nhiều bước với thẻ chọn kính mờ và tóm tắt cấu hình hoàn tất.",
    code: `<Questionnaire />`,
    renderDemo: () => <Questionnaire />,
  },
  {
    slug: "spatial-window",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "SpatialWindow",
    titleVi: "SpatialWindow",
    description: "Floating spatial window frame with frosted titlebar, interactive collapse/focus controls, and status footer.",
    descriptionVi: "Cửa sổ nổi không gian có thanh tiêu đề kính mờ, nút thu gọn/mở rộng và thanh trạng thái.",
    code: `<SpatialWindow title="Optical Inspector.app" />`,
    renderDemo: () => <SpatialWindow />,
  },
  {
    slug: "folder-deck",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "FolderDeck",
    titleVi: "FolderDeck",
    description: "3D layered glass folder stack with interactive fan-out selection and active file preview strip.",
    descriptionVi: "Ngăn xếp thư mục kính xếp lớp 3D nhẹ kèm xem nhanh danh sách tệp bên trong.",
    span: "full",
    code: `<FolderDeck />`,
    renderDemo: () => <FolderDeck />,
  },

  // =========================================================================
  // 5. SaaS, Marketing & Delight Blocks (3 new v2 blocks)
  // =========================================================================
  {
    slug: "auth-card",
    group: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Trải nghiệm",
    title: "AuthCard",
    titleVi: "AuthCard",
    description: "Commercial-grade optical authentication card with Password & Magic Link tabs and validation feedback.",
    descriptionVi: "Thẻ đăng nhập/xác thực chuẩn thương mại cao cấp hỗ trợ Mật khẩu và Magic Link.",
    span: "full",
    code: `<AuthCard title="Sign in to Prism Studio" />`,
    renderDemo: () => <AuthCard />,
  },
  {
    slug: "marketing-showcase",
    group: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Trải nghiệm",
    title: "MarketingShowcase",
    titleVi: "MarketingShowcase",
    description: "Specular Bento product showcase grid with hero statement, material pillars, and CTA.",
    descriptionVi: "Lưới Bento giới thiệu sản phẩm phản sáng với điểm nhấn vật liệu và nút kêu gọi hành động.",
    span: "full",
    code: `<MarketingShowcase />`,
    renderDemo: () => <MarketingShowcase />,
  },
  {
    slug: "spatial-toolbar",
    group: "block",
    category: "Optical & Spatial",
    categoryVi: "Quang học & Không gian",
    title: "SpatialToolbar",
    titleVi: "SpatialToolbar",
    description:
      "Slim floating optical studio toolbar with active tool states, grouped dividers, and reduced-transparency fallback.",
    descriptionVi:
      "Thanh công cụ nổi mảnh cho phòng ánh sáng với trạng thái chọn rõ, phân nhóm và fallback reduced-transparency.",
    code: `<SpatialToolbar activeId="light" items={tools} trailing={<span>135°</span>} />`,
    renderDemo: (locale) => <SpatialToolbarDemo locale={locale} />,
  },
  {
    slug: "glass-inspector",
    group: "block",
    category: "Workspace & Productivity",
    categoryVi: "Không gian làm việc",
    title: "GlassInspector",
    titleVi: "GlassInspector",
    description:
      "Minimal studio inspector panel combining a calm solid reading surface with grouped parameter rows and telemetry footer.",
    descriptionVi:
      "Bảng inspector tối giản trên nền đọc lì ổn định với các nhóm thông số và chân đo đạc.",
    code: `<GlassInspector title="Optics Inspector" sections={sections} footer="AA Verified" />`,
    renderDemo: (locale) => (
      <GlassInspector
        title={locale === "vi" ? "Thông số Quang học" : "Optical Inspector"}
        subtitle={locale === "vi" ? "Phòng hiệu chỉnh bề mặt" : "Surface calibration bench"}
        badge={<Badge variant="accent">IOR 1.48</Badge>}
        sections={[
          {
            id: "s1",
            label: locale === "vi" ? "Môi trường" : "Environment",
            content: (
              <p className="text-xs leading-relaxed text-[var(--prism-fg-secondary)]">
                {locale === "vi"
                  ? "Chữ và bảng thông số đặt trên nền ổn định, tách biệt lớp kính nổi."
                  : "Typography and readouts sit on a stable matte plane separated from floating glass."}
              </p>
            ),
          },
        ]}
        footer={locale === "vi" ? "Khung nhìn 60fps · 0 WebGL" : "60fps Light Rig · 0 WebGL"}
      />
    ),
  },
  {
    slug: "optical-404",
    group: "block",
    category: "SaaS & Delight",
    categoryVi: "SaaS & Trải nghiệm",
    title: "Optical404",
    titleVi: "Optical404",
    description: "Interactive optical 404 screen with pointer-following magnifying lens and instant path search.",
    descriptionVi: "Màn hình 404 quang học có thấu kính theo con trỏ chuột và thanh tìm đường dẫn nhanh.",
    span: "full",
    code: `<Optical404 pathLabel="/optics/unknown-prism" />`,
    renderDemo: () => <Optical404 />,
  },
];


function FloatingOrbDemo() {
  const states = ["idle", "listening", "thinking", "speaking"] as const;
  const [idx, setIdx] = React.useState(2);
  const current = states[idx];
  return (
    <div className="flex flex-col items-center gap-2 py-2">
      <FloatingCommandOrb
        state={current}
        label={`Orb: ${current}`}
        sublabel="Click to cycle state"
        onActivate={() => setIdx((i) => (i + 1) % states.length)}
      />
    </div>
  );
}

function PricingMatrixDemo({ locale }: { locale: "en" | "vi" }) {
  const [selected, setSelected] = React.useState<string>("");
  return (
    <div className="flex flex-col gap-3">
      <PricingGlassMatrix
        tiers={[
          {
            id: "oss",
            name: "Open Source",
            price: "$0",
            period: "/ forever",
            description: "All 118 items, 5 materials, CLI & stdio MCP under MIT.",
            badge: "MIT",
            ctaLabel: selected === "oss" ? (locale === "vi" ? "Đã chọn" : "Selected") : "Install Free",
            features: ["5 Materials × Light/Dark", "shadcn Registry", "Stdio MCP Server"],
            onSelect: () => setSelected("oss"),
          },
          {
            id: "studio",
            name: "Optical Studio",
            price: "$29",
            period: "/ seat",
            description: "Sample commercial tier for local demo testing only.",
            badge: "Demo",
            featured: true,
            ctaLabel: selected === "studio" ? (locale === "vi" ? "Đã chọn" : "Selected") : "Preview Plan",
            features: ["Custom IOR Tokens", "Bilingual EN/VI Kit", "Visual QA Suite"],
            onSelect: () => setSelected("studio"),
          },
          {
            id: "arch",
            name: "Architectural",
            price: "Custom",
            description: "Bespoke optical systems — sample tier (no checkout).",
            ctaLabel: selected === "arch" ? (locale === "vi" ? "Đã chọn" : "Selected") : "Select Demo",
            features: ["Private Registry", "WCAG Audit", "Dedicated Support"],
            onSelect: () => setSelected("arch"),
          },
        ]}
      />
      {selected ? (
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--prism-muted)]">
          <span>
            {locale === "vi"
              ? `Gói mẫu đang chọn: ${selected} (chỉ demo cục bộ, không thanh toán).`
              : `Selected sample tier: ${selected} (local demo only, no checkout).`}
          </span>
          <button
            type="button"
            onClick={() => setSelected("")}
            className="prism-focus-ring cursor-pointer underline hover:text-[var(--prism-fg)]"
          >
            {locale === "vi" ? "Đặt lại" : "Reset"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
