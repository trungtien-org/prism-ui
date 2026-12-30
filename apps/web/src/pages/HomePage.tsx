import * as React from "react";
import {
  AdaptiveSurface,
  ArrowRightIcon,
  Badge,
  Button,
  CeramicToggle,
  CopyField,
  DepthSlider,
  Dialog,
  GlassInspector,
  Input,
  LiquidProgressBar,
  MaterialPicker,
  MaterialSwatchLab,
  NumberStepper,
  OpticalSegmentedControl,
  OpticalSparkline,
  SearchIcon,
  SlideToConfirm,
  StatusDot,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TactileDialControl,
  usePrism,
  type PrismLightMode,
  type PrismRefraction,
} from "@trungtien-org/prism-ui";
import registryIndex from "../../public/r/registry.json";
import { SHOWCASE_BLOCK_ITEMS } from "../data/showcase-blocks";
import { SHOWCASE_BASE_ITEMS, SHOWCASE_UI_ITEMS } from "../data/showcase-ui";
import { COPY, type Locale, type PageId } from "../i18n/translations";
import { useRouter } from "../lib/router";
import { OpticalStudioBench } from "../components/OpticalStudioBench";

interface HomePageProps {
  locale: Locale;
  onNavigate: (page: PageId) => void;
}

export function HomePage({ locale, onNavigate }: HomePageProps) {
  const t = COPY[locale];
  const {
    theme,
    setTheme,
    mode,
    setMode,
    lightMode,
    setLightMode,
    lightVector,
    setLightVector,
    refraction,
    setRefraction,
    reducedMotion,
    setReducedMotion,
    reducedTransparency,
    setReducedTransparency,
  } = usePrism();
  const { navigate, hrefFor } = useRouter();

  // Studio bench toolbar state (reticle off by default so sculpture leads)
  const [activeTool, setActiveTool] = React.useState<"light" | "refraction" | "reticle" | "split">("light");
  const [showReticle, setShowReticle] = React.useState(false);
  const [showSplit, setShowSplit] = React.useState(false);
  const [showLens, setShowLens] = React.useState(true);
  const [lightLocked, setLightLocked] = React.useState(false);
  const [studioResetSignal, setStudioResetSignal] = React.useState(0);

  // Real interactive Photo & Surface Grading vignette state
  const [kelvin, setKelvin] = React.useState(5200);
  const [exposure, setExposure] = React.useState(58);
  const [contrast, setContrast] = React.useState(64);
  const [softProof, setSoftProof] = React.useState(true);

  // Core components strip interactive state
  const [savedSnapshots, setSavedSnapshots] = React.useState(0);
  const [glassHighlight, setGlassHighlight] = React.useState(false);
  const [homeDialogOpen, setHomeDialogOpen] = React.useState(false);
  const [homeDialogStatus, setHomeDialogStatus] = React.useState<string>("");
  const [demoSearch, setDemoSearch] = React.useState("");
  const [demoRadius, setDemoRadius] = React.useState(18);
  const [demoSlideConfirmed, setDemoSlideConfirmed] = React.useState(false);

  const handleResetStudio = () => {
    setTheme("liquid-glass");
    setMode("light");
    setLightMode("fixed");
    setLightVector({ x: 26, y: 26, angle: 135, intensity: 0.78 });
    setRefraction("subtle");
    setReducedTransparency(false);
    setReducedMotion(false);
    setActiveTool("light");
    setShowReticle(false);
    setShowLens(true);
    setShowSplit(false);
    setLightLocked(false);
    setStudioResetSignal((n) => n + 1);
  };

  const handleToggleLightLock = () => {
    setLightLocked((prev) => {
      const next = !prev;
      if (next) {
        setLightMode("fixed");
      }
      return next;
    });
  };

  const handleResetDesk = () => {
    setKelvin(5200);
    setExposure(58);
    setContrast(64);
    setSoftProof(true);
  };

  const studioPresets = [
    { id: "studio", label: locale === "vi" ? "Studio 135°" : "Studio 135°", angle: 135, blur: 18 },
    { id: "rim", label: locale === "vi" ? "Viền 45°" : "Rim 45°", angle: 45, blur: 26 },
    { id: "overhead", label: locale === "vi" ? "Đỉnh 180°" : "Overhead 180°", angle: 180, blur: 12 },
  ];
  const filteredPresets = studioPresets.filter((p) =>
    p.label.toLowerCase().includes(demoSearch.trim().toLowerCase()),
  );

  const installCmd =
    "npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json";

  const totalItems = registryIndex.items.length;
  const uiCount = SHOWCASE_UI_ITEMS.length;
  const blockCount = SHOWCASE_BLOCK_ITEMS.length;
  const baseCount = SHOWCASE_BASE_ITEMS.length;

  const kelvinShift = (kelvin - 5000) / 1800; // -1.2 (warm) to +0.8 (cool)
  const plateBg =
    kelvinShift < 0
      ? `linear-gradient(145deg, rgba(217, 119, 6, ${(Math.abs(kelvinShift) * 0.22).toFixed(2)}), transparent 65%), var(--prism-surface-inset)`
      : `linear-gradient(145deg, rgba(14, 116, 144, ${(kelvinShift * 0.22).toFixed(2)}), transparent 65%), var(--prism-surface-inset)`;

  const histogramData = React.useMemo(() => {
    const shift = Math.round((exposure - 50) * 0.25);
    const scale = 0.65 + (contrast / 100) * 0.65;
    const base = [16, 32, 48, 62, 54, 42, 28, 22];
    return base.map((v, i) => ({
      label: `EV ${i - 3}`,
      value: Math.max(6, Math.min(96, Math.round((v + shift) * scale))),
    }));
  }, [exposure, contrast]);

  const setAngleFromSlider = (deg: number) => {
    if (lightLocked) return;
    setLightMode("fixed");
    const rad = ((deg - 90) * Math.PI) / 180;
    const nx = Math.max(10, Math.min(90, 50 - Math.cos(rad) * 34));
    const ny = Math.max(10, Math.min(76, 50 - Math.sin(rad) * 34));
    setLightVector({
      angle: deg,
      x: Number(nx.toFixed(1)),
      y: Number(ny.toFixed(1)),
    });
  };

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* 1. Optical Photo & Lighting Studio — Unmistakable above-the-fold workbench */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-4 pt-4 sm:pt-5">
        {/* Compact Studio Masthead Strip — fits crisply above the fold with zero orphan word */}
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div className="min-w-0 max-w-3xl">
            <h1 className="prism-display text-2xl font-bold leading-[1.2] tracking-tight text-[var(--prism-fg)] sm:text-3xl lg:text-[32px]">
              {t.hero.title}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button variant="primary" size="md" onClick={() => onNavigate("components")}>
              {t.hero.ctaPrimary}
              <ArrowRightIcon size={15} />
            </Button>
            <Button variant="outline" size="md" onClick={() => onNavigate("templates")}>
              {t.hero.ctaSecondary}
            </Button>
          </div>
        </div>

        {/* Studio Bench (8 cols sticky on mobile so adjustments stay visible!) + Docked Minimal Inspector (4 cols) */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:items-stretch">
          <div className="sticky top-14 z-20 flex min-w-0 lg:static lg:z-auto lg:col-span-8">
            <OpticalStudioBench
              locale={locale}
              activeTool={activeTool}
              onToolChange={setActiveTool}
              showReticle={showReticle}
              onToggleReticle={() => setShowReticle((v) => !v)}
              showSplit={showSplit}
              onToggleSplit={() => setShowSplit((v) => !v)}
              showLens={showLens}
              onToggleLens={() => setShowLens((v) => !v)}
              lightLocked={lightLocked}
              onToggleLock={handleToggleLightLock}
              resetSignal={studioResetSignal}
            />
          </div>

          <div className="flex min-w-0 lg:col-span-4">
            <GlassInspector
              title={locale === "vi" ? "Bảng Chỉnh Ánh Sáng" : "Lighting Inspector"}
              subtitle={
                locale === "vi"
                  ? "Kéo điểm sáng trên sân khấu hoặc chỉnh bên dưới"
                  : "Drag the key light on stage or tune below"
              }
              badge={
                <span className="prism-mono rounded border border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-2 py-0.5 text-[11px] font-semibold text-[var(--prism-fg)]">
                  {theme}
                </span>
              }
              className="w-full"
              sections={[
                {
                  id: "material",
                  label: locale === "vi" ? "Vật liệu bề mặt" : "Surface Material",
                  content: <MaterialPicker locale={locale} layout="strip" showModeToggle />,
                },
                {
                  id: "light",
                  label: locale === "vi" ? "Hướng & cường độ sáng" : "Key Light & Intensity",
                  content: (
                    <div className="flex flex-col gap-3.5">
                      <DepthSlider
                        label={locale === "vi" ? "Góc nguồn sáng" : "Light Azimuth"}
                        value={Math.round(lightVector.angle)}
                        defaultValue={135}
                        min={0}
                        max={360}
                        step={5}
                        unit="°"
                        disabled={lightLocked}
                        onValueChange={setAngleFromSlider}
                      />
                      <DepthSlider
                        label={locale === "vi" ? "Cường độ chiếu sáng" : "Light Intensity"}
                        value={Math.round(lightVector.intensity * 100)}
                        defaultValue={78}
                        min={20}
                        max={100}
                        step={2}
                        unit="%"
                        disabled={lightLocked}
                        onValueChange={(pct) => {
                          if (lightLocked) return;
                          setLightVector({ intensity: Number((pct / 100).toFixed(2)) });
                        }}
                      />
                      <OpticalSegmentedControl<PrismLightMode>
                        size="sm"
                        fullWidth
                        value={lightMode}
                        onValueChange={(next) => {
                          if (lightLocked) return;
                          setLightMode(next);
                        }}
                        ariaLabel={locale === "vi" ? "Chế độ nguồn sáng" : "Light rig mode"}
                        options={[
                          { value: "fixed", label: locale === "vi" ? "Kéo tay" : "Manual", disabled: lightLocked },
                          { value: "pointer", label: locale === "vi" ? "Con trỏ" : "Pointer", disabled: lightLocked },
                          { value: "ambient", label: locale === "vi" ? "Quỹ đạo" : "Orbit", disabled: lightLocked },
                        ]}
                      />
                    </div>
                  ),
                },
                {
                  id: "optics",
                  label: locale === "vi" ? "Khúc xạ & Dự phòng nhẹ" : "Optics & Fallbacks",
                  content: (
                    <div className="flex flex-col gap-3">
                      <OpticalSegmentedControl<PrismRefraction>
                        size="sm"
                        fullWidth
                        value={refraction}
                        onValueChange={(next) => setRefraction(next)}
                        ariaLabel={locale === "vi" ? "Mức khúc xạ" : "Refraction level"}
                        options={[
                          { value: "off", label: locale === "vi" ? "Tắt" : "Off" },
                          { value: "subtle", label: locale === "vi" ? "Dịu" : "Subtle" },
                          { value: "vivid", label: locale === "vi" ? "Rõ" : "Vivid" },
                        ]}
                      />
                      <div className="flex flex-col gap-2 pt-0.5">
                        <Switch
                          checked={reducedTransparency}
                          onCheckedChange={setReducedTransparency}
                          label={
                            locale === "vi"
                              ? "Giảm độ trong suốt (nền lì)"
                              : "Reduced transparency"
                          }
                        />
                        <Switch
                          checked={reducedMotion}
                          onCheckedChange={setReducedMotion}
                          label={
                            locale === "vi"
                              ? "Giảm chuyển động"
                              : "Reduced motion"
                          }
                        />
                      </div>
                    </div>
                  ),
                },
              ]}
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2 prism-mono text-[11px] tabular-nums">
                  <span>
                    {mode === "dark" ? "DARK" : "LIGHT"} · {Math.round(lightVector.angle)}° ·{" "}
                    {Math.round(lightVector.intensity * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleResetStudio}
                    className="prism-focus-ring cursor-pointer rounded border border-[var(--prism-border)] bg-[var(--prism-surface-solid)] px-2 py-0.5 text-[11px] font-semibold text-[var(--prism-fg)] hover:border-[var(--prism-accent)] hover:text-[var(--prism-accent)]"
                  >
                    {locale === "vi" ? "Đặt lại" : "Reset"}
                  </button>
                </div>
              }
            />
          </div>
        </div>
      </section>

      {/* 2. Real Interactive Workflow: Photo & Surface Grading Desk built purely with Prism components */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="prism-display text-xl font-bold leading-[1.24] text-[var(--prism-fg)] sm:text-2xl">
              {locale === "vi"
                ? "Bàn cân chỉnh ảnh thực tế — ghép từ chính thành phần Prism"
                : "Real photo & surface calibration desk — built with Prism primitives"}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[var(--prism-fg-secondary)]">
              {locale === "vi"
                ? "Xoay nhiệt độ màu, kéo phơi sáng hoặc tương phản để thấy biểu đồ quang phổ và khung ảnh đổi ngay lập tức."
                : "Turn the color temperature dial or adjust exposure and contrast to see the optical plate and live histogram react immediately."}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onNavigate("studios")}>
            {locale === "vi" ? "Mở Phòng Lab đầy đủ" : "Open full Optical Labs"}
            <ArrowRightIcon size={14} />
          </Button>
        </div>

        <AdaptiveSurface surfaceRole="reading" padding="lg" className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Graded Photographic Optical Plate */}
          <div
            style={{ background: plateBg }}
            className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[var(--prism-radius-md)] border border-[var(--prism-border)] p-5 lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="prism-mono text-xs font-semibold text-[var(--prism-fg)]">
                PLATE_04.DNG · {kelvin}K
              </span>
              <StatusDot
                status={softProof ? "online" : "away"}
                label={
                  softProof
                    ? locale === "vi"
                      ? "Soft-proof bật"
                      : "Soft-proof on"
                    : locale === "vi"
                      ? "Nguyên bản"
                      : "Bypass"
                }
              />
            </div>

            {/* Minimal architectural still-life plate reacting to Exposure, Contrast & Kelvin */}
            <div
              className="my-4 flex items-center justify-center"
              style={{
                filter: softProof
                  ? `brightness(${(0.7 + exposure / 140).toFixed(2)}) contrast(${(0.75 + contrast / 130).toFixed(2)})`
                  : undefined,
              }}
            >
              <svg viewBox="0 0 420 180" className="h-auto w-full max-w-[380px]">
                <rect
                  x="10"
                  y="14"
                  width="400"
                  height="152"
                  rx="10"
                  fill={mode === "dark" ? "#10141c" : "#f8fafc"}
                  stroke="var(--prism-border-strong)"
                  strokeWidth="1"
                />
                {/* Architectural archway & glass cylinder shadow study */}
                <path
                  d="M 70 150 L 70 68 A 54 54 0 0 1 178 68 L 178 150 Z"
                  fill={kelvin < 4500 ? "rgba(180,83,9,0.18)" : "rgba(15,76,129,0.14)"}
                  stroke="var(--prism-border-strong)"
                  strokeWidth="1"
                />
                <circle
                  cx="264"
                  cy="94"
                  r="42"
                  fill={mode === "dark" ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.85)"}
                  stroke="var(--prism-accent)"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="286"
                  cy="144"
                  rx="48"
                  ry="8"
                  fill={mode === "dark" ? "rgba(0,0,0,0.55)" : "rgba(15,23,42,0.14)"}
                />
                <rect
                  x="196"
                  y="52"
                  width="36"
                  height="98"
                  rx="4"
                  fill={mode === "dark" ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)"}
                  stroke="var(--prism-border)"
                />
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <OpticalSparkline
                  data={histogramData}
                  width={260}
                  height={38}
                  valueFormatter={(v) => `${v}%`}
                />
              </div>
              <div className="w-40">
                <LiquidProgressBar
                  value={Math.min(100, Math.round((exposure + contrast) / 2))}
                  label={locale === "vi" ? "Dải sáng" : "Dynamic Range"}
                  tone="accent"
                />
              </div>
            </div>
          </div>

          {/* Live Grading Controls */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <TactileDialControl
              label={locale === "vi" ? "Nhiệt độ màu (White Balance)" : "Color Temperature"}
              value={kelvin}
              min={2700}
              max={6800}
              step={100}
              unit="K"
              onChange={setKelvin}
            />

            <div className="flex flex-col gap-3.5">
              <DepthSlider
                label={locale === "vi" ? "Phơi sáng (Exposure)" : "Exposure"}
                value={exposure}
                defaultValue={58}
                min={10}
                max={100}
                unit="%"
                onValueChange={setExposure}
              />
              <DepthSlider
                label={locale === "vi" ? "Độ tương phản vi mô" : "Micro-Contrast"}
                value={contrast}
                defaultValue={64}
                min={10}
                max={100}
                unit="%"
                onValueChange={setContrast}
              />
              <div className="flex items-center justify-between gap-2">
                <CeramicToggle
                  checked={softProof}
                  onCheckedChange={setSoftProof}
                  label={locale === "vi" ? "Xem trước cân màu (Demo)" : "Live optical soft-proof (Demo)"}
                />
                <Button size="xs" variant="outline" onClick={handleResetDesk}>
                  {locale === "vi" ? "Đặt lại" : "Reset"}
                </Button>
              </div>
            </div>
          </div>
        </AdaptiveSurface>
      </section>

      {/* 3. Five Physical Materials Side-by-Side */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h2 className="prism-display text-xl font-bold leading-[1.24] text-[var(--prism-fg)] sm:text-2xl">
            {t.sections.materialsTitle}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
            {t.sections.materialsSubtitle}
          </p>
        </div>
        <MaterialSwatchLab locale={locale} />
      </section>

      {/* 4. Popular Components Live Specimen Grid (Calm matte reading borders, real working controls) */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="prism-display text-xl font-bold leading-[1.24] text-[var(--prism-fg)] sm:text-2xl">
              {locale === "vi"
                ? "Thành phần dùng hằng ngày — tương tác trực tiếp"
                : "Everyday primitives — ready to test"}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[var(--prism-fg-secondary)]">
              {locale === "vi"
                ? "Mọi điều khiển đều dùng chung một API và tự đổi chất liệu khi bạn chọn vật liệu khác."
                : "One accessible React 19 API across buttons, forms, overlays, tabs, and tactile controls."}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => onNavigate("components")}>
            {locale === "vi" ? `Xem toàn bộ ${totalItems} mục` : `Browse all ${totalItems} items`}
            <ArrowRightIcon size={14} />
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Specimen 1: Buttons & Dialog */}
          <AdaptiveSurface
            surfaceRole={glassHighlight ? "optical" : "reading"}
            specular={glassHighlight}
            padding="md"
            className="flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <a
                href={hrefFor("/docs/button")}
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/docs/button");
                }}
                className="prism-focus-ring text-sm font-semibold text-[var(--prism-fg)] hover:text-[var(--prism-accent)]"
              >
                Button & Dialog
              </a>
              <span className="prism-mono text-xs text-[var(--prism-muted)]">
                {savedSnapshots > 0
                  ? locale === "vi"
                    ? `Đã lưu #${savedSnapshots}`
                    : `Saved #${savedSnapshots}`
                  : "actions"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setSavedSnapshots((n) => n + 1)}
              >
                {locale === "vi" ? "Lưu mẫu" : "Save"}
              </Button>
              <Button
                variant={glassHighlight ? "soft" : "glass"}
                size="sm"
                aria-pressed={glassHighlight}
                onClick={() => setGlassHighlight((v) => !v)}
              >
                {glassHighlight
                  ? locale === "vi"
                    ? "Đang bật kính"
                    : "Glass On"
                  : locale === "vi"
                    ? "Thử lớp kính"
                    : "Glass"}
              </Button>
              <Dialog
                open={homeDialogOpen}
                onOpenChange={setHomeDialogOpen}
                title={locale === "vi" ? "Xác nhận cấu hình (Demo)" : "Confirm Preset (Demo)"}
                description={
                  locale === "vi"
                    ? "Đóng bằng Escape hoặc nút bên dưới; focus tự trả về nút mở."
                    : "Closes cleanly with Escape or actions below and returns focus."
                }
                trigger={
                  <Button variant="outline" size="sm">
                    {locale === "vi" ? "Mở hộp thoại" : "Open Dialog"}
                  </Button>
                }
                footer={
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setHomeDialogStatus(locale === "vi" ? "Đã hủy" : "Cancelled");
                        setHomeDialogOpen(false);
                      }}
                    >
                      {locale === "vi" ? "Hủy" : "Cancel"}
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setSavedSnapshots((n) => n + 1);
                        setHomeDialogStatus(locale === "vi" ? "Đã xác nhận (cục bộ)" : "Confirmed (local)");
                        setHomeDialogOpen(false);
                      }}
                    >
                      {locale === "vi" ? "Xác nhận" : "Confirm"}
                    </Button>
                  </>
                }
              >
                <p className="text-sm text-[var(--prism-fg-secondary)]">
                  {locale === "vi"
                    ? `Chất liệu hiện tại: ${theme} (${mode}). Không gửi dữ liệu ra ngoài.`
                    : `Active material: ${theme} (${mode}). Local demo state only.`}
                </p>
              </Dialog>
            </div>
            {homeDialogStatus || savedSnapshots > 0 ? (
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--prism-muted)]">
                <span>{homeDialogStatus || (locale === "vi" ? "Trạng thái cục bộ đã cập nhật" : "Local state updated")}</span>
                <button
                  type="button"
                  onClick={() => {
                    setSavedSnapshots(0);
                    setGlassHighlight(false);
                    setHomeDialogStatus("");
                  }}
                  className="prism-focus-ring cursor-pointer underline hover:text-[var(--prism-fg)]"
                >
                  {locale === "vi" ? "Đặt lại" : "Reset"}
                </button>
              </div>
            ) : null}
          </AdaptiveSurface>

          {/* Specimen 2: Inputs & Stepper */}
          <AdaptiveSurface surfaceRole="reading" padding="md" className="flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <a
                href={hrefFor("/docs/input")}
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/docs/input");
                }}
                className="prism-focus-ring text-sm font-semibold text-[var(--prism-fg)] hover:text-[var(--prism-accent)]"
              >
                Input & NumberStepper
              </a>
              <span className="prism-mono text-xs text-[var(--prism-muted)]">forms</span>
            </div>
            <div className="flex flex-col gap-3">
              <Input
                value={demoSearch}
                onChange={(e) => setDemoSearch(e.target.value)}
                placeholder={locale === "vi" ? "Lọc góc sáng (vd: Rim, 135)…" : "Filter presets (e.g. Rim, 135)…"}
                leadingIcon={<SearchIcon size={14} />}
              />
              <div className="flex flex-wrap items-center gap-1.5">
                {filteredPresets.length > 0 ? (
                  filteredPresets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      disabled={lightLocked}
                      title={
                        lightLocked
                          ? locale === "vi"
                            ? "Mở khóa sáng để áp dụng preset góc sáng"
                            : "Unlock light to apply angle preset"
                          : undefined
                      }
                      onClick={() => {
                        if (lightLocked) return;
                        setAngleFromSlider(preset.angle);
                        setDemoRadius(preset.blur);
                      }}
                      className="prism-focus-ring cursor-pointer rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-inset)] px-2.5 py-1 text-xs font-medium text-[var(--prism-fg)] hover:border-[var(--prism-accent)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {preset.label}
                    </button>
                  ))
                ) : (
                  <div className="flex items-center gap-2 text-xs text-[var(--prism-muted)]">
                    <span>{locale === "vi" ? "Không khớp mẫu nào." : "No preset matched."}</span>
                    <button
                      type="button"
                      onClick={() => setDemoSearch("")}
                      className="prism-focus-ring cursor-pointer text-[var(--prism-accent)] underline"
                    >
                      {locale === "vi" ? "Xóa lọc" : "Clear"}
                    </button>
                  </div>
                )}
              </div>
              <NumberStepper
                value={demoRadius}
                onValueChange={setDemoRadius}
                min={0}
                max={32}
                step={2}
                unit="px"
                label={locale === "vi" ? "Bán kính mờ" : "Blur Radius"}
              />
            </div>
          </AdaptiveSurface>

          {/* Specimen 3: Tabs & SlideToConfirm */}
          <AdaptiveSurface surfaceRole="reading" padding="md" className="flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <a
                href={hrefFor("/docs/tabs")}
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/docs/tabs");
                }}
                className="prism-focus-ring text-sm font-semibold text-[var(--prism-fg)] hover:text-[var(--prism-accent)]"
              >
                Tabs & SlideToConfirm
              </a>
              <span className="prism-mono text-xs text-[var(--prism-muted)]">controls</span>
            </div>
            <Tabs defaultValue="optics">
              <TabsList>
                <TabsTrigger value="optics">
                  {locale === "vi" ? "Quang học" : "Optics"}
                </TabsTrigger>
                <TabsTrigger value="confirm">
                  {locale === "vi" ? "Xác nhận" : "Confirm"}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="optics" className="pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{theme}</Badge>
                  <Badge variant="glass">{mode}</Badge>
                  <Badge variant="glass">{refraction}</Badge>
                </div>
              </TabsContent>
              <TabsContent value="confirm" className="pt-2">
                <SlideToConfirm
                  label={locale === "vi" ? "Trượt để áp dụng" : "Slide to apply"}
                  confirmedLabel={locale === "vi" ? "Đã áp dụng" : "Applied"}
                  confirmed={demoSlideConfirmed}
                  onConfirm={() => setDemoSlideConfirmed(true)}
                  onReset={() => setDemoSlideConfirmed(false)}
                />
              </TabsContent>
            </Tabs>
          </AdaptiveSurface>
        </div>
      </section>

      {/* 5. Developer & Distribution Area (commands, transparent counts, CLI/MCP cleanly below) */}
      <section className="mx-auto w-full max-w-7xl">
        <AdaptiveSurface surfaceRole="reading" padding="lg" className="grid gap-6 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
            <span className="prism-mono text-xs font-semibold uppercase tracking-wider text-[var(--prism-accent)]">
              {locale === "vi" ? "DÀNH CHO LẬP TRÌNH VIÊN" : "FOR DEVELOPERS"}
            </span>
            <h2 className="prism-display text-xl font-bold leading-[1.24] text-[var(--prism-fg)]">
              {locale === "vi"
                ? "Cài từng mục qua shadcn Registry hoặc chạy CLI & MCP cục bộ"
                : "Install any item via shadcn Registry, CLI, or stdio MCP"}
            </h2>
            <CopyField
              value={installCmd}
              label={t.hero.installHint}
              copyLabel={t.hero.copy}
              copiedLabel={t.hero.copied}
            />
            <p className="text-xs leading-relaxed text-[var(--prism-muted)]">
              {t.hero.installNote}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button variant="outline" size="sm" onClick={() => onNavigate("skills")}>
                {locale === "vi" ? "Tài liệu CLI, MCP & 10 Skills" : "CLI, MCP & 10 AI Skills"}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("icons")}>
                {locale === "vi" ? "76 Biểu tượng SVG" : "76 Geometric Icons"}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("releases")}>
                {t.nav.releases}
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[var(--prism-border)] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <span className="prism-mono text-xs font-semibold uppercase tracking-wider text-[var(--prism-muted)]">
              {locale === "vi"
                ? `CẤU TRÚC THỰC TẾ (${totalItems} MỤC REGISTRY)`
                : `REAL REGISTRY BREAKDOWN (${totalItems} ITEMS)`}
            </span>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="prism-well rounded-[var(--prism-radius-sm)] p-3">
                <dt className="text-xs text-[var(--prism-muted)]">
                  {locale === "vi" ? "Thành phần UI" : "Base UI primitives"}
                </dt>
                <dd className="prism-mono mt-0.5 text-lg font-bold tabular-nums text-[var(--prism-fg)]">
                  {uiCount}
                </dd>
              </div>
              <div className="prism-well rounded-[var(--prism-radius-sm)] p-3">
                <dt className="text-xs text-[var(--prism-muted)]">
                  {locale === "vi" ? "Khối giao diện" : "Optical & app blocks"}
                </dt>
                <dd className="prism-mono mt-0.5 text-lg font-bold tabular-nums text-[var(--prism-fg)]">
                  {blockCount}
                </dd>
              </div>
              <div className="prism-well rounded-[var(--prism-radius-sm)] p-3">
                <dt className="text-xs text-[var(--prism-muted)]">
                  {locale === "vi" ? "Gói nền tảng" : "Foundation kits"}
                </dt>
                <dd className="prism-mono mt-0.5 text-lg font-bold tabular-nums text-[var(--prism-fg)]">
                  {baseCount}
                </dd>
              </div>
              <div className="prism-well rounded-[var(--prism-radius-sm)] p-3">
                <dt className="text-xs text-[var(--prism-muted)]">
                  {locale === "vi" ? "Biểu tượng & Mẫu" : "Icons & Templates"}
                </dt>
                <dd className="prism-mono mt-0.5 text-lg font-bold tabular-nums text-[var(--prism-fg)]">
                  76 · 3
                </dd>
              </div>
            </dl>
            <p className="text-xs leading-relaxed text-[var(--prism-muted)]">
              {locale === "vi"
                ? `Tổng ${totalItems} mục trong registry.json gồm ${baseCount} gói nền tảng (styles, provider, bộ 76 icon), ${uiCount} thành phần UI và ${blockCount} khối ứng dụng — không gộp chung thành "component".`
                : `Total ${totalItems} entries in registry.json = ${baseCount} foundation kits (styles, provider, 76-icon pack) + ${uiCount} UI primitives + ${blockCount} blocks.`}
            </p>
          </div>
        </AdaptiveSurface>
      </section>
    </div>
  );
}
