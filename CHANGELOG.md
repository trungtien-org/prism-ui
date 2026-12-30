# Changelog

All notable changes to **Prism UI** (`@trungtien-org/prism-ui` and `@trungtien-org/prism-ui-cli`) are documented in this file.

## [2.4.0] - 2026-12-30

### 12 New Optical Micro-Components (113 Total Registry Items)
- Added 12 zero-bloat optical micro-components (`3 base + 70 UI + 40 blocks`) across all 5 physical materials × Light/Dark with full ARIA/keyboard support, reduced-motion safety, and live bilingual EN/VI demos:
  - `OpticalSegmentedControl` (`segmented-control`): GPU transform-only sliding pill, roving tabindex, concentric radius.
  - `NumberStepper` (`number-stepper`): long-press repeat, `tabular-nums` readout, spinbutton keyboard navigation.
  - `StatusDot` (`status-dot`): 5 presence tones with reduced-motion-safe pulse halo.
  - `OpticalCallout` (`callout`): single-border architectural callout with semantic stripe, optional action, and dismissal.
  - `CopyField` (`copy-field`): single-border monospace copy field with right-edge scroll fade and `aria-live` feedback.
  - `InlineEdit` (`inline-edit`): zero-layout-shift inline editing with Enter save, Escape cancel, and focus restoration.
  - `AvatarGroup` (`avatar-group`): overlapping avatar stack with concentric cutout rings and interactive `+N` overflow.
  - `PrismRating` (`rating`): keyboard radiogroup star rating with pointer-only hover preview and read-only mode.
  - `OpticalSparkline` (`sparkline`): zero-dependency smooth SVG sparkline with pointer/keyboard scrubbing.
  - `OpticalMeter` (`meter`): 3-zone capacity meter (`Optimal / Elevated / Critical`) with GPU `scaleX` fill and segmented ticks.
  - `SlideToConfirm` (`slide-to-confirm`): 1:1 pointer-capture confirmation slider with velocity commit threshold and keyboard fallback.
  - `EmptyState` (`empty-state`): calm `role="status"` empty state pedestal with primary/secondary actions.

### Craft, Tactile Physics, Accessibility & Showcase Overhaul
- Fixed invisible active tab indicator in `Tabs.tsx` (`@base-ui/react` v1 uses `data-active` / `aria-selected="true"` instead of `data-selected`).
- Refined all 5 material CSS themes: toned down `Anodized` specular highlight glare and `Liquid Glass` dark ambient orbs, boosted `Obsidian` dark elevated tab contrast, added concentric inner radius tokens (`--prism-inset-pad`, `--prism-radius-inner`, `--prism-radius-inner-sm`), native `color-scheme`, `[data-prism-switching="true"]` transition-storm guard, and `.prism-well` to cap border nesting at `<= 2` layers.
- Replaced hover hit-target lift (`-1px`) with hover-media-gated border shifts and 3-tier tactile press scales (`0.97` button, `0.94` chip/stepper, `0.90` drag handle, `1.0` link/tab/ghost).
- Added `.prism-touch-target` (`44×44px` on coarse pointers), `16px` mobile inputs (`text-base sm:text-sm`), `100svh`/`100dvh` + `overflow-x: clip` in `apps/web/src/index.css`, and zero-FOUC inline theme boot script in `apps/web/index.html`.
- Fixed baseline warnings: explicit `width`/`height` + semantic tokens in `Avatar.tsx`, top-aligned dot in `Badge.tsx`, and clean `fine-stroke` copy.
- Upgraded `LightRigControlBar`, `MaterialSwatchLab`, `HomePage`, `Navbar`, `ShowcaseCard`, `ShowcaseCatalog`, `ComponentDetailPage`, `StudiosPage`, `TemplatesPage`, `IconsPage`, `EcosystemPage`, and `ReleasesPage` to adopt the new micro-components and eliminate 4+1 wrapping chips & truncated install pills.
- Upgraded `scripts/build-registry.mjs` `inferRegistryDeps()` with `fileBaseName -> pragma.name` mapping for exact full-URL dependency resolution.

## [2.3.0] - 2026-12-29

### Direct Competitor Study & Optical Realism Polish
- Published direct visual & architectural benchmark study in [`docs/competitor-study.md`](./docs/competitor-study.md) covering `Liquid Glass UI`, `Glassy UI`, `Mo Ui Kit`, `ABM UI`, `Ti UI Library`, and `Gallium UI` (100% clean-room analysis, zero copied code/assets).
- **Liquid Glass Optical Meniscus:** Refined curved-edge specular rim (`1px` crisp multi-stop dispersion meniscus), added soft opposing Total Internal Reflection (TIR) inner rim bounce, curved-dome catchlight, and glossy pill meniscus highlights on `.prism-btn-primary` / `.prism-btn-glass` while maintaining 10/10 WCAG 2.1 AA (`>= 4.5:1`) and 60fps pure-CSS performance.
- **Acrylic Frost Purity (Ti UI–inspired):** Upgraded PMMA backdrop optics to `blur(18px) saturate(148%)` with silkier luminance scattering and cleaner pastel-light atmospheric framing.
- **Anodized CNC Liquid-Metal Luster (Gallium-inspired):** Upgraded machined aluminum surfaces with finer horizontal CNC micro-grooves, triple-band anisotropic specular reflection tracking `--prism-light-x` / `--prism-light-angle`, and milled metallic button bevels (zero WebGL overhead).

### Hero & Material Lab Interactive UX + Flagship Documentation
- Upgraded Hero stage with an optical refraction reference grid & sweeping caustic ribbon behind `OpticalCard`, an instant 1-click **5-Material Stage Switcher** inside the Hero, and a 4-metric value-prop proof strip (`101+ Free shadcn items`, `3 Exclusive materials`, `10/10 WCAG 2.1 AA`, `60fps · 0 WebGL`).
- Highlighted the 3 exclusive materials (`Ceramic`, `Anodized`, `Obsidian`) in `MaterialSwatchLab` with `Exclusive` / `Độc quyền` markers.
- Rewrote root [`README.md`](./README.md) and package READMEs (`packages/ui/README.md`, `packages/cli/README.md`) to open-source flagship standard with fresh `v2.3.0` Playwright-verified screenshots, full 101-item linked catalog, honest competitive comparison, AI-Native CLI/MCP/Skills guide, benchmarks, and the `trungtien-org` Sister Libraries directory.

## [2.2.0] - 2026-12-29

### Distribution, Registry & Standalone CLI
- Migrated package names to `@trungtien-org/prism-ui` (`packages/ui`) and `@trungtien-org/prism-ui-cli` (`packages/cli`) and synchronized version `2.2.0` across all workspaces, docs, `llms.txt`, and `CHANGELOG.md`.
- Removed unsafe unscoped `npm install prism-ui` commands from Hero, Docs, README, `llms.txt`, and Skills; promoted `npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/<slug>.json` as the #1 ready-to-use install path with honest GitHub/tarball notes for the scoped packages.
- Upgraded `scripts/build-registry.mjs`:
  - Emits 100% full-URL `registryDependencies` (`https://trungtien-org.github.io/prism-ui/r/<dep>.json`).
  - Rewrites all internal relative imports to clean shadcn aliases (`@/components/ui/prism/*`, `@/lib/prism/*`) with `0` relative TS imports remaining.
  - Auto-detects external npm `dependencies` (`@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge`) and prepends `"use client";` to interactive TSX files for Next.js App Router compatibility.
  - Emits `sitemap.xml`, `robots.txt`, and auto-extracted `component-props.json` for `/docs/:slug`.
- Bundled offline `r/*.json`, `llms.txt`, and `skills/` into `packages/cli/dist/assets/` so CLI and stdio MCP run 100% standalone outside the monorepo.

### Docs Site, SPA Router, SEO & Performance
- Added History SPA Router (`apps/web/src/lib/router.tsx`) with URL query sync (`?theme&mode&lang`), browser Back/Forward support, per-route `<title>`, and GitHub Pages `404.html` redirect support.
- Added dedicated routes: `/docs/:slug` (101 live API & props pages), `/icons` (76 searchable icons with click-to-copy), `/skills`, `/releases`, and `Optical404` recovery screen.
- Added `React.lazy` code splitting + Vite `manualChunks` (reducing initial entry bundle from 895 KB to 25 KB).
- Added `favicon.svg`, `og.png`, OpenGraph/Twitter meta tags, `canonical`, `robots.txt`, and `sitemap.xml`.

### Accessibility, Typography, Materials & Quality
- Mathematically verified WCAG 2.1 AA contrast (`>= 4.5:1`) across all 10 material × mode combinations (upgraded Anodized Light accent to `#0c5e73` and Ceramic Light accent to `#a23f1d`).
- Added OS `prefers-reduced-transparency` listener alongside `prefers-reduced-motion` in `<PrismProvider>`.
- Fixed mobile 390px horizontal overflow across all 5 materials × Light/Dark (`0px` overflow) and fixed phantom top spacing in `OpticalCard`.
- Fixed Vietnamese display heading `line-height` (`>= 1.18–1.22`), removed all sub-11px fonts (`8–10px`), and completed VI localization across pages & demos.
- Deepened material identity: Gallium-inspired anisotropic Anodized sheen, Ti UI frosted Acrylic diffusion, material-native `FloatingCommandOrb` & `LiquidProgressBar`, and high-contrast `CeramicToggle` / `Switch` thumbs on Obsidian Dark.
- Passed all 5 Knowns UI Skills checkers (`surface-theming`, `alignment`, `accessibility`, `data-presentation`, `motion-choreography`) and added `verify-registry-integrity.mjs`, real WCAG contrast audit, diacritics audit, expanded Vitest a11y/coverage tests, and standalone out-of-repo CLI/MCP tests to `npm test` and CI.

## [2.1.0] - 2026-12-29
- Overhauled 5 physical architectural materials (`liquid-glass`, `acrylic`, `ceramic`, `anodized`, `obsidian`) with isolated native studio stages in `MaterialSwatchLab`.

## [2.0.0] - 2026-12-28
- Expanded catalog to 101 registry items (58 Base UI, 40 optical & commercial blocks, 3 foundation kits) and 76 geometric icons with 100% live showcase coverage verification.

## [1.0.0] - 2026-12-28
- Initial release with rAF 60fps Light Rig, SVG refraction filters, Web Audio acoustics, CLI, stdio MCP server, and 10 modular AI skills.
