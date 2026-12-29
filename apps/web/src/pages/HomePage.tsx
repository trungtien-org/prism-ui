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
  RefractionLens,
  ShieldIcon,
  SlidersIcon,
  SpatialDock,
  TerminalIcon,
  usePrism,
  type OrbState,
} from "prism-ui";
import { COPY, type Locale, type PageId } from "../i18n/translations";

interface HomePageProps {
  locale: Locale;
  onNavigate: (page: PageId) => void;
}

const ORB_CYCLE: readonly OrbState[] = ["idle", "listening", "thinking", "speaking"];

export function HomePage({ locale, onNavigate }: HomePageProps) {
  const t = COPY[locale];
  const { theme, mode, lightVector } = usePrism();
  const [copied, setCopied] = React.useState(false);
  const [orbIdx, setOrbIdx] = React.useState(0);
  const [dockActive, setDockActive] = React.useState("optics");
  const [specularEnabled, setSpecularEnabled] = React.useState(true);

  const installCmd = "npm install prism-ui";

  const handleCopy = () => {
    void navigator.clipboard?.writeText(installCmd);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const bentoItems = React.useMemo(
    () => [
      {
        id: "b1",
        eyebrow: "OPTICAL PHYSICS",
        title:
          locale === "vi"
            ? "Nguồn sáng rAF 60fps & Viền Specular 1px"
            : "60fps rAF Light Rig & Chamfered 1px Specular Rims",
        description:
          locale === "vi"
            ? "Một vòng lặp requestAnimationFrame duy nhất phân phối --prism-light-x/y/angle xuống toàn bộ bề mặt và tự dừng khi tab ẩn."
            : "A single requestAnimationFrame listener updates --prism-light-x/y/angle across every surface and automatically pauses when the browser tab is hidden.",
        metric: `ANGLE ${Math.round(lightVector.angle)}°`,
        span: "2" as const,
        icon: <CompassIcon size={18} />,
      },
      {
        id: "b2",
        eyebrow: "WCAG 2.2 AA",
        title:
          locale === "vi"
            ? "Sàn tương phản trên kính trong suốt"
            : "Calibrated Contrast Floor on Glass",
        description:
          locale === "vi"
            ? "Mọi chất liệu đều cân chỉnh độ đục nền và hỗ trợ tự động prefers-reduced-transparency."
            : "Every translucent material enforces >= 4.5:1 text legibility plus automatic prefers-reduced-transparency opaque fallbacks.",
        metric: "≥ 4.5:1 AA",
        span: "1" as const,
        icon: <ShieldIcon size={18} />,
      },
      {
        id: "b3",
        eyebrow: "DUAL DISTRIBUTION",
        title:
          locale === "vi"
            ? "Gói npm Độc lập + shadcn Registry JSON"
            : "Standalone npm + shadcn Registry JSON",
        description:
          locale === "vi"
            ? "Cài gói prism-ui ngay lập tức hoặc chép từng component qua @prism-ui/cli và /r/*.json kèm llms.txt."
            : "Import directly from prism-ui or vendor clean source files via @prism-ui/cli, /r/*.json, and llms.txt.",
        metric: "101 ITEMS",
        span: "1" as const,
        icon: <LayersIcon size={18} />,
      },
      {
        id: "b4",
        eyebrow: "AI-NATIVE ECOSYSTEM",
        title:
          locale === "vi"
            ? "Stdio MCP Server & 10 Kỹ năng Mô-đun"
            : "Zero-Dependency Stdio MCP Server & 10 Modular Skills",
        description:
          locale === "vi"
            ? "Tích hợp sẵn 8 công cụ MCP, 3 tài nguyên ngữ cảnh và bộ 10 skill prism-* cho Claude Code, Cursor, Antigravity và Codex."
            : "Built-in 8 MCP tools, 3 context resources, and 10 installable prism-* skills for Claude Code, Cursor, Antigravity, and Codex.",
        metric: "8 TOOLS · 10 SKILLS",
        span: "2" as const,
        icon: <CpuIcon size={18} />,
      },
    ],
    [locale, lightVector.angle],
  );

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 pt-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div>
            <Badge variant="accent" dot>
              {t.hero.badge}
            </Badge>
          </div>

          <h1 className="prism-display text-4xl font-bold tracking-tight text-[var(--prism-fg)] sm:text-5xl lg:text-[56px]">
            {t.hero.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--prism-fg-secondary)] sm:text-lg">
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

          {/* Copyable dual-install pill */}
          <div className="flex flex-col gap-2 pt-2">
            <span className="text-xs font-medium text-[var(--prism-muted)]">
              {t.hero.installHint}
            </span>
            <div className="prism-surface flex w-full max-w-md items-center justify-between gap-3 rounded-[var(--prism-radius-md)] px-4 py-2.5">
              <div className="flex items-center gap-2.5 overflow-x-auto">
                <TerminalIcon size={15} className="shrink-0 text-[var(--prism-accent)]" />
                <code className="prism-mono text-xs font-medium text-[var(--prism-fg)]">
                  {installCmd}
                </code>
              </div>
              <Button variant="soft" size="xs" onClick={handleCopy}>
                {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                <span>{copied ? t.hero.copied : t.hero.copy}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Interactive Optical Hero Stage */}
        <div className="relative flex flex-col gap-4 lg:col-span-5">
          {/* Material-specific stage atmosphere behind the Hero card */}
          {theme === "liquid-glass" ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-0 overflow-visible"
            >
              <span className="prism-animate-caustic absolute -top-6 -left-6 h-48 w-48 rounded-full bg-cyan-400/55 blur-3xl" />
              <span className="prism-animate-caustic absolute top-1/3 -right-6 h-52 w-52 rounded-full bg-fuchsia-500/45 blur-3xl" />
              <span className="absolute -bottom-6 left-1/4 h-44 w-56 rounded-full bg-indigo-500/50 blur-3xl" />
            </div>
          ) : null}
          {theme === "acrylic" ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-0 overflow-hidden rounded-[var(--prism-radius-xl)] opacity-60"
            >
              <span className="absolute top-6 right-8 h-24 w-24 rounded-lg bg-indigo-400/40" />
              <span className="absolute bottom-8 left-8 h-20 w-36 rounded-lg bg-sky-400/35" />
            </div>
          ) : null}
          <OpticalCard
            tilt
            chromatic={theme === "liquid-glass"}
            elevation="lg"
            className="relative z-10 flex flex-col gap-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="prism-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--prism-accent)]">
                  LIVE OPTICAL STAGE
                </span>
                <h2 className="prism-display mt-0.5 text-xl font-semibold text-[var(--prism-fg)]">
                  {theme} · {mode}
                </h2>
              </div>
              <Badge variant="glass" dot>
                60 FPS
              </Badge>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 py-2 sm:flex-row sm:justify-around">
              <FloatingCommandOrb
                size="lg"
                state={ORB_CYCLE[orbIdx]}
                label={
                  locale === "vi"
                    ? `Trạng thái: ${ORB_CYCLE[orbIdx]}`
                    : `State: ${ORB_CYCLE[orbIdx]}`
                }
                sublabel={
                  locale === "vi" ? "Nhấn để đổi trạng thái" : "Click to cycle state"
                }
                onActivate={() => setOrbIdx((i) => (i + 1) % ORB_CYCLE.length)}
              />

              <div className="flex w-full max-w-[210px] flex-col gap-4">
                <LiquidProgressBar
                  value={84}
                  label={locale === "vi" ? "Độ khúc xạ" : "Refraction Clarity"}
                  tone="spectrum"
                />
                <CeramicToggle
                  checked={specularEnabled}
                  onCheckedChange={setSpecularEnabled}
                  label={locale === "vi" ? "Viền Specular" : "Specular Rim"}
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
                  { id: "optics", label: "Optics", icon: <ApertureIcon size={18} /> },
                  { id: "components", label: t.nav.components, icon: <GridIcon size={18} /> },
                  { id: "blocks", label: t.nav.blocks, icon: <LayersIcon size={18} /> },
                  { id: "studios", label: t.nav.studios, icon: <SlidersIcon size={18} /> },
                  { id: "templates", label: t.nav.templates, icon: <HomeIcon size={18} /> },
                ]}
              />
            </div>
          </OpticalCard>
        </div>
      </section>

      {/* 5 Architectural Materials Live Comparison */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="prism-display text-2xl font-bold text-[var(--prism-fg)] sm:text-3xl">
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
          <h2 className="prism-display text-2xl font-bold text-[var(--prism-fg)] sm:text-3xl">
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
          <h2 className="prism-display text-2xl font-bold text-[var(--prism-fg)] sm:text-3xl">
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
