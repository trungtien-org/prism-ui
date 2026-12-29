import * as React from "react";
import {
  AmbientWeatherGlass,
  ApertureIcon,
  ArrowRightIcon,
  Badge,
  BentoSpotlightGrid,
  Button,
  CeramicToggle,
  CheckIcon,
  CompassIcon,
  CopyIcon,
  CpuIcon,
  FloatingCommandOrb,
  GridIcon,
  HomeIcon,
  LayersIcon,
  LightRigControlBar,
  LiquidProgressBar,
  MaterialSwatchLab,
  OpticalCard,
  PRISM_THEMES,
  RefractionLens,
  ShieldIcon,
  SlidersIcon,
  SpatialDock,
  TerminalIcon,
  usePrism,
  type OrbState,
  type PrismTheme,
} from "@trungtien-org/prism-ui";
import { COPY, type Locale, type PageId } from "../i18n/translations";

interface HomePageProps {
  locale: Locale;
  onNavigate: (page: PageId) => void;
}

const ORB_CYCLE: readonly OrbState[] = ["idle", "listening", "thinking", "speaking"];

const ORB_LABELS_VI: Record<OrbState, string> = {
  idle: "sẵn sàng",
  listening: "đang nghe",
  thinking: "đang suy luận",
  speaking: "đang phản hồi",
};

const MATERIAL_STAGE_META: Record<
  PrismTheme,
  {
    eyebrowEn: string;
    eyebrowVi: string;
    metricEn: string;
    metricVi: string;
    barLabelEn: string;
    barLabelVi: string;
    toggleLabelEn: string;
    toggleLabelVi: string;
  }
> = {
  "liquid-glass": {
    eyebrowEn: "REFRACTIVE CRYSTAL STAGE",
    eyebrowVi: "SÂN KHẤU KÍNH LỎNG KHÚC XẠ",
    metricEn: "BLUR 28PX",
    metricVi: "MỜ 28PX",
    barLabelEn: "Refraction Clarity",
    barLabelVi: "Độ khúc xạ quang học",
    toggleLabelEn: "Prismatic Rim",
    toggleLabelVi: "Viền tán sắc",
  },
  acrylic: {
    eyebrowEn: "FROSTED PMMA DIFFUSION",
    eyebrowVi: "TẤM MICA MỜ TÁN XẠ",
    metricEn: "FROST 18PX",
    metricVi: "MICA 18PX",
    barLabelEn: "Luminance Scatter",
    barLabelVi: "Độ khuếch tán sáng",
    toggleLabelEn: "Laser-Cut Edge",
    toggleLabelVi: "Cạnh cắt laser",
  },
  ceramic: {
    eyebrowEn: "KILN-FIRED PORCELAIN PLINTH",
    eyebrowVi: "BỆ GỐM MEN LÌ NHẬT BẢN",
    metricEn: "100% OPAQUE",
    metricVi: "ĐỤC ĐẶC 100%",
    barLabelEn: "Glaze Density",
    barLabelVi: "Độ dày men gốm",
    toggleLabelEn: "Tactile Clay Press",
    toggleLabelVi: "Lún xúc giác gốm",
  },
  anodized: {
    eyebrowEn: "CNC TITANIUM MILLING PLATE",
    eyebrowVi: "TẤM NHÔM PHAY XƯỚC CNC",
    metricEn: "BEVEL 8PX",
    metricVi: "VÁT CNC 8PX",
    barLabelEn: "Anisotropic Sheen",
    barLabelVi: "Ánh kim dị hướng",
    toggleLabelEn: "Milled Chamfer",
    toggleLabelVi: "Cạnh phay vát",
  },
  obsidian: {
    eyebrowEn: "VOLCANIC PIANO MONOLITH",
    eyebrowVi: "KHỐI ĐÁ ĐEN PIANO TỐI GIẢN",
    metricEn: "1PX HAIRLINE",
    metricVi: "VIỀN 1PX",
    barLabelEn: "Spotlight Beam",
    barLabelVi: "Tia sáng định hướng",
    toggleLabelEn: "Silver Hairline",
    toggleLabelVi: "Viền mảnh bạc",
  },
};

export function HomePage({ locale, onNavigate }: HomePageProps) {
  const t = COPY[locale];
  const { theme, setTheme, mode, lightVector, playSound } = usePrism();
  const [copied, setCopied] = React.useState(false);
  const [orbIdx, setOrbIdx] = React.useState(0);
  const [dockActive, setDockActive] = React.useState("optics");
  const [specularEnabled, setSpecularEnabled] = React.useState(true);

  const installCmd =
    "npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json";
  const stageMeta = MATERIAL_STAGE_META[theme];

  const handleCopy = () => {
    void navigator.clipboard?.writeText(installCmd);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const bentoItems = React.useMemo(
    () => [
      {
        id: "b1",
        eyebrow: locale === "vi" ? "VẬT LÝ QUANG HỌC" : "OPTICAL PHYSICS",
        title:
          locale === "vi"
            ? "Nguồn sáng rAF 60fps & 3 Vật liệu Độc quyền"
            : "60fps Light Rig + 3 Exclusive Materials Nobody Else Builds",
        description:
          locale === "vi"
            ? "Không chỉ dừng ở Liquid Glass: chuyển đổi tức thì sang Gốm Men Lì Nhật Bản, Nhôm Phay CNC ánh kim lỏng và Đá Đen Piano — cùng một vòng lặp rAF tự dừng khi ẩn tab."
            : "Go far beyond Liquid Glass: switch instantly to 100% opaque Japanese Ceramic, Gallium-inspired CNC Anodized metal, and volcanic Obsidian on a single visibility-aware rAF loop.",
        metric: locale === "vi" ? `GÓC ${Math.round(lightVector.angle)}°` : `ANGLE ${Math.round(lightVector.angle)}°`,
        span: "2" as const,
        icon: <CompassIcon size={18} />,
      },
      {
        id: "b2",
        eyebrow: "WCAG 2.2 AA",
        title:
          locale === "vi"
            ? "Kiểm toán tương phản thật ≥ 4.5:1"
            : "Verified >= 4.5:1 Contrast Floor",
        description:
          locale === "vi"
            ? "Mọi tổ hợp trong 10 chế độ vật liệu × Sáng/Tối đều đạt chuẩn WCAG AA, kèm fallback prefers-reduced-transparency tự động."
            : "All 10 material × Light/Dark combinations mathematically pass WCAG AA >= 4.5:1 with automatic OS prefers-reduced-transparency fallbacks.",
        metric: "10/10 AA",
        span: "1" as const,
        icon: <ShieldIcon size={18} />,
      },
      {
        id: "b3",
        eyebrow: "SHADCN READY",
        title:
          locale === "vi"
            ? "101+ Mục Miễn Phí Chạy Thật Trên shadcn"
            : "101+ Free Items Ready For shadcn",
        description:
          locale === "vi"
            ? "Nhiều gấp 4 lần bộ 21 component và miễn phí hoàn toàn so với kit $99: full-URL registryDependencies và alias @/ sạch sẽ."
            : "Nearly 5× larger than 21-component kits and 100% MIT open-source vs $99 kits: full-URL registryDependencies with clean @/ alias rewrites.",
        metric: locale === "vi" ? "101 MỤC" : "101 ITEMS",
        span: "1" as const,
        icon: <LayersIcon size={18} />,
      },
      {
        id: "b4",
        eyebrow: locale === "vi" ? "HỆ SINH THÁI AI" : "AI-NATIVE ECOSYSTEM",
        title:
          locale === "vi"
            ? "CLI Độc lập, Stdio MCP Server & 10 Kỹ năng Mô-đun"
            : "Standalone CLI, Stdio MCP Server & 10 Modular Skills",
        description:
          locale === "vi"
            ? "Đóng gói sẵn toàn bộ Registry JSON & 10 skill prism-* bên trong @trungtien-org/prism-ui-cli giúp MCP và CLI chạy mượt cả ngoài monorepo."
            : "Bundled offline registry JSON, llms.txt, and 10 prism-* skills inside @trungtien-org/prism-ui-cli so CLI & 8 MCP tools run anywhere.",
        metric: locale === "vi" ? "8 CÔNG CỤ · 10 SKILLS" : "8 TOOLS · 10 SKILLS",
        span: "2" as const,
        icon: <CpuIcon size={18} />,
      },
    ],
    [locale, lightVector.angle],
  );

  const activeOrbState = ORB_CYCLE[orbIdx];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section — min-w-0 on grid children prevents narrow-viewport horizontal expansion */}
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 pt-6 sm:pt-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex min-w-0 flex-col gap-5 sm:gap-6 lg:col-span-7">
          <div className="min-w-0">
            <Badge variant="accent" dot className="max-w-full whitespace-normal text-left leading-snug">
              {t.hero.badge}
            </Badge>
          </div>

          <h1 className="prism-display break-words text-3xl font-bold leading-[1.22] tracking-tight text-[var(--prism-fg)] sm:text-5xl sm:leading-[1.2] lg:text-[54px] lg:leading-[1.18]">
            {t.hero.title}
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-[var(--prism-fg-secondary)] sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onNavigate("components")}
            >
              {t.hero.ctaPrimary}
              <ArrowRightIcon size={16} />
            </Button>
            <Button
              variant="glass"
              size="lg"
              onClick={() => onNavigate("blocks")}
            >
              {t.hero.ctaSecondary}
            </Button>
          </div>

          {/* Copyable shadcn Registry Install Pill (#1 Working Path) */}
          <div className="flex min-w-0 flex-col gap-2 pt-2">
            <span className="text-xs font-medium text-[var(--prism-muted)]">
              {t.hero.installHint}
            </span>
            <div className="prism-surface flex w-full max-w-2xl min-w-0 items-center justify-between gap-2 rounded-[var(--prism-radius-md)] px-3 py-2.5 sm:gap-3 sm:px-4">
              <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
                <TerminalIcon size={15} className="shrink-0 text-[var(--prism-accent)]" />
                <code className="prism-mono whitespace-nowrap text-xs font-medium text-[var(--prism-fg)]">
                  {installCmd}
                </code>
              </div>
              <Button variant="soft" size="xs" onClick={handleCopy} className="shrink-0">
                {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                <span>{copied ? t.hero.copied : t.hero.copy}</span>
              </Button>
            </div>
            <p className="text-xs leading-relaxed text-[var(--prism-muted)]">
              {t.hero.installNote}
            </p>
          </div>

          {/* Instant Value-Prop Proof Strip (Free 101+ shadcn + 3 Exclusive Materials) */}
          <div className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4">
            {[
              {
                value: "101+",
                label: locale === "vi" ? "Mục shadcn miễn phí" : "Free shadcn items",
              },
              {
                value: "3",
                label: locale === "vi" ? "Vật liệu độc quyền" : "Exclusive materials",
              },
              {
                value: "10/10",
                label: locale === "vi" ? "Chuẩn WCAG 2.1 AA" : "WCAG 2.1 AA pairs",
              },
              {
                value: "60fps",
                label: locale === "vi" ? "0 WebGL · Thuần CSS" : "0 WebGL · Pure CSS",
              },
            ].map((stat) => (
              <div
                key={stat.value}
                className="prism-surface flex flex-col gap-0.5 rounded-[var(--prism-radius-md)] px-3 py-2.5"
              >
                <span className="prism-mono text-base font-bold text-[var(--prism-accent)]">
                  {stat.value}
                </span>
                <span className="text-xs leading-snug text-[var(--prism-fg-secondary)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Optical Hero Stage — Material-Distinct Framing & Overflow-Safe */}
        <div className="relative flex min-w-0 flex-col gap-3.5 overflow-hidden rounded-[var(--prism-radius-xl)] p-2 sm:p-3.5 lg:col-span-5">
          {theme === "liquid-glass" ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-[var(--prism-radius-xl)]"
            >
              {/* Subtle optical refraction reference grid + sweeping caustic ribbon behind glass */}
              <svg
                viewBox="0 0 480 420"
                className="absolute inset-0 h-full w-full opacity-90"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id="prismHeroRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.88" />
                    <stop offset="48%" stopColor="#818cf8" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#f472b6" stopOpacity="0.86" />
                  </linearGradient>
                  <pattern
                    id="prismHeroGrid"
                    width="28"
                    height="28"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 28 0 L 0 0 0 28"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="480" height="420" fill="url(#prismHeroGrid)" />
                <path
                  d="M -30 330 C 90 260, 140 80, 270 110 C 370 135, 390 290, 510 210"
                  fill="none"
                  stroke="url(#prismHeroRibbon)"
                  strokeWidth="52"
                  strokeLinecap="round"
                />
              </svg>
              <span className="prism-animate-caustic absolute top-0 left-0 h-44 w-44 rounded-full bg-cyan-400/50 blur-3xl" />
              <span className="prism-animate-caustic absolute top-1/3 right-0 h-44 w-44 rounded-full bg-fuchsia-500/42 blur-3xl" />
              <span className="absolute bottom-0 left-1/4 h-40 w-48 rounded-full bg-indigo-500/45 blur-3xl" />
            </div>
          ) : null}
          {theme === "acrylic" ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-[var(--prism-radius-xl)] opacity-75"
            >
              <span className="absolute top-4 right-6 h-28 w-28 rounded-xl bg-indigo-400/45" />
              <span className="absolute bottom-6 left-6 h-24 w-40 rounded-xl bg-sky-400/40" />
              <span className="absolute top-1/2 left-1/3 h-20 w-20 rounded-full bg-violet-400/35" />
            </div>
          ) : null}

          <OpticalCard
            tilt
            chromatic={theme === "liquid-glass"}
            elevation="lg"
            className="relative z-10 flex flex-col gap-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="prism-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--prism-accent)]">
                  {locale === "vi" ? stageMeta.eyebrowVi : stageMeta.eyebrowEn}
                </span>
                <h2 className="prism-display mt-0.5 text-xl font-semibold text-[var(--prism-fg)]">
                  {theme} · {mode === "dark" ? (locale === "vi" ? "tối" : "dark") : (locale === "vi" ? "sáng" : "light")}
                </h2>
              </div>
              <Badge variant="glass" dot>
                {locale === "vi" ? stageMeta.metricVi : stageMeta.metricEn}
              </Badge>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 py-1 sm:flex-row sm:justify-around">
              <FloatingCommandOrb
                size="lg"
                state={activeOrbState}
                label={
                  locale === "vi"
                    ? `Trạng thái: ${ORB_LABELS_VI[activeOrbState]}`
                    : `State: ${activeOrbState}`
                }
                sublabel={
                  locale === "vi" ? "Nhấn để đổi trạng thái" : "Click to cycle state"
                }
                onActivate={() => setOrbIdx((i) => (i + 1) % ORB_CYCLE.length)}
              />

              <div className="flex w-full max-w-[210px] flex-col gap-4">
                <LiquidProgressBar
                  value={84}
                  label={locale === "vi" ? stageMeta.barLabelVi : stageMeta.barLabelEn}
                  tone="spectrum"
                />
                <CeramicToggle
                  checked={specularEnabled}
                  onCheckedChange={setSpecularEnabled}
                  label={locale === "vi" ? stageMeta.toggleLabelVi : stageMeta.toggleLabelEn}
                />
              </div>
            </div>

            <div className="flex justify-center pt-1">
              <SpatialDock
                activeId={dockActive}
                onSelect={(id) => {
                  setDockActive(id);
                  if (id === "studios") onNavigate("studios");
                  if (id === "templates") onNavigate("templates");
                  if (id === "components") onNavigate("components");
                  if (id === "blocks") onNavigate("blocks");
                }}
                items={[
                  {
                    id: "optics",
                    label: locale === "vi" ? "Quang học" : "Optics",
                    icon: <ApertureIcon size={18} />,
                  },
                  { id: "components", label: t.nav.components, icon: <GridIcon size={18} /> },
                  { id: "blocks", label: t.nav.blocks, icon: <LayersIcon size={18} /> },
                  { id: "studios", label: t.nav.studios, icon: <SlidersIcon size={18} /> },
                  { id: "templates", label: t.nav.templates, icon: <HomeIcon size={18} /> },
                ]}
              />
            </div>

            {/* Instant 1-Click 5-Material Stage Switcher */}
            <div
              role="group"
              aria-label={locale === "vi" ? "Chuyển nhanh 5 chất liệu" : "Quick switch 5 materials"}
              className="flex flex-wrap items-center justify-center gap-1.5 border-t border-[var(--prism-border)] pt-3.5"
            >
              {PRISM_THEMES.map((mat) => {
                const isSelected = mat.id === theme;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      playSound(mat.id === "ceramic" ? "ceramic" : "glass");
                      setTheme(mat.id);
                    }}
                    className={`prism-btn prism-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-[var(--prism-accent)] text-[var(--prism-accent-fg)]"
                        : "bg-[var(--prism-surface-subtle)] text-[var(--prism-fg-secondary)] hover:text-[var(--prism-fg)]"
                    }`}
                  >
                    <span className="prism-mono text-[11px] opacity-80">{mat.index}</span>
                    <span>{locale === "vi" ? mat.nameVi : mat.name}</span>
                  </button>
                );
              })}
            </div>
          </OpticalCard>
        </div>
      </section>

      {/* 5 Architectural Materials Live Comparison */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="prism-display text-2xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-3xl">
            {t.sections.materialsTitle}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
            {t.sections.materialsSubtitle}
          </p>
        </div>
        <MaterialSwatchLab locale={locale} />
      </section>

      {/* Light Rig & Interactive Refraction Preview */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="prism-display text-2xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-3xl">
            {t.sections.lightRigTitle}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
            {t.sections.lightRigSubtitle}
          </p>
        </div>

        <LightRigControlBar locale={locale} />

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RefractionLens
              title={
                locale === "vi"
                  ? "Thấu kính Khúc xạ Tương tác"
                  : "Interactive Optical Refraction Lens"
              }
              subtitle={
                locale === "vi"
                  ? "Kéo thả thấu kính kính lỏng bằng chuột hoặc phím mũi tên để quan sát lớp khúc xạ & viền cầu vồng."
                  : "Drag the liquid-glass lens with pointer or arrow keys to inspect curved bevel highlights and optical dispersion."
              }
            />
          </div>
          <div className="lg:col-span-5">
            <AmbientWeatherGlass
              location={locale === "vi" ? "Đà Lạt · Cao nguyên" : "Kyoto · Higashiyama"}
              condition={
                locale === "vi" ? "Sương mù Quang học Dịu" : "Clear Optical Mist"
              }
            />
          </div>
        </div>
      </section>

      {/* Architecture Bento Spotlight */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="prism-display text-2xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-3xl">
            {t.sections.architectureTitle}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
            {t.sections.architectureSubtitle}
          </p>
        </div>
        <BentoSpotlightGrid items={bentoItems} />
      </section>
    </div>
  );
}
