"use client";
import * as React from "react";
import { cn } from "../lib/cn";
import {
  applyLightVectorToElement,
  computeAmbientLight,
  computeLightFromPointer,
  DEFAULT_LIGHT_VECTOR,
} from "../lib/light-rig";
import { playPrismSound } from "../lib/sound";
import type {
  PrismLightMode,
  PrismLightVector,
  PrismMode,
  PrismRefraction,
  PrismSoundCue,
  PrismTheme,
} from "../lib/types";

export interface PrismContextValue {
  theme: PrismTheme;
  setTheme: (theme: PrismTheme) => void;
  mode: PrismMode;
  setMode: (mode: PrismMode) => void;
  toggleMode: () => void;
  lightMode: PrismLightMode;
  setLightMode: (mode: PrismLightMode) => void;
  lightVector: PrismLightVector;
  setLightVector: (next: Partial<PrismLightVector>) => void;
  refraction: PrismRefraction;
  setRefraction: (level: PrismRefraction) => void;
  sound: boolean;
  setSound: (enabled: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;
  reducedTransparency: boolean;
  setReducedTransparency: (reduced: boolean) => void;
  playSound: (cue?: PrismSoundCue) => void;
}

const PrismContext = React.createContext<PrismContextValue | null>(null);

export interface PrismProviderProps {
  children: React.ReactNode;
  defaultTheme?: PrismTheme;
  theme?: PrismTheme;
  onThemeChange?: (theme: PrismTheme) => void;
  defaultMode?: PrismMode;
  mode?: PrismMode;
  onModeChange?: (mode: PrismMode) => void;
  defaultLightMode?: PrismLightMode;
  lightMode?: PrismLightMode;
  onLightModeChange?: (mode: PrismLightMode) => void;
  defaultRefraction?: PrismRefraction;
  refraction?: PrismRefraction;
  onRefractionChange?: (level: PrismRefraction) => void;
  defaultSound?: boolean;
  sound?: boolean;
  onSoundChange?: (enabled: boolean) => void;
  defaultReducedMotion?: boolean;
  reducedMotion?: boolean;
  defaultReducedTransparency?: boolean;
  reducedTransparency?: boolean;
  /**
   * "root" syncs data-prism-* attributes and light CSS variables to document.documentElement.
   * "self" isolates all tokens and pointer lighting inside the provider wrapper (ideal for multi-theme previews).
   */
  target?: "root" | "self";
  /** Include hidden SVG optical refraction filters once at root */
  includeOpticalFilters?: boolean;
  className?: string;
}

/**
 * Lightweight shared SVG optical refraction filters.
 * Safely degrades to backdrop-filter blur on browsers without SVG backdrop filters.
 */
export function PrismOpticalFilters() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
    >
      <defs>
        <filter
          id="prism-optical-refract-subtle"
          x="-6%"
          y="-6%"
          width="112%"
          height="112%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012"
            numOctaves={2}
            seed={7}
            result="prismNoiseSubtle"
          />
          <feGaussianBlur in="prismNoiseSubtle" stdDeviation="4" result="prismMapSubtle" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="prismMapSubtle"
            scale={7}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter
          id="prism-optical-refract-vivid"
          x="-8%"
          y="-8%"
          width="116%"
          height="116%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.016"
            numOctaves={2}
            seed={11}
            result="prismNoiseVivid"
          />
          <feGaussianBlur in="prismNoiseVivid" stdDeviation="3.5" result="prismMapVivid" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="prismMapVivid"
            scale={15}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

export function PrismProvider({
  children,
  defaultTheme = "liquid-glass",
  theme: controlledTheme,
  onThemeChange,
  defaultMode = "dark",
  mode: controlledMode,
  onModeChange,
  defaultLightMode = "pointer",
  lightMode: controlledLightMode,
  onLightModeChange,
  defaultRefraction = "subtle",
  refraction: controlledRefraction,
  onRefractionChange,
  defaultSound = false,
  sound: controlledSound,
  onSoundChange,
  defaultReducedMotion = false,
  reducedMotion: controlledReducedMotion,
  defaultReducedTransparency = false,
  reducedTransparency: controlledReducedTransparency,
  target = "root",
  includeOpticalFilters = target === "root",
  className,
}: PrismProviderProps) {
  const [internalTheme, setInternalTheme] = React.useState<PrismTheme>(defaultTheme);
  const [internalMode, setInternalMode] = React.useState<PrismMode>(defaultMode);
  const [internalLightMode, setInternalLightMode] =
    React.useState<PrismLightMode>(defaultLightMode);
  const [internalRefraction, setInternalRefraction] =
    React.useState<PrismRefraction>(defaultRefraction);
  const [internalSound, setInternalSound] = React.useState<boolean>(defaultSound);
  const [internalReducedMotion, setInternalReducedMotion] =
    React.useState<boolean>(defaultReducedMotion);
  const [internalReducedTransparency, setInternalReducedTransparency] =
    React.useState<boolean>(defaultReducedTransparency);
  const [lightVector, setLightVectorState] =
    React.useState<PrismLightVector>(DEFAULT_LIGHT_VECTOR);

  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  const intensityRef = React.useRef<number>(DEFAULT_LIGHT_VECTOR.intensity);
  intensityRef.current = lightVector.intensity;

  const theme = controlledTheme ?? internalTheme;
  const mode = controlledMode ?? internalMode;
  const lightMode = controlledLightMode ?? internalLightMode;
  const refraction = controlledRefraction ?? internalRefraction;
  const sound = controlledSound ?? internalSound;
  const reducedMotion = controlledReducedMotion ?? internalReducedMotion;
  const reducedTransparency =
    controlledReducedTransparency ?? internalReducedTransparency;

  // Respect OS prefers-reduced-motion on initial client mount when uncontrolled
  React.useEffect(() => {
    if (controlledReducedMotion !== undefined || typeof window === "undefined") return;
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setInternalReducedMotion(true);
    }
    const listener = (event: MediaQueryListEvent) => {
      setInternalReducedMotion(event.matches);
    };
    mq.addEventListener?.("change", listener);
    return () => mq.removeEventListener?.("change", listener);
  }, [controlledReducedMotion]);

  // Respect OS prefers-reduced-transparency on initial client mount when uncontrolled
  React.useEffect(() => {
    if (controlledReducedTransparency !== undefined || typeof window === "undefined") return;
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-transparency: reduce)");
    if (mq.matches) {
      setInternalReducedTransparency(true);
    }
    const listener = (event: MediaQueryListEvent) => {
      setInternalReducedTransparency(event.matches);
    };
    mq.addEventListener?.("change", listener);
    return () => mq.removeEventListener?.("change", listener);
  }, [controlledReducedTransparency]);

  const setTheme = React.useCallback(
    (next: PrismTheme) => {
      if (controlledTheme === undefined) setInternalTheme(next);
      onThemeChange?.(next);
    },
    [controlledTheme, onThemeChange],
  );

  const setMode = React.useCallback(
    (next: PrismMode) => {
      if (controlledMode === undefined) setInternalMode(next);
      onModeChange?.(next);
    },
    [controlledMode, onModeChange],
  );

  const toggleMode = React.useCallback(() => {
    setMode(mode === "dark" ? "light" : "dark");
  }, [mode, setMode]);

  const setLightMode = React.useCallback(
    (next: PrismLightMode) => {
      if (controlledLightMode === undefined) setInternalLightMode(next);
      onLightModeChange?.(next);
    },
    [controlledLightMode, onLightModeChange],
  );

  const setRefraction = React.useCallback(
    (next: PrismRefraction) => {
      if (controlledRefraction === undefined) setInternalRefraction(next);
      onRefractionChange?.(next);
    },
    [controlledRefraction, onRefractionChange],
  );

  const setSound = React.useCallback(
    (next: boolean) => {
      if (controlledSound === undefined) setInternalSound(next);
      onSoundChange?.(next);
    },
    [controlledSound, onSoundChange],
  );

  const setReducedMotion = React.useCallback(
    (next: boolean) => {
      if (controlledReducedMotion === undefined) setInternalReducedMotion(next);
    },
    [controlledReducedMotion],
  );

  const setReducedTransparency = React.useCallback(
    (next: boolean) => {
      if (controlledReducedTransparency === undefined) {
        setInternalReducedTransparency(next);
      }
    },
    [controlledReducedTransparency],
  );

  const setLightVector = React.useCallback((partial: Partial<PrismLightVector>) => {
    setLightVectorState((prev) => {
      const next: PrismLightVector = {
        x: partial.x ?? prev.x,
        y: partial.y ?? prev.y,
        angle: partial.angle ?? prev.angle,
        intensity: partial.intensity ?? prev.intensity,
      };
      const el =
        target === "root"
          ? typeof document !== "undefined"
            ? document.documentElement
            : null
          : wrapperRef.current;
      applyLightVectorToElement(el, next);
      return next;
    });
  }, [target]);

  const playSound = React.useCallback(
    (cue: PrismSoundCue = "tap") => {
      if (!sound) return;
      playPrismSound(cue);
    },
    [sound],
  );

  // Sync attributes to root documentElement when target === "root"
  const prevThemeModeRef = React.useRef<{ theme: PrismTheme; mode: PrismMode } | null>(null);
  React.useEffect(() => {
    if (target !== "root" || typeof document === "undefined") return;
    const root = document.documentElement;
    const prev = prevThemeModeRef.current;
    const isSwitch = prev !== null && (prev.theme !== theme || prev.mode !== mode);
    prevThemeModeRef.current = { theme, mode };

    let raf1: number | null = null;
    let raf2: number | null = null;
    if (isSwitch) {
      root.setAttribute("data-prism-switching", "true");
    }

    root.setAttribute("data-prism-theme", theme);
    root.setAttribute("data-prism-mode", mode);
    root.style.colorScheme = mode;
    root.setAttribute("data-prism-refraction", refraction);
    root.setAttribute("data-prism-reduced-motion", String(reducedMotion));
    root.setAttribute("data-prism-reduced-transparency", String(reducedTransparency));
    applyLightVectorToElement(root, lightVector);

    if (isSwitch && typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          root.removeAttribute("data-prism-switching");
        });
      });
    } else if (isSwitch) {
      root.removeAttribute("data-prism-switching");
    }

    return () => {
      if (raf1 !== null && typeof window !== "undefined") window.cancelAnimationFrame(raf1);
      if (raf2 !== null && typeof window !== "undefined") window.cancelAnimationFrame(raf2);
    };
  }, [target, theme, mode, refraction, reducedMotion, reducedTransparency, lightVector]);

  // Sync light vector on self wrapper
  React.useEffect(() => {
    if (target !== "self") return;
    applyLightVectorToElement(wrapperRef.current, lightVector);
  }, [target, lightVector]);

  // Global / scoped rAF-throttled Light Rig controller (auto-pauses when tab is hidden)
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (reducedMotion || lightMode === "fixed") return;

    const getTargetEl = () =>
      target === "root" ? document.documentElement : wrapperRef.current;

    if (lightMode === "pointer") {
      let rafId: number | null = null;
      let pendingX = 0;
      let pendingY = 0;

      const handlePointerMove = (event: PointerEvent) => {
        if (document.hidden) return;
        pendingX = event.clientX;
        pendingY = event.clientY;
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          const el = getTargetEl();
          if (!el) return;
          const rect =
            target === "root"
              ? {
                  left: 0,
                  top: 0,
                  width: window.innerWidth || 1440,
                  height: window.innerHeight || 900,
                }
              : el.getBoundingClientRect();
          const vec = computeLightFromPointer(
            pendingX,
            pendingY,
            rect,
            intensityRef.current,
          );
          applyLightVectorToElement(el, vec);
        });
      };

      const listenerTarget: EventTarget =
        target === "root" ? window : (wrapperRef.current ?? window);
      listenerTarget.addEventListener(
        "pointermove",
        handlePointerMove as EventListener,
        { passive: true },
      );

      return () => {
        listenerTarget.removeEventListener(
          "pointermove",
          handlePointerMove as EventListener,
        );
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    // Ambient skylight orbit — pauses automatically on tab hidden
    if (lightMode === "ambient") {
      let rafId = 0;
      let start = performance.now();

      const step = (now: number) => {
        if (!document.hidden) {
          const vec = computeAmbientLight(now - start, intensityRef.current);
          applyLightVectorToElement(getTargetEl(), vec);
        }
        rafId = window.requestAnimationFrame(step);
      };

      const onVisibility = () => {
        if (!document.hidden) {
          start = performance.now();
        }
      };
      document.addEventListener("visibilitychange", onVisibility);
      rafId = window.requestAnimationFrame(step);

      return () => {
        document.removeEventListener("visibilitychange", onVisibility);
        window.cancelAnimationFrame(rafId);
      };
    }
  }, [lightMode, reducedMotion, target]);

  const contextValue = React.useMemo<PrismContextValue>(
    () => ({
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      lightMode,
      setLightMode,
      lightVector,
      setLightVector,
      refraction,
      setRefraction,
      sound,
      setSound,
      reducedMotion,
      setReducedMotion,
      reducedTransparency,
      setReducedTransparency,
      playSound,
    }),
    [
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      lightMode,
      setLightMode,
      lightVector,
      setLightVector,
      refraction,
      setRefraction,
      sound,
      setSound,
      reducedMotion,
      setReducedMotion,
      reducedTransparency,
      setReducedTransparency,
      playSound,
    ],
  );

  if (target === "self") {
    return (
      <PrismContext.Provider value={contextValue}>
        <div
          ref={wrapperRef}
          data-prism-theme={theme}
          data-prism-mode={mode}
          data-prism-refraction={refraction}
          data-prism-reduced-motion={String(reducedMotion)}
          data-prism-reduced-transparency={String(reducedTransparency)}
          style={{ colorScheme: mode }}
          className={cn("prism-canvas", className)}
        >
          {includeOpticalFilters ? <PrismOpticalFilters /> : null}
          {children}
        </div>
      </PrismContext.Provider>
    );
  }

  return (
    <PrismContext.Provider value={contextValue}>
      {includeOpticalFilters ? <PrismOpticalFilters /> : null}
      {children}
    </PrismContext.Provider>
  );
}

/**
 * Alias for ergonomic naming in optical layouts.
 */
export const LightRigProvider = PrismProvider;

export function usePrism(): PrismContextValue {
  const ctx = React.useContext(PrismContext);
  if (!ctx) {
    return {
      theme: "liquid-glass",
      setTheme: () => {},
      mode: "dark",
      setMode: () => {},
      toggleMode: () => {},
      lightMode: "fixed",
      setLightMode: () => {},
      lightVector: DEFAULT_LIGHT_VECTOR,
      setLightVector: () => {},
      refraction: "subtle",
      setRefraction: () => {},
      sound: false,
      setSound: () => {},
      reducedMotion: false,
      setReducedMotion: () => {},
      reducedTransparency: false,
      setReducedTransparency: () => {},
      playSound: () => {},
    };
  }
  return ctx;
}
