import * as React from "react";
import {
  AdaptiveSurface,
  ApertureIcon,
  Button,
  CeramicToggle,
  CompassIcon,
  GridIcon,
  LayersIcon,
  LockIcon,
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
  lightLocked: boolean;
  onToggleLock: () => void;
  resetSignal?: number;
}

const MATERIAL_OPTICS_SPEC: Record<
  PrismTheme,
  {
    code: string;
    nameEn: string;
    nameVi: string;
    backdropLight: string;
    backdropDark: string;
    leftBaseLight: [number, number, number];
    leftBaseDark: [number, number, number];
    rightBaseLight: [number, number, number];
    rightBaseDark: [number, number, number];
    leftAlphaLight: number;
    leftAlphaDark: number;
    rightAlphaLight: number;
    rightAlphaDark: number;
    strokeLight: string;
    strokeDark: string;
    dispersionStrength: number;
    opaque: boolean;
  }
> = {
  "liquid-glass": {
    code: "LG-28",
    nameEn: "Liquid Glass",
    nameVi: "Kính Lỏng",
    backdropLight: "linear-gradient(180deg, #f1f4f8 0%, #dfe5ee 100%)",
    backdropDark: "linear-gradient(180deg, #131720 0%, #090b10 100%)",
    leftBaseLight: [228, 239, 250],
    leftBaseDark: [96, 136, 184],
    rightBaseLight: [164, 186, 212],
    rightBaseDark: [38, 60, 92],
    leftAlphaLight: 0.78,
    leftAlphaDark: 0.36,
    rightAlphaLight: 0.72,
    rightAlphaDark: 0.44,
    strokeLight: "rgba(15, 76, 129, 0.52)",
    strokeDark: "rgba(186, 230, 253, 0.62)",
    dispersionStrength: 0.92,
    opaque: false,
  },
  acrylic: {
    code: "AC-18",
    nameEn: "Frosted Acrylic",
    nameVi: "Mica Mờ PMMA",
    backdropLight: "linear-gradient(180deg, #edf1f6 0%, #d6dee9 100%)",
    backdropDark: "linear-gradient(180deg, #1d2431 0%, #11161f 100%)",
    leftBaseLight: [242, 245, 250],
    leftBaseDark: [134, 148, 172],
    rightBaseLight: [192, 202, 218],
    rightBaseDark: [72, 84, 104],
    leftAlphaLight: 0.92,
    leftAlphaDark: 0.56,
    rightAlphaLight: 0.90,
    rightAlphaDark: 0.64,
    strokeLight: "rgba(67, 56, 202, 0.44)",
    strokeDark: "rgba(199, 210, 254, 0.52)",
    dispersionStrength: 0.24,
    opaque: false,
  },
  ceramic: {
    code: "CR-00",
    nameEn: "Japanese Ceramic",
    nameVi: "Gốm Men Lì",
    backdropLight: "linear-gradient(180deg, #efe8dc 0%, #ddd2bf 100%)",
    backdropDark: "linear-gradient(180deg, #2b241f 0%, #1a1511 100%)",
    leftBaseLight: [247, 239, 226],
    leftBaseDark: [96, 82, 70],
    rightBaseLight: [212, 194, 170],
    rightBaseDark: [56, 46, 38],
    leftAlphaLight: 1,
    leftAlphaDark: 1,
    rightAlphaLight: 1,
    rightAlphaDark: 1,
    strokeLight: "rgba(162, 63, 29, 0.48)",
    strokeDark: "rgba(238, 137, 98, 0.52)",
    dispersionStrength: 0,
    opaque: true,
  },
  anodized: {
    code: "AN-CNC",
    nameEn: "CNC Anodized",
    nameVi: "Nhôm Phay CNC",
    backdropLight: "linear-gradient(180deg, #dce2ea 0%, #c1cad7 100%)",
    backdropDark: "linear-gradient(180deg, #222731 0%, #12161d 100%)",
    leftBaseLight: [214, 222, 233],
    leftBaseDark: [84, 96, 114],
    rightBaseLight: [154, 165, 182],
    rightBaseDark: [42, 50, 62],
    leftAlphaLight: 1,
    leftAlphaDark: 1,
    rightAlphaLight: 1,
    rightAlphaDark: 1,
    strokeLight: "rgba(12, 94, 115, 0.58)",
    strokeDark: "rgba(34, 211, 238, 0.56)",
    dispersionStrength: 0,
    opaque: true,
  },
  obsidian: {
    code: "OB-01",
    nameEn: "Obsidian Monolith",
    nameVi: "Đá Đen Piano",
    backdropLight: "linear-gradient(180deg, #f3f3f6 0%, #dfe0e7 100%)",
    backdropDark: "linear-gradient(180deg, #0d0d12 0%, #050507 100%)",
    leftBaseLight: [52, 54, 66],
    leftBaseDark: [36, 38, 48],
    rightBaseLight: [22, 23, 30],
    rightBaseDark: [14, 14, 20],
    leftAlphaLight: 0.96,
    leftAlphaDark: 0.98,
    rightAlphaLight: 0.98,
    rightAlphaDark: 0.99,
    strokeLight: "rgba(15, 15, 22, 0.72)",
    strokeDark: "rgba(255, 255, 255, 0.58)",
    dispersionStrength: 0,
    opaque: false,
  },
};

function clampByte(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function shadeRgba(rgb: [number, number, number], factor: number, alpha: number) {
  return `rgba(${clampByte(rgb[0] * factor)}, ${clampByte(rgb[1] * factor)}, ${clampByte(rgb[2] * factor)}, ${alpha.toFixed(2)})`;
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
  lightLocked,
  onToggleLock,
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

  React.useEffect(() => {
    if (resetSignal === 0) return;
    setExposureMode("studio");
    setCausticRim(true);
    setDragging(false);
  }, [resetSignal]);

  const spec = MATERIAL_OPTICS_SPEC[theme];
  const isDark = mode === "dark";

  const lightX = Math.max(10, Math.min(90, lightVector.x));
  const lightY = Math.max(10, Math.min(76, lightVector.y));
  const intensity = lightVector.intensity;

  const updateLightFromClient = React.useCallback(
    (clientX: number, clientY: number) => {
      if (lightLocked) return;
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
    [lightLocked, setLightMode, setLightVector],
  );

  const handleNudgeLight = (dx: number, dy: number) => {
    if (lightLocked) return;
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

  // Directional shading math so moving lightX/lightY/intensity visibly transforms facet luminance, shadow, and dispersion!
  const exposureGain = exposureMode === "raw" ? 0.84 : exposureMode === "auto" ? 1.0 : 1.1;
  const beamStrength = Math.min(1.15, intensity * exposureGain);
  const horizontalBias = (50 - lightX) / 40; // +1 when light is far left, -1 when far right
  const leftLit = Math.max(0.58, Math.min(1.24, 0.94 + horizontalBias * 0.28 * beamStrength));
  const rightLit = Math.max(0.52, Math.min(1.22, 0.84 - horizontalBias * 0.28 * beamStrength));

  const leftFill = shadeRgba(
    isDark ? spec.leftBaseDark : spec.leftBaseLight,
    leftLit,
    reducedTransparency ? 1 : isDark ? spec.leftAlphaDark : spec.leftAlphaLight,
  );
  const rightFill = shadeRgba(
    isDark ? spec.rightBaseDark : spec.rightBaseLight,
    rightLit,
    reducedTransparency ? 1 : isDark ? spec.rightAlphaDark : spec.rightAlphaLight,
  );

  // Cast shadow swings opposite to lightX and scales with lightY & intensity
  const shadowDx = (50 - lightX) * 1.45;
  const shadowDy = Math.max(6, (62 - lightY) * 0.28 + 10);
  const shadowBlur = reducedMotion ? 8 : Math.round(10 + (1 - intensity) * 16);
  const shadowOpacity = isDark ? 0.55 + intensity * 0.35 : 0.18 + intensity * 0.22;

  // Incident beam origin & refracted dispersion exit cone tracking opposite direction
  const svgLx = (lightX / 100) * 800;
  const svgLy = (lightY / 100) * 440;
  const exitDir = lightX <= 50 ? 1 : -1;
  const exitAnchorX = exitDir > 0 ? 464 : 332;
  const exitTipX = exitDir > 0 ? 755 : 45;
  const exitTipYTop = Math.max(115, Math.min(265, 290 - (lightY - 12) * 1.8));
  const exitTipYMid = exitTipYTop + 34;
  const exitTipYBot = exitTipYTop + 70;

  const dispersionOpacity =
    causticRim && refraction !== "off" && !reducedTransparency
      ? spec.dispersionStrength * (refraction === "vivid" ? 1 : 0.72) * Math.min(1, beamStrength)
      : 0;

  return (
    <div
      ref={stageRef}
      data-prism-bench-material={theme}
      data-prism-bench-locked={String(lightLocked)}
      data-prism-bench-dragging={String(dragging)}
      onPointerDown={(e) => {
        if (lightLocked) return;
        if ((e.target as HTMLElement).closest("button, input, [role='toolbar'], [data-specimen-bar='true']")) {
          return;
        }
        setDragging(true);
        updateLightFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (!dragging || lightLocked) return;
        updateLightFromClient(e.clientX, e.clientY);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onClick={(e) => {
        if (lightLocked) return;
        if ((e.target as HTMLElement).closest("button, input, [role='toolbar'], [data-specimen-bar='true']")) {
          return;
        }
        updateLightFromClient(e.clientX, e.clientY);
      }}
      style={{
        background: isDark ? spec.backdropDark : spec.backdropLight,
      }}
      className="relative flex min-h-[268px] w-full min-w-0 select-none flex-col justify-between overflow-hidden rounded-[var(--prism-radius-lg)] border border-[var(--prism-border)] sm:min-h-[420px] lg:min-h-[500px]"
    >
      {/* Overhead cyclorama key-light falloff directly coupled to lightX, lightY, intensity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? `radial-gradient(560px circle at ${lightX}% ${lightY}%, rgba(255,255,255,${(0.16 * beamStrength).toFixed(3)}), transparent 62%)`
            : `radial-gradient(560px circle at ${lightX}% ${lightY}%, rgba(255,255,255,${(0.88 * Math.min(1, beamStrength)).toFixed(3)}), transparent 60%)`,
        }}
      />

      {/* Restrained coordinate reticle — off by default so sculpture & materials lead */}
      {showReticle ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--prism-border-strong) 1px, transparent 1px), linear-gradient(180deg, var(--prism-border-strong) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      ) : null}

      {/* Optional Split Matte Reference Plane */}
      {showSplit ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 border-l border-dashed border-[var(--prism-accent)] bg-[var(--prism-surface-solid)]/80"
        >
          <span className="prism-mono absolute top-14 right-3 rounded border border-[var(--prism-border)] bg-[var(--prism-surface-solid)] px-2 py-0.5 text-[11px] font-medium text-[var(--prism-muted)]">
            {locale === "vi" ? "Nền lì đối chiếu" : "Matte reference"}
          </span>
        </div>
      ) : null}

      {/* Top Row: Slim Floating SpatialToolbar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-3 pt-2.5 sm:px-4 sm:pt-4">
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
      </div>

      {/* Centerpiece: Sculptural Multi-Facet Optical Prism + Plano-Convex Condenser + Contact & Cast Shadows */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-2 py-1 sm:px-6 sm:py-2">
        <svg
          viewBox="0 0 800 430"
          role="img"
          aria-label={
            locale === "vi"
              ? `Hình khối vật liệu ${spec.nameVi}, hướng sáng ${Math.round(lightVector.angle)} độ, cường độ ${Math.round(intensity * 100)}%`
              : `${spec.nameEn} optical sculpture lit at ${Math.round(lightVector.angle)} degrees and ${Math.round(intensity * 100)}% intensity`
          }
          data-prism-sculpture-angle={String(Math.round(lightVector.angle))}
          data-prism-sculpture-intensity={String(Math.round(intensity * 100))}
          className="h-auto max-h-[195px] w-full max-w-[740px] overflow-visible sm:max-h-[340px]"
        >
          <defs>
            <filter id="prismCastShadow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation={shadowBlur} />
            </filter>
            <filter id="prismContactShadow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>

            {/* Sculpted lens body shading — responds directly to material & light vector */}
            <radialGradient
              id="prismCondenserBody"
              cx={`${Math.max(22, Math.min(78, lightX))}%`}
              cy={`${Math.max(18, Math.min(70, lightY))}%`}
              r="72%"
            >
              <stop
                offset="0%"
                stopColor={
                  theme === "ceramic"
                    ? isDark
                      ? "#826f5e"
                      : "#fffdf9"
                    : theme === "obsidian"
                      ? isDark
                        ? "#3b3d4e"
                        : "#525568"
                      : "#ffffff"
                }
                stopOpacity={
                  spec.opaque || reducedTransparency
                    ? 0.98
                    : theme === "obsidian"
                      ? 0.92
                      : isDark
                        ? 0.42 + intensity * 0.28
                        : 0.92
                }
              />
              <stop
                offset="55%"
                stopColor={
                  theme === "ceramic"
                    ? isDark
                      ? "#4a3e35"
                      : "#e8dcc9"
                    : theme === "anodized"
                      ? isDark
                        ? "#475264"
                        : "#c4cedb"
                      : theme === "obsidian"
                        ? isDark
                          ? "#15161f"
                          : "#232530"
                        : isDark
                          ? "#4b6282"
                          : "#b8cae0"
                }
                stopOpacity={spec.opaque || reducedTransparency ? 0.98 : theme === "acrylic" ? 0.88 : 0.46}
              />
              <stop
                offset="100%"
                stopColor={
                  theme === "ceramic"
                    ? isDark
                      ? "#261f1a"
                      : "#c4b299"
                    : theme === "anodized"
                      ? isDark
                        ? "#1e242e"
                        : "#8d99ab"
                      : theme === "obsidian"
                        ? "#07070a"
                        : isDark
                          ? "#131c2c"
                          : "#697e99"
                }
                stopOpacity={spec.opaque || reducedTransparency ? 1 : 0.72}
              />
            </radialGradient>

            {/* Restrained physical spectral dispersion fan (cool cyan -> warm amber, NO neon glow) */}
            <linearGradient
              id="prismSpectrumTop"
              x1={exitDir > 0 ? "0%" : "100%"}
              y1="50%"
              x2={exitDir > 0 ? "100%" : "0%"}
              y2="50%"
            >
              <stop offset="0%" stopColor="#0284c7" stopOpacity={0.44 * dispersionOpacity} />
              <stop offset="65%" stopColor="#38bdf8" stopOpacity={0.18 * dispersionOpacity} />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="prismSpectrumMid"
              x1={exitDir > 0 ? "0%" : "100%"}
              y1="50%"
              x2={exitDir > 0 ? "100%" : "0%"}
              y2="50%"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity={(isDark ? 0.34 : 0.56) * dispersionOpacity} />
              <stop offset="70%" stopColor="#cbd5e1" stopOpacity={0.14 * dispersionOpacity} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="prismSpectrumBot"
              x1={exitDir > 0 ? "0%" : "100%"}
              y1="50%"
              x2={exitDir > 0 ? "100%" : "0%"}
              y2="50%"
            >
              <stop offset="0%" stopColor="#d97706" stopOpacity={0.38 * dispersionOpacity} />
              <stop offset="68%" stopColor="#f59e0b" stopOpacity={0.14 * dispersionOpacity} />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>

            {/* CNC Anodized directional sheen + brushed horizontal grain */}
            <linearGradient id="prismAnodizedFacet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isDark ? "#4a5568" : "#eef2f7"} />
              <stop offset={`${Math.max(12, Math.min(88, lightX))}%`} stopColor={isDark ? "#94a3b8" : "#ffffff"} />
              <stop offset="100%" stopColor={isDark ? "#1e2530" : "#9aa6b8"} />
            </linearGradient>
            <pattern id="prismAnodizedGrain" width="40" height="4" patternUnits="userSpaceOnUse">
              <line x1="0" y1="1" x2="40" y2="1" stroke={isDark ? "#ffffff" : "#0f172a"} strokeOpacity={isDark ? "0.10" : "0.08"} strokeWidth="1" />
              <line x1="0" y1="3" x2="40" y2="3" stroke="#000000" strokeOpacity="0.08" strokeWidth="1" />
            </pattern>
            <pattern id="prismAcrylicFrost" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.7" fill={isDark ? "#ffffff" : "#1e293b"} fillOpacity="0.18" />
              <circle cx="6" cy="6" r="0.6" fill={isDark ? "#ffffff" : "#1e293b"} fillOpacity="0.14" />
            </pattern>
            <linearGradient id="prismPlinthTop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isDark ? "#1c212c" : "#ffffff"} />
              <stop offset={`${lightX}%`} stopColor={isDark ? "#2c3342" : "#ffffff"} />
              <stop offset="100%" stopColor={isDark ? "#11151d" : "#cfd7e3"} />
            </linearGradient>
          </defs>

          {/* Studio cyclorama horizon line */}
          <line
            x1="80"
            y1="340"
            x2="720"
            y2="340"
            stroke={isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)"}
            strokeWidth="1"
          />

          {/* Incident Key-Light Beam */}
          <polygon
            points={`${svgLx},${svgLy} 348,144 426,232`}
            fill={isDark ? "rgba(255,255,255,0.06)" : "rgba(15,76,129,0.065)"}
            opacity={Math.min(1, beamStrength)}
          />
          <line
            x1={svgLx}
            y1={svgLy}
            x2="378"
            y2="176"
            stroke={isDark ? "rgba(255,255,255,0.34)" : "rgba(15,76,129,0.36)"}
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />

          {/* Refracted Multi-Band Dispersion Fan — rotates & scales dynamically with light & material */}
          {dispersionOpacity > 0.02 ? (
            <g data-prism-dispersion="active">
              <polygon
                points={`${exitAnchorX},184 ${exitTipX},${exitTipYTop} ${exitTipX},${exitTipYMid} ${exitAnchorX},216`}
                fill="url(#prismSpectrumTop)"
              />
              <polygon
                points={`${exitAnchorX},206 ${exitTipX},${exitTipYTop + 20} ${exitTipX},${exitTipYBot - 16} ${exitAnchorX},238`}
                fill="url(#prismSpectrumMid)"
              />
              <polygon
                points={`${exitAnchorX},226 ${exitTipX},${exitTipYMid + 8} ${exitTipX},${exitTipYBot + 16} ${exitAnchorX},260`}
                fill="url(#prismSpectrumBot)"
              />
            </g>
          ) : null}

          {/* Dynamic Directional Cast Shadow on Studio Floor */}
          <ellipse
            data-prism-cast-shadow="true"
            cx={400 + shadowDx}
            cy={338 + shadowDy * 0.2}
            rx={178 + Math.abs(shadowDx) * 0.4}
            ry={22}
            fill={isDark ? `rgba(0,0,0,${shadowOpacity.toFixed(2)})` : `rgba(15,23,42,${shadowOpacity.toFixed(2)})`}
            filter="url(#prismCastShadow)"
          />

          {/* Architectural Plinth */}
          <g>
            <polygon
              points="196,334 604,334 634,352 166,352"
              fill="url(#prismPlinthTop)"
              stroke={isDark ? "rgba(255,255,255,0.16)" : "rgba(15,23,42,0.16)"}
              strokeWidth="1"
            />
            <rect
              x="166"
              y="352"
              width="468"
              height="12"
              rx="2"
              fill={isDark ? "#0d1017" : "#bcc6d4"}
              stroke={isDark ? "rgba(255,255,255,0.10)" : "rgba(15,23,42,0.16)"}
              strokeWidth="1"
            />
          </g>

          {/* Back Refraction Reference Target (visible through transparent glass/acrylic; occluded by opaque Ceramic/Anodized) */}
          <g opacity={spec.opaque || reducedTransparency ? 0.3 : 0.92}>
            <rect
              x="252"
              y="108"
              width="296"
              height="182"
              rx={theme === "anodized" ? 6 : theme === "ceramic" ? 18 : 18}
              fill={isDark ? "rgba(255,255,255,0.045)" : "rgba(15,23,42,0.05)"}
              stroke={isDark ? "rgba(255,255,255,0.16)" : "rgba(15,23,42,0.16)"}
              strokeWidth="1"
            />
            <line
              x1="284"
              y1="154"
              x2="516"
              y2="154"
              stroke={isDark ? "rgba(255,255,255,0.34)" : "rgba(15,23,42,0.32)"}
              strokeWidth="3"
            />
            <line
              x1="284"
              y1="186"
              x2="478"
              y2="186"
              stroke={isDark ? "rgba(103,184,247,0.68)" : "rgba(15,76,129,0.58)"}
              strokeWidth="8"
              strokeLinecap="round"
            />
            <line
              x1="284"
              y1="216"
              x2="444"
              y2="216"
              stroke={isDark ? "rgba(255,255,255,0.24)" : "rgba(15,23,42,0.24)"}
              strokeWidth="2.5"
            />
          </g>

          {/* Tight Contact Shadow directly under prism base */}
          <polygon
            points="244,324 556,304 562,315 248,334"
            fill={isDark ? "rgba(0,0,0,0.82)" : "rgba(15,23,42,0.34)"}
            filter="url(#prismContactShadow)"
          />

          {/* Primary Sculptural Multi-Facet Prism */}
          <g>
            {/* Left Primary Facet — dynamic brightness */}
            <polygon
              data-prism-facet="left"
              points="400,56 248,322 420,322"
              fill={theme === "anodized" ? "url(#prismAnodizedFacet)" : leftFill}
              stroke={isDark ? spec.strokeDark : spec.strokeLight}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Right Secondary Facet — opposing directional shadow */}
            <polygon
              data-prism-facet="right"
              points="400,56 420,322 554,302"
              fill={rightFill}
              stroke={isDark ? spec.strokeDark : spec.strokeLight}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Base Chamfered Thickness Lip */}
            <polygon
              points="248,322 420,322 554,302 546,312 418,330 256,330"
              fill={isDark ? "rgba(0,0,0,0.52)" : "rgba(15,23,42,0.18)"}
            />

            {/* Material-specific physical surface overlays */}
            {theme === "acrylic" ? (
              <polygon points="400,56 248,322 420,322 554,302" fill="url(#prismAcrylicFrost)" />
            ) : null}
            {theme === "anodized" ? (
              <polygon points="400,56 248,322 420,322 554,302" fill="url(#prismAnodizedGrain)" />
            ) : null}

            {/* Internal displaced refraction band (only on translucent Liquid Glass) */}
            {theme === "liquid-glass" && !reducedTransparency ? (
              <g opacity={0.85}>
                <line
                  x1="322"
                  y1={194 - Math.round((lightY - 30) * 0.12)}
                  x2="462"
                  y2={174 + Math.round((lightX - 50) * 0.15)}
                  stroke={isDark ? "#67b8f7" : "#0f4c81"}
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity={0.55}
                />
                <line
                  x1="308"
                  y1="224"
                  x2="468"
                  y2="206"
                  stroke={isDark ? "#ffffff" : "#0f172a"}
                  strokeWidth="2.5"
                  opacity={0.34}
                />
              </g>
            ) : null}

            {/* Sharp Specular Ridge Highlight tracking light intensity & side */}
            <line
              x1="400"
              y1="58"
              x2="420"
              y2="320"
              stroke={isDark ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.98)"}
              strokeWidth={theme === "obsidian" ? "1.3" : "2.4"}
              opacity={0.45 + Math.min(0.55, beamStrength * 0.5)}
            />
            <line
              x1="400"
              y1="58"
              x2={lightX <= 50 ? "250" : "552"}
              y2={lightX <= 50 ? "320" : "301"}
              stroke={
                theme === "obsidian"
                  ? "#ffffff"
                  : causticRim && theme === "liquid-glass"
                    ? isDark
                      ? "#7dd3fc"
                      : "#0f4c81"
                    : "#ffffff"
              }
              strokeWidth="1.8"
              opacity={0.42 + Math.min(0.56, beamStrength * 0.52)}
            />
          </g>

          {/* Sculpted Plano-Convex Condenser Disc — zero tiny meaningless f/1.4 text */}
          {showLens ? (
            <g
              transform={`translate(${Math.round((lightX - 50) * 0.2)}, ${Math.round((lightY - 35) * 0.14)})`}
            >
              {/* Contact shadow behind disc */}
              <circle
                cx={480 + Math.round(shadowDx * 0.18)}
                cy={236 + Math.round(shadowDy * 0.22)}
                r="76"
                fill={isDark ? "rgba(0,0,0,0.58)" : "rgba(15,23,42,0.20)"}
                filter="url(#prismContactShadow)"
              />
              {/* Main sculpted disc body */}
              <circle
                cx="476"
                cy="226"
                r="74"
                fill="url(#prismCondenserBody)"
                stroke={isDark ? spec.strokeDark : spec.strokeLight}
                strokeWidth="1.6"
              />
              {/* Chamfered inner optical bevel */}
              <circle
                cx="476"
                cy="226"
                r="61"
                fill="none"
                stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.88)"}
                strokeWidth="1.2"
                strokeDasharray={theme === "anodized" ? "6 3" : undefined}
              />
              {/* Curved directional meniscus catchlight */}
              <path
                d={
                  lightX <= 50
                    ? "M 424 196 A 58 58 0 0 1 508 176"
                    : "M 444 176 A 58 58 0 0 1 528 196"
                }
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                opacity={0.38 + Math.min(0.6, beamStrength * 0.56)}
              />
            </g>
          ) : null}
        </svg>

        {/* Direct Draggable Key-Light Emitter Handle (Pointer + Touch + Keyboard, respects Lock!) */}
        <button
          type="button"
          aria-disabled={lightLocked}
          aria-label={
            lightLocked
              ? locale === "vi"
                ? `Nguồn sáng đang khóa tại ${Math.round(lightVector.angle)} độ. Mở khóa để kéo.`
                : `Key light locked at ${Math.round(lightVector.angle)} degrees. Unlock to move.`
              : locale === "vi"
                ? `Kéo hướng nguồn sáng (${Math.round(lightVector.angle)} độ). Dùng phím mũi tên để điều chỉnh.`
                : `Drag studio key light (${Math.round(lightVector.angle)} degrees). Use arrow keys to nudge.`
          }
          onPointerDown={(e) => {
            e.stopPropagation();
            if (lightLocked) return;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setDragging(true);
            playSound("glass");
            updateLightFromClient(e.clientX, e.clientY);
          }}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={(e) => {
            if (lightLocked) return;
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
          className={`prism-focus-ring prism-touch-target absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[var(--prism-surface-solid)] shadow-md transition-transform duration-150 sm:h-11 sm:w-11 ${
            lightLocked
              ? "cursor-not-allowed border-[var(--prism-accent)] opacity-90"
              : "cursor-grab border-[var(--prism-border-strong)] active:scale-95 active:cursor-grabbing"
          }`}
        >
          {lightLocked ? (
            <LockIcon size={15} className="text-[var(--prism-accent)]" />
          ) : (
            <span
              aria-hidden="true"
              style={{ opacity: 0.45 + intensity * 0.55 }}
              className="h-4 w-4 rounded-full bg-[var(--prism-accent)] ring-4 ring-[var(--prism-accent-soft)]"
            />
          )}
          <span className="prism-mono pointer-events-none absolute top-full mt-1 whitespace-nowrap rounded border border-[var(--prism-border)] bg-[var(--prism-surface-solid)]/95 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-[var(--prism-fg)] shadow-xs">
            {Math.round(lightVector.angle)}°
          </span>
        </button>
      </div>

      {/* Bottom Floating Live Component Specimen Bar */}
      <div
        data-specimen-bar="true"
        className="relative z-20 flex flex-col gap-1 px-3 pb-2.5 sm:gap-1.5 sm:px-4 sm:pb-4"
      >
        <p className="prism-mono hidden text-center text-[11px] text-[var(--prism-muted)] sm:block">
          {lightLocked
            ? locale === "vi"
              ? "Nguồn sáng đang khóa — bấm Mở khóa để kéo lại."
              : "Key light is locked — click Unlock to reposition."
            : locale === "vi"
              ? "Mẹo: kéo điểm sáng, nhấn sân khấu hoặc dùng phím mũi tên để xoay hướng sáng."
              : "Tip: drag the emitter, tap the stage, or use arrow keys to move directional light."}
        </p>
        <AdaptiveSurface
          surfaceRole="optical"
          specular
          elevation="md"
          padding="sm"
          className="flex flex-wrap items-center justify-between gap-2 sm:gap-3"
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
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
              variant={lightLocked ? "outline" : "primary"}
              aria-pressed={lightLocked}
              onClick={() => {
                onToggleLock();
                playSound("confirm");
              }}
            >
              {lightLocked
                ? locale === "vi"
                  ? "Mở khóa sáng"
                  : "Unlock Rig"
                : locale === "vi"
                  ? "Khóa góc sáng"
                  : "Lock Rig"}
            </Button>
          </div>
        </AdaptiveSurface>
      </div>
    </div>
  );
}
