import * as React from "react";
import {
  AdaptiveSurface,
  ApertureIcon,
  Button,
  CeramicToggle,
  CompassIcon,
  GridIcon,
  LayersIcon,
  OpticalSegmentedControl,
  SpatialToolbar,
  usePrism,
  type PrismTheme,
} from "@trungtien-org/prism-ui";
import type { Locale } from "../i18n/translations";

interface OpticalStudioBenchProps {
  locale: Locale;
  activeTool: "light" | "refraction" | "reticle" | "split";
  onToolChange: (tool: "light" | "refraction" | "reticle" | "split") => void;
  showReticle: boolean;
  onToggleReticle: () => void;
  showSplit: boolean;
  onToggleSplit: () => void;
  showLens: boolean;
  onToggleLens: () => void;
  resetSignal?: number;
}

const MATERIAL_OPTICS_SPEC: Record<
  PrismTheme,
  {
    code: string;
    nameEn: string;
    nameVi: string;
    iorLabel: string;
    backdropLight: string;
    backdropDark: string;
    facetLightFill: string;
    facetDarkFill: string;
    facetSideLight: string;
    facetSideDark: string;
    strokeLight: string;
    strokeDark: string;
    dispersionOpacity: number;
    blurLabel: string;
  }
> = {
  "liquid-glass": {
    code: "LG-28",
    nameEn: "Liquid Glass",
    nameVi: "Kính Lỏng",
    iorLabel: "IOR 1.52 · 28px blur",
    backdropLight: "linear-gradient(180deg, #f6f8fb 0%, #e7ecf2 100%)",
    backdropDark: "linear-gradient(180deg, #131720 0%, #090b10 100%)",
    facetLightFill: "rgba(255, 255, 255, 0.56)",
    facetDarkFill: "rgba(186, 214, 245, 0.14)",
    facetSideLight: "rgba(206, 224, 242, 0.48)",
    facetSideDark: "rgba(116, 152, 198, 0.18)",
    strokeLight: "rgba(15, 76, 129, 0.34)",
    strokeDark: "rgba(186, 230, 253, 0.46)",
    dispersionOpacity: 0.72,
    blurLabel: "28px",
  },
  acrylic: {
    code: "AC-18",
    nameEn: "Frosted Acrylic",
    nameVi: "Mica Mờ PMMA",
    iorLabel: "PMMA 1.49 · 18px frost",
    backdropLight: "linear-gradient(180deg, #f2f5f9 0%, #dfe6f0 100%)",
    backdropDark: "linear-gradient(180deg, #1f2735 0%, #131822 100%)",
    facetLightFill: "rgba(248, 250, 253, 0.84)",
    facetDarkFill: "rgba(148, 163, 184, 0.28)",
    facetSideLight: "rgba(218, 226, 238, 0.82)",
    facetSideDark: "rgba(100, 116, 139, 0.34)",
    strokeLight: "rgba(71, 85, 105, 0.36)",
    strokeDark: "rgba(226, 232, 240, 0.42)",
    dispersionOpacity: 0.12,
    blurLabel: "18px",
  },
  ceramic: {
    code: "CR-00",
    nameEn: "Japanese Ceramic",
    nameVi: "Gốm Men Lì",
    iorLabel: "Opaque Clay · 0px blur",
    backdropLight: "linear-gradient(180deg, #f4eee4 0%, #e4dac9 100%)",
    backdropDark: "linear-gradient(180deg, #2b2520 0%, #1d1814 100%)",
    facetLightFill: "#faf5ec",
    facetDarkFill: "#40372f",
    facetSideLight: "#e7dccb",
    facetSideDark: "#2d2620",
    strokeLight: "rgba(162, 63, 29, 0.35)",
    strokeDark: "rgba(238, 137, 98, 0.42)",
    dispersionOpacity: 0,
    blurLabel: "0px",
  },
  anodized: {
    code: "AN-CNC",
    nameEn: "CNC Anodized",
    nameVi: "Nhôm Phay CNC",
    iorLabel: "Brushed Al · 0px blur",
    backdropLight: "linear-gradient(180deg, #e1e6ee 0%, #cbd3df 100%)",
    backdropDark: "linear-gradient(180deg, #222731 0%, #14181f 100%)",
    facetLightFill: "#dce2eb",
    facetDarkFill: "#373f4d",
    facetSideLight: "#bac4d2",
    facetSideDark: "#232934",
    strokeLight: "rgba(12, 94, 115, 0.45)",
    strokeDark: "rgba(34, 211, 238, 0.46)",
    dispersionOpacity: 0,
    blurLabel: "0px",
  },
  obsidian: {
    code: "OB-01",
    nameEn: "Obsidian Monolith",
    nameVi: "Đá Đen Piano",
    iorLabel: "1px Hairline · 10px smoke",
    backdropLight: "linear-gradient(180deg, #f7f7f9 0%, #ebebef 100%)",
    backdropDark: "linear-gradient(180deg, #0c0c10 0%, #050507 100%)",
    facetLightFill: "#ffffff",
    facetDarkFill: "#14141b",
    facetSideLight: "#e7e7ee",
    facetSideDark: "#0b0b10",
    strokeLight: "rgba(9, 9, 14, 0.42)",
    strokeDark: "rgba(255, 255, 255, 0.48)",
    dispersionOpacity: 0,
    blurLabel: "10px",
  },
};

function computeShadow(x: number, y: number, intensity: number) {
  const dx = (50 - x) * 0.9;
  const dy = Math.max(8, (58 - y) * 0.42 + 18);
  const spread = 14 + (1 - intensity) * 18;
  return { dx, dy, spread };
}

export function OpticalStudioBench({
  locale,
  activeTool,
  onToolChange,
  showReticle,
  onToggleReticle,
  showSplit,
  onToggleSplit,
  showLens,
  onToggleLens,
  resetSignal = 0,
}: OpticalStudioBenchProps) {
  const {
    theme,
    mode,
    lightVector,
    setLightMode,
    setLightVector,
    refraction,
    reducedMotion,
    reducedTransparency,
    playSound,
  } = usePrism();

  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [exposureMode, setExposureMode] = React.useState<"auto" | "studio" | "raw">("studio");
  const [causticRim, setCausticRim] = React.useState(true);
  const [calibrated, setCalibrated] = React.useState(false);

  React.useEffect(() => {
    if (resetSignal === 0) return;
    setExposureMode("studio");
    setCausticRim(true);
    setCalibrated(false);
  }, [resetSignal]);

  const spec = MATERIAL_OPTICS_SPEC[theme];
  const isDark = mode === "dark";

  const lightX = Math.max(12, Math.min(88, lightVector.x));
  const lightY = Math.max(12, Math.min(72, lightVector.y));
  const intensity = lightVector.intensity;
  const shadow = computeShadow(lightX, lightY, intensity);

  const updateLightFromClient = React.useCallback(
    (clientX: number, clientY: number) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = Math.max(10, Math.min(90, ((clientX - rect.left) / Math.max(1, rect.width)) * 100));
      const ny = Math.max(10, Math.min(76, ((clientY - rect.top) / Math.max(1, rect.height)) * 100));
      const angle = (Math.atan2(ny - 50, nx - 50) * (180 / Math.PI) + 450) % 360;
      setLightMode("fixed");
      setLightVector({
        x: Number(nx.toFixed(1)),
        y: Number(ny.toFixed(1)),
        angle: Number(angle.toFixed(0)),
      });
    },
    [setLightMode, setLightVector],
  );

  const handleNudgeLight = (dx: number, dy: number) => {
    const nx = Math.max(10, Math.min(90, lightX + dx));
    const ny = Math.max(10, Math.min(76, lightY + dy));
    const angle = (Math.atan2(ny - 50, nx - 50) * (180 / Math.PI) + 450) % 360;
    setLightMode("fixed");
    setLightVector({
      x: Number(nx.toFixed(1)),
      y: Number(ny.toFixed(1)),
      angle: Number(angle.toFixed(0)),
    });
  };

  // Map percentage coordinates into SVG 800x460 viewport
  const svgLx = (lightX / 100) * 800;
  const svgLy = (lightY / 100) * 440;
  const exposureGain = exposureMode === "raw" ? 0.86 : exposureMode === "auto" ? 1.0 : 1.08;
  const beamStrength = Math.min(1, intensity * exposureGain);
  const dispersionStrength =
    causticRim && refraction !== "off" && !reducedTransparency
      ? spec.dispersionOpacity * (refraction === "vivid" ? 1 : 0.65) * beamStrength
      : 0;

  return (
    <div
      ref={stageRef}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button, input, [role='toolbar'], [data-specimen-bar='true']")) {
          return;
        }
        setDragging(true);
        updateLightFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        updateLightFromClient(e.clientX, e.clientY);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button, input, [role='toolbar'], [data-specimen-bar='true']")) {
          return;
        }
        updateLightFromClient(e.clientX, e.clientY);
      }}
      style={{
        background: isDark ? spec.backdropDark : spec.backdropLight,
      }}
      className="relative flex min-h-[360px] w-full min-w-0 select-none flex-col justify-between overflow-hidden rounded-[var(--prism-radius-lg)] border border-[var(--prism-border)] sm:min-h-[460px] lg:min-h-[500px]"
    >
      {/* Subtle overhead studio cyclorama softbox falloff driven by live light position */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? `radial-gradient(520px circle at ${lightX}% ${lightY}%, rgba(255,255,255,${(0.11 * beamStrength).toFixed(3)}), transparent 62%)`
            : `radial-gradient(520px circle at ${lightX}% ${lightY}%, rgba(255,255,255,${(0.82 * beamStrength).toFixed(3)}), transparent 62%)`,
        }}
      />

      {/* Precision calibration grid reticle (toggleable via SpatialToolbar) */}
      {showReticle ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--prism-border) 1px, transparent 1px), linear-gradient(180deg, var(--prism-border) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      ) : null}

      {/* Optional Split Matte vs Optical Reference Plane */}
      {showSplit ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 border-l border-dashed border-[var(--prism-accent)] bg-[var(--prism-surface-solid)]/80"
        >
          <span className="prism-mono absolute top-14 right-3 rounded bg-[var(--prism-surface-solid)] px-2 py-0.5 text-[11px] font-medium text-[var(--prism-muted)] border border-[var(--prism-border)]">
            {locale === "vi" ? "Nền lì đối chiếu" : "Matte reference"}
          </span>
        </div>
      ) : null}

      {/* Top Row: Slim Floating SpatialToolbar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-3 pt-3 sm:px-4 sm:pt-4">
        <SpatialToolbar
          ariaLabel={locale === "vi" ? "Thanh công cụ phòng ánh sáng" : "Optical lighting toolbar"}
          activeId={activeTool}
          onSelect={(id) => {
            if (id === "light") onToolChange("light");
            if (id === "refraction") {
              onToolChange("refraction");
              onToggleLens();
            }
            if (id === "reticle") {
              onToolChange("reticle");
              onToggleReticle();
            }
            if (id === "split") {
              onToolChange("split");
              onToggleSplit();
            }
          }}
          items={[
            {
              id: "light",
              label: locale === "vi" ? "Đèn" : "Light",
              icon: <CompassIcon size={14} />,
              active: activeTool === "light",
            },
            {
              id: "refraction",
              label: locale === "vi" ? "Kính" : "Lens",
              icon: <ApertureIcon size={14} />,
              active: showLens,
            },
            {
              id: "reticle",
              label: locale === "vi" ? "Lưới" : "Grid",
              icon: <GridIcon size={14} />,
              active: showReticle,
              dividerBefore: true,
            },
            {
              id: "split",
              label: locale === "vi" ? "So" : "Split",
              icon: <LayersIcon size={14} />,
              active: showSplit,
            },
          ]}
          trailing={
            <span className="prism-mono hidden text-xs tabular-nums text-[var(--prism-muted)] md:inline">
              {spec.code} · {Math.round(lightVector.angle)}° · {Math.round(intensity * 100)}%
            </span>
          }
        />

        <span className="prism-mono hidden rounded-full border border-[var(--prism-border)] bg-[var(--prism-surface-solid)]/90 px-2.5 py-1 text-[11px] font-medium text-[var(--prism-fg-secondary)] 2xl:inline-flex">
          {locale === "vi" ? spec.nameVi : spec.nameEn} · {spec.iorLabel}
        </span>
      </div>

      {/* Centerpiece: Original Architectural Optical Prism & Stepped Condenser Sculpture (Pure SVG) */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-2 py-2 sm:px-6">
        <svg
          viewBox="0 0 800 440"
          role="img"
          aria-label={
            locale === "vi"
              ? `Tác phẩm hình khối quang học ${spec.nameVi}, góc sáng ${Math.round(lightVector.angle)} độ`
              : `${spec.nameEn} optical sculpture lit at ${Math.round(lightVector.angle)} degrees`
          }
          className="h-auto w-full max-w-[760px] overflow-visible"
        >
          <defs>
            {/* Dynamic cast shadow filter */}
            <filter id="prismStudioShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation={reducedMotion ? 8 : Math.round(shadow.spread * 0.55)} />
            </filter>

            {/* Material-calibrated condenser disc gradient (warm clay for ceramic, CNC metal for anodized, optical glass for liquid-glass) */}
            <linearGradient
              id="prismCondenserGrad"
              x1={`${lightX}%`}
              y1={`${lightY}%`}
              x2={`${100 - lightX}%`}
              y2="92%"
            >
              <stop
                offset="0%"
                stopColor={theme === "ceramic" ? (isDark ? "#6b5a4d" : "#fffcf7") : "#ffffff"}
                stopOpacity={
                  theme === "ceramic"
                    ? 0.96
                    : theme === "anodized"
                      ? 0.92
                      : isDark
                        ? 0.34 * beamStrength
                        : 0.92 * beamStrength
                }
              />
              <stop
                offset="48%"
                stopColor={
                  theme === "ceramic"
                    ? isDark
                      ? "#3f352d"
                      : "#efe6d8"
                    : theme === "obsidian"
                      ? isDark
                        ? "#181822"
                        : "#f1f1f5"
                      : isDark
                        ? "#94a3b8"
                        : "#cbd5e1"
                }
                stopOpacity={theme === "ceramic" || theme === "anodized" || theme === "obsidian" ? 0.94 : 0.24}
              />
              <stop
                offset="100%"
                stopColor={
                  theme === "ceramic"
                    ? isDark
                      ? "#241e19"
                      : "#d6c7b2"
                    : isDark
                      ? "#0f172a"
                      : "#475569"
                }
                stopOpacity={theme === "ceramic" ? 0.98 : isDark ? 0.58 : 0.22}
              />
            </linearGradient>

            {/* Horizontal brushed CNC lines for Anodized */}
            <pattern id="prismAnodizedGrain" width="40" height="4" patternUnits="userSpaceOnUse">
              <line x1="0" y1="1" x2="40" y2="1" stroke={isDark ? "#ffffff" : "#0f172a"} strokeOpacity={isDark ? "0.08" : "0.06"} strokeWidth="1" />
              <line x1="0" y1="3" x2="40" y2="3" stroke="#000000" strokeOpacity="0.06" strokeWidth="1" />
            </pattern>

            {/* Subtle physical optical dispersion fan (strictly restrained, only on refractive glass) */}
            <linearGradient id="prismDispersionBeam" x1="0%" y1="30%" x2="100%" y2="70%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.34 * dispersionStrength} />
              <stop offset="42%" stopColor="#94a3b8" stopOpacity={0.14 * dispersionStrength} />
              <stop offset="76%" stopColor="#f59e0b" stopOpacity={0.22 * dispersionStrength} />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>

            {/* Machined metallic sheen for Anodized */}
            <linearGradient id="prismAnodizedSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isDark ? "#475569" : "#f8fafc"} />
              <stop offset={`${Math.max(15, Math.min(85, lightX))}%`} stopColor={isDark ? "#94a3b8" : "#ffffff"} />
              <stop offset="100%" stopColor={isDark ? "#1e293b" : "#aeb8c7"} />
            </linearGradient>

            {/* Architectural studio plinth gradient */}
            <linearGradient id="prismPlinthGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isDark ? "#1f2430" : "#ffffff"} stopOpacity={isDark ? 0.8 : 0.92} />
              <stop offset="100%" stopColor={isDark ? "#0f1218" : "#d8dee8"} stopOpacity={isDark ? 0.9 : 0.72} />
            </linearGradient>

            {/* Frosted grain pattern for Acrylic */}
            <pattern id="prismAcrylicMicro" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.6" fill={isDark ? "#ffffff" : "#334155"} fillOpacity="0.16" />
              <circle cx="6" cy="5" r="0.5" fill={isDark ? "#ffffff" : "#334155"} fillOpacity="0.12" />
            </pattern>
          </defs>

          {/* Studio floor horizon line + calibration degree ticks */}
          <line
            x1="70"
            y1="342"
            x2="730"
            y2="342"
            stroke={isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)"}
            strokeWidth="1"
          />
          {[140, 240, 340, 400, 460, 560, 660].map((tx) => (
            <line
              key={tx}
              x1={tx}
              y1="342"
              x2={tx}
              y2={tx === 400 ? "354" : "348"}
              stroke={isDark ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.22)"}
              strokeWidth="1"
            />
          ))}

          {/* Incident Studio Key Light Beam (subtle geometric ray from emitter to prism apex) */}
          <polygon
            points={`${svgLx},${svgLy} 348,148 446,240`}
            fill={isDark ? "rgba(255,255,255,0.045)" : "rgba(15,76,129,0.045)"}
            opacity={beamStrength}
          />
          <line
            x1={svgLx}
            y1={svgLy}
            x2="386"
            y2="178"
            stroke={isDark ? "rgba(255,255,255,0.24)" : "rgba(15,76,129,0.26)"}
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {/* Refracted Optical Dispersion Cone (only visible on refractive Liquid Glass / subtle Acrylic) */}
          {dispersionStrength > 0.02 ? (
            <polygon
              points="448,194 720,270 720,332 456,262"
              fill="url(#prismDispersionBeam)"
            />
          ) : null}

          {/* Dynamic Cast Shadow on Studio Floor shifting opposite to Key Light */}
          <ellipse
            cx={400 + shadow.dx}
            cy={332 + shadow.dy * 0.25}
            rx={172 + Math.abs(shadow.dx) * 0.35}
            ry={24}
            fill={isDark ? "rgba(0,0,0,0.72)" : "rgba(15,23,42,0.16)"}
            filter="url(#prismStudioShadow)"
          />

          {/* Architectural Base Plinth */}
          <g>
            <polygon
              points="210,334 590,334 624,354 176,354"
              fill="url(#prismPlinthGrad)"
              stroke={isDark ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.14)"}
              strokeWidth="1"
            />
            <rect
              x="176"
              y="354"
              width="448"
              height="10"
              rx="2"
              fill={isDark ? "#0d1017" : "#cdd5e1"}
              stroke={isDark ? "rgba(255,255,255,0.10)" : "rgba(15,23,42,0.12)"}
              strokeWidth="1"
            />
          </g>

          {/* Back Optical Reference Plate (shows refraction behind crystal prism) */}
          <g opacity={theme === "ceramic" || theme === "anodized" ? 0.55 : 0.9}>
            <rect
              x="252"
              y="108"
              width="296"
              height="184"
              rx={theme === "anodized" ? 6 : theme === "ceramic" ? 18 : 20}
              fill={isDark ? "rgba(255,255,255,0.03)" : "rgba(15,23,42,0.035)"}
              stroke={isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)"}
              strokeWidth="1"
            />
            {/* Optical calibration bars that visibly refract through the front prism & lens */}
            <line
              x1="286"
              y1="146"
              x2="514"
              y2="146"
              stroke={isDark ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.20)"}
              strokeWidth="2"
            />
            <line
              x1="286"
              y1="176"
              x2="472"
              y2="176"
              stroke={isDark ? "rgba(103,184,247,0.42)" : "rgba(15,76,129,0.34)"}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="286"
              y1="204"
              x2="438"
              y2="204"
              stroke={isDark ? "rgba(255,255,255,0.16)" : "rgba(15,23,42,0.16)"}
              strokeWidth="2"
            />
            <circle
              cx="496"
              cy="228"
              r="24"
              fill="none"
              stroke={isDark ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.22)"}
              strokeWidth="1.5"
            />
          </g>

          {/* Primary Sculptural Triangular Optical Prism */}
          <g>
            {/* Left Lit Facet */}
            <polygon
              points="400,66 254,324 416,324"
              fill={
                theme === "anodized"
                  ? "url(#prismAnodizedSheen)"
                  : isDark
                    ? spec.facetDarkFill
                    : spec.facetLightFill
              }
              stroke={isDark ? spec.strokeDark : spec.strokeLight}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {/* Right Refracted / Shaded Facet */}
            <polygon
              points="400,66 416,324 548,306"
              fill={isDark ? spec.facetSideDark : spec.facetSideLight}
              stroke={isDark ? spec.strokeDark : spec.strokeLight}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {/* Acrylic micro-frost texture overlay */}
            {theme === "acrylic" ? (
              <polygon
                points="400,66 254,324 416,324 548,306"
                fill="url(#prismAcrylicMicro)"
              />
            ) : null}

            {/* Anodized brushed CNC grain overlay */}
            {theme === "anodized" ? (
              <polygon
                points="400,66 254,324 416,324 548,306"
                fill="url(#prismAnodizedGrain)"
              />
            ) : null}

            {/* Internal refracted optical ridge + specular catchlight responding to light angle */}
            <line
              x1="400"
              y1="68"
              x2="416"
              y2="322"
              stroke={isDark ? "rgba(255,255,255,0.68)" : "rgba(255,255,255,0.96)"}
              strokeWidth={theme === "obsidian" ? "1.2" : "2.2"}
              opacity={0.45 + beamStrength * 0.52}
            />
            <line
              x1="400"
              y1="68"
              x2="256"
              y2="322"
              stroke={
                causticRim && theme === "liquid-glass"
                  ? isDark
                    ? "#7dd3fc"
                    : "#0f4c81"
                  : isDark
                    ? "rgba(255,255,255,0.52)"
                    : "rgba(255,255,255,0.92)"
              }
              strokeWidth="1.5"
              opacity={0.4 + beamStrength * 0.55}
            />

            {/* Internal refracted bar shift (demonstrates real glass displacement!) */}
            {theme === "liquid-glass" && !reducedTransparency ? (
              <g opacity={0.78}>
                <line
                  x1="336"
                  y1="184"
                  x2="452"
                  y2="168"
                  stroke={isDark ? "#67b8f7" : "#0f4c81"}
                  strokeWidth="7"
                  strokeLinecap="round"
                  opacity={0.45}
                />
                <line
                  x1="322"
                  y1="214"
                  x2="460"
                  y2="200"
                  stroke={isDark ? "#ffffff" : "#1e293b"}
                  strokeWidth="2"
                  opacity={0.3}
                />
              </g>
            ) : null}
          </g>

          {/* Secondary Stepped Condenser Lens Disc (toggled by Lens tool in SpatialToolbar) */}
          {showLens ? (
            <g
              transform={`translate(${Math.round((lightX - 50) * 0.22)}, ${Math.round((lightY - 35) * 0.16)})`}
            >
              <circle
                cx="474"
                cy="228"
                r="76"
                fill="url(#prismCondenserGrad)"
                stroke={isDark ? "rgba(255,255,255,0.44)" : "rgba(15,23,42,0.20)"}
                strokeWidth="1.5"
              />
              <circle
                cx="474"
                cy="228"
                r="62"
                fill="none"
                stroke={isDark ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.84)"}
                strokeWidth="1"
                strokeDasharray={theme === "anodized" ? "6 3" : undefined}
              />
              {/* Curved meniscus specular arc on condenser */}
              <path
                d="M 426 196 A 58 58 0 0 1 510 182"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity={0.32 + beamStrength * 0.56}
              />
              <text
                x="474"
                y="232"
                textAnchor="middle"
                fill={isDark ? "#e2e8f0" : "#0f172a"}
                fontSize="11"
                fontFamily="var(--prism-font-mono)"
                fontWeight="600"
                opacity="0.72"
              >
                f/1.4 · {spec.blurLabel}
              </text>
            </g>
          ) : null}
        </svg>

        {/* Direct Draggable Key-Light Emitter Handle (Pointer + Touch + Keyboard!) */}
        <button
          type="button"
          aria-label={
            locale === "vi"
              ? `Kéo hướng nguồn sáng (${Math.round(lightVector.angle)} độ). Dùng phím mũi tên để điều chỉnh.`
              : `Drag studio key light (${Math.round(lightVector.angle)} degrees). Use arrow keys to nudge.`
          }
          onPointerDown={(e) => {
            e.stopPropagation();
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setDragging(true);
            playSound("glass");
            updateLightFromClient(e.clientX, e.clientY);
          }}
          onKeyDown={(e) => {
            const step = e.shiftKey ? 10 : 4;
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              handleNudgeLight(-step, 0);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              handleNudgeLight(step, 0);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              handleNudgeLight(0, -step);
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              handleNudgeLight(0, step);
            }
          }}
          style={{
            left: `${lightX}%`,
            top: `${lightY}%`,
          }}
          className="prism-focus-ring prism-touch-target absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border border-[var(--prism-border-strong)] bg-[var(--prism-surface-solid)] shadow-md transition-transform duration-150 active:scale-95 active:cursor-grabbing"
        >
          <span
            aria-hidden="true"
            style={{ opacity: 0.45 + intensity * 0.55 }}
            className="h-4 w-4 rounded-full bg-[var(--prism-accent)] ring-4 ring-[var(--prism-accent-soft)]"
          />
          <span className="prism-mono pointer-events-none absolute top-full mt-1.5 whitespace-nowrap rounded border border-[var(--prism-border)] bg-[var(--prism-surface-solid)]/95 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-[var(--prism-fg)] shadow-xs">
            {Math.round(lightVector.angle)}°
          </span>
        </button>
      </div>

      {/* Bottom Floating Live Component Specimen Bar — Real Prism UI Controls over the Optical Plane */}
      <div
        data-specimen-bar="true"
        className="relative z-20 flex flex-col gap-1.5 px-3 pb-3 sm:px-4 sm:pb-4"
      >
        <p className="prism-mono text-center text-[11px] text-[var(--prism-muted)]">
          {locale === "vi"
            ? "Mẹo: kéo điểm sáng, nhấn vào sân khấu hoặc dùng phím mũi tên để đổi hướng ánh sáng."
            : "Tip: drag the key light emitter, tap the stage, or use arrow keys to move light."}
        </p>
        <AdaptiveSurface
          surfaceRole="optical"
          specular
          elevation="md"
          padding="sm"
          className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3"
        >
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <OpticalSegmentedControl
              size="sm"
              value={exposureMode}
              onValueChange={(next) => setExposureMode(next)}
              ariaLabel={locale === "vi" ? "Chế độ phơi sáng" : "Exposure preset"}
              options={[
                { value: "auto", label: "Auto" },
                { value: "studio", label: "Studio" },
                { value: "raw", label: "Raw" },
              ]}
            />

            <div className="hidden sm:block">
              <CeramicToggle
                checked={causticRim}
                onCheckedChange={setCausticRim}
                label={locale === "vi" ? "Tán sắc cạnh" : "Edge dispersion"}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="prism-mono hidden text-xs tabular-nums text-[var(--prism-muted)] md:inline">
              {reducedTransparency
                ? locale === "vi"
                  ? "Dự phòng lì"
                  : "Matte fallback"
                : `${Math.round(lightX)}%, ${Math.round(lightY)}%`}
            </span>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                setCalibrated((c) => !c);
                playSound("confirm");
              }}
            >
              {calibrated
                ? locale === "vi"
                  ? "Đã lưu sáng"
                  : "Saved"
                : locale === "vi"
                  ? "Lưu góc sáng"
                  : "Lock Rig"}
            </Button>
          </div>
        </AdaptiveSurface>
      </div>
    </div>
  );
}
