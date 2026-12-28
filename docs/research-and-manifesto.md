# Prism UI — Research Synthesis & Architectural Manifesto

> **Prism UI** is an open-source React 19 + Tailwind CSS v4 component library grounded in **Optical Glass, Pointer-Reactive Lighting & Tactile Architectural Materials**. One unified accessible component API transforms smoothly across 5 physical surface archetypes (`liquid-glass`, `acrylic`, `ceramic`, `anodized`, `obsidian`) × Light & Dark modes.

---

## 1. External Research & Reference Synthesis

Before writing any code, we studied real-world optical UI systems, physical material optics, lighting math, accessibility standards, and bilingual Vietnamese/Latin typography:

### 1.1 Apple Liquid Glass & visionOS Optical Refraction
- **Beyond flat blur:** Standard `backdrop-filter: blur()` creates uniform frosting without lens curvature or rim optics. Real optical glass exhibits three distinct layers:
  1. **Translucent body diffusion** (`backdrop-filter: blur() saturate() brightness()`), calibrated so background hues enrich the panel without overpowering foreground text.
  2. **Curved-edge refraction & chromatic dispersion:** Using an optional lightweight SVG `<filter>` pipeline (`<feTurbulence>` + `<feGaussianBlur>` + `<feDisplacementMap>` with subtle RGB dispersion when `refraction="vivid"`), strictly scoped to optical showcase/lens layers and backed by a clean `backdrop-filter` fallback across Safari/Firefox and when `prefers-reduced-transparency` or `refraction="off"` is active.
  3. **Directional specular rim highlights:** Physical glass catches overhead and pointer-side light along its chamfered perimeter. Using a masked `1px` specular gradient border driven by `--prism-light-x` / `--prism-light-y` plus an inset top highlight (`inset 0 1px 0`) creates authentic glass thickness at 60fps.

### 1.2 Linear, Raycast, Arc & Stripe Precision Depth
- **Sub-surface dark foundations:** Never use flat `#000000` for architectural dark surfaces. Deep slate-obsidian bases (`#07090e` / `#0b0e15`) give specular hairlines room to glow cleanly.
- **Multi-layered physical elevation:** Combine three shadow roles:
  1. Broad ambient occlusion shadow (soft, low opacity, large blur radius).
  2. Tight contact shadow (crisp, small spread, anchors the component).
  3. Hairline specular top edge + recessed inner bottom lip (`inset 0 1px 0`, `inset 0 -1px 0`).
- **Hairline borders over heavy strokes:** `1px` translucent borders (`color-mix` / alpha-blended highlights) preserve visual calm and elevate content hierarchy.

### 1.3 Japanese Matte Ceramic & Tactile Architectural Surfaces
- **Warm tactile sculpting without dated neumorphism:** Early neumorphism failed contrast and looked muddy because it lacked structural hairline boundaries. Prism UI's `ceramic` theme pairs warm porcelain/stone glaze tones (`#f5f2eb` Light / `#1c1b19` Dark) with subtle micro-grain, crisp low-contrast structural rim lines, and soft multi-tier elevation shadows that feel warm and handcrafted.

### 1.4 Anisotropic Brushed Aluminum (`anodized`)
- **Directional metallic sheen:** Brushed anodized aluminum scatters specular light perpendicular to micro-grooves. Layering a subtle repeating directional micro-grain gradient with a pointer-reactive radial/conic specular sheen (`mix-blend-mode: screen` / `soft-light`) reproduces precision CNC hardware feel without heavy WebGL overhead.

### 1.5 WCAG 2.2 Contrast on Translucent Surfaces
- **Contrast floor guarantee:** Blur alone never guarantees WCAG AA (4.5:1 for normal text, 3:1 for large text and UI controls). Every Prism UI material maintains a calibrated semi-opaque tint floor (`rgba` / `oklch` alpha tuned per light/dark mode) so foreground typography passes ≥ 4.5:1 contrast even over vivid ambient mesh backgrounds.
- **Reduced transparency & reduced motion:** Every translucent surface honors `@media (prefers-reduced-transparency: reduce)` with an opaque high-contrast fallback, and every spring/light animation honors `prefers-reduced-motion: reduce` and `<PrismProvider reducedMotion>`.

### 1.6 Modern Bilingual EN / VI Typography
- **Vietnamese stacked diacritics (e.g., `ế`, `ệ`, `ổ`, `ữ`, `ậ`, `ừ`):** Tight display line-heights (`leading-none`) clip Vietnamese diacritic stacks.
- **Font pairing chosen for Prism UI:**
  - **Display & UI Sans:** `"Plus Jakarta Sans"`, `"Be Vietnam Pro"`, `"Inter"`, system-ui — geometric clarity, open apertures, and natively engineered Vietnamese diacritic kerning & vertical metrics.
  - **Monospace:** `"JetBrains Mono"`, ui-monospace — crisp tabular numerals (`font-variant-numeric: tabular-nums`) for metrics, prices, light coordinates, and code snippets.
  - **Line-height discipline:** Minimum `1.22` for display headings and `1.5–1.6` for body copy; `font-weight: 500` minimum for small labels sitting on glass so letterforms never wash out.

---

## 2. Original Design System Manifesto (`prism-ui`)

1. **Five Materials, One Semantic Contract:** Every component reads `--prism-*` tokens (`--prism-bg`, `--prism-surface`, `--prism-surface-elevated`, `--prism-fg`, `--prism-muted`, `--prism-border`, `--prism-specular`, `--prism-accent`, `--prism-blur`, `--prism-shadow-sm/md/lg`, `--prism-radius-*`). Switching `data-prism-theme` transforms the physical materiality without changing component props or breaking layout geometry.
2. **Global Pointer-Reactive Light Rig (`<PrismProvider>` + `<LightRig>`):**
   - Tracks pointer coordinates via a single `requestAnimationFrame`-throttled listener and automatically pauses when `document.hidden` is true or when `lightMode="fixed"` / `reducedMotion` is active.
   - Emits normalized `--prism-light-x`, `--prism-light-y`, `--prism-light-angle`, and `--prism-light-intensity` CSS variables, supporting both global root mode (`target="root"`) and scoped preview canvases (`target="self"`).
   - Ambient mode gently orbits a calm virtual skylight so surfaces stay subtly alive even on touch devices.
3. **Zero-Asset Tactile Acoustics:**
   - Optional SSR-safe Web Audio API synthesizer (`playPrismSound`) generating subtle glass chimes, ceramic taps, anodized clicks, and soft harmonic confirmations — muted by default, zero external audio files.
4. **Accessible Foundation First:**
   - Interactive primitives built on `@base-ui/react` with proper keyboard navigation, ARIA roles, focus rings (`>= 3:1` contrast), and clean spring physics.
5. **AI-Native Dual Distribution:**
   - Install as a standalone npm package (`prism-ui` + `prism-ui/styles.css` + `prism-ui/icons`) **or** copy source directly via shadcn-compatible Registry JSON (`/r/*.json`) and `@prism-ui/cli`, backed by `llms.txt`, a zero-dependency stdio MCP server, and modular `prism-*` AI Skills.
