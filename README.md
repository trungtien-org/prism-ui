<div align="center">

# Prism UI

### Optical Glass, Pointer-Reactive Lighting & 5 Physical Architectural Materials for shadcn, React 19 & Tailwind CSS v4

[![Version](https://img.shields.io/badge/version-v2.4.0-0ea5e9?style=flat-square)](./CHANGELOG.md)
[![CI](https://github.com/trungtien-org/prism-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/trungtien-org/prism-ui/actions/workflows/ci.yml)
[![Deploy Docs](https://github.com/trungtien-org/prism-ui/actions/workflows/pages.yml/badge.svg)](https://trungtien-org.github.io/prism-ui/)
[![Registry](https://img.shields.io/badge/shadcn_registry-118_items-6366f1?style=flat-square)](https://trungtien-org.github.io/prism-ui/r/registry.json)
[![Icons](https://img.shields.io/badge/geometric_icons-76_SVGs-8b5cf6?style=flat-square)](https://trungtien-org.github.io/prism-ui/icons)
[![React 19](https://img.shields.io/badge/React-19-0ea5e9?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![WCAG AA](https://img.shields.io/badge/WCAG_2.1_AA-10%2F10_verified-10b981?style=flat-square)](#accessibility--performance-benchmarks)
[![License: MIT](https://img.shields.io/badge/license-MIT-10b981?style=flat-square)](./LICENSE)

<p>
  <strong>118 free, MIT-licensed shadcn-ready registry items</strong> (3 foundation kits · 73 UI primitives · 42 optical &amp; app blocks) switching seamlessly across <strong>Liquid Glass</strong>, <strong>Frosted Acrylic</strong>, <strong>Japanese Ceramic</strong>, <strong>CNC Anodized Aluminum</strong>, and <strong>Volcanic Obsidian</strong> — built on a neutral studio optical lighting workbench with a pure-CSS Light Rig (zero WebGL2 overhead), audited WCAG 2.1 AA contrast across all 10 material × mode combinations, 76 geometric SVG icons, static HTTP-200 route entrypoints, a standalone CLI + stdio MCP server, and 10 modular AI skills.
</p>

**[Live Studio (EN / VI)](https://trungtien-org.github.io/prism-ui/)** ·
**[Components (73)](https://trungtien-org.github.io/prism-ui/components)** ·
**[Blocks (42)](https://trungtien-org.github.io/prism-ui/blocks)** ·
**[Labs (3)](https://trungtien-org.github.io/prism-ui/studios)** ·
**[Templates (3)](https://trungtien-org.github.io/prism-ui/templates)** ·
**[Icons (76)](https://trungtien-org.github.io/prism-ui/icons)** ·
**[CLI &amp; MCP](https://trungtien-org.github.io/prism-ui/skills)** ·
**[Releases](https://trungtien-org.github.io/prism-ui/releases)** ·
**[Registry JSON](https://trungtien-org.github.io/prism-ui/r/registry.json)** ·
**[llms.txt](https://trungtien-org.github.io/prism-ui/llms.txt)** ·
**[Competitor Study](./docs/competitor-study.md)**

</div>

---

## Visual Showcase (`v2.4.0`)

Every screenshot below is captured directly from the live `v2.4.0` production build via headless Chromium (`1440×900`, `2x` supersampled):

### 1. Liquid Glass (Dark) — Restrained Optical Meniscus, 1-Row Material Switcher & `CopyField`
![Prism UI v2.4.0 Liquid Glass Dark Hero](./docs/screenshots/hero-liquid-glass-dark.png)

### 2. Five Physical Architectural Materials (`01–05`) — Scoped Native Lighting Studios (`<PrismProvider target="self">`)
![Prism UI v2.4.0 Five Physical Materials Row](./docs/screenshots/materials-five-row.png)

### 3. New in `v2.4.0` — 12 Optical Micro-Components Bento
![Prism UI v2.4.0 12 Optical Micro-Components Bento](./docs/screenshots/micro-bento-v24.png)

### 4. Exclusive Materials — Japanese Matte Ceramic (Light · Vietnamese) & CNC Anodized Aluminum (Light)
<table>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/ceramic-light-vi.png" alt="Prism UI v2.4.0 Japanese Ceramic Light Vietnamese" />
      <p align="center"><sub><strong>03 Ceramic (Light · VI)</strong> — 100% opaque glazed porcelain, sculpted shadows &amp; diacritic-safe Vietnamese typography</sub></p>
    </td>
    <td width="50%">
      <img src="./docs/screenshots/anodized-light-cnc.png" alt="Prism UI v2.4.0 CNC Anodized Aluminum Light" />
      <p align="center"><sub><strong>04 Anodized (Light)</strong> — 100% opaque CNC brushed aluminum with refined triple-band liquid-metal anisotropic sheen</sub></p>
    </td>
  </tr>
</table>

### 5. Dedicated `/docs/:slug` API Pages, Interactive Studios & Full-App Templates
<table>
  <tr>
    <td width="33.3%">
      <img src="./docs/screenshots/docs-segmented-control.png" alt="Prism UI v2.4.0 /docs/segmented-control API Detail Page" />
      <p align="center"><sub><strong>/docs/segmented-control</strong> — Live GPU sliding-pill preview, CopyField CLI, OpticalCallout &amp; Props API</sub></p>
    </td>
    <td width="33.3%">
      <img src="./docs/screenshots/studios-ceramic-light-vi.png" alt="Prism UI v2.4.0 Interactive Optical Studios" />
      <p align="center"><sub><strong>/studios (VI)</strong> — Crisp active tabs, Light Rig sliding pills, Refraction Lens &amp; Token Exporter</sub></p>
    </td>
    <td width="33.3%">
      <img src="./docs/screenshots/templates-obsidian-dark.png" alt="Prism UI v2.4.0 Full-App Obsidian Dark Template" />
      <p align="center"><sub><strong>/templates (Obsidian)</strong> — Fintech Wealth right-aligned tabular numbers, OpticalMeter &amp; OpticalSparkline</sub></p>
    </td>
  </tr>
</table>

---

## Five Physical Materials × `<PrismProvider>` & `<LightRigProvider>`

Switch materials globally on `<html>` (`target="root"`) or isolate multiple materials side-by-side (`target="self"`) via `data-prism-theme` and `data-prism-mode`. All 113 registry items read the same `--prism-*` semantic tokens — zero prop changes required.

| # | Material | `data-prism-theme` | Exclusive? | Backdrop Optics | Card / Button Radius | Physical & Optical Signature |
|---|---|---|:-:|---|---:|---|
| **01** | **Liquid Glass** | `liquid-glass` | — | `blur(28px) saturate(215%)` | `26px` / `pill` | visionOS refractive crystal, crisp `1px` prismatic meniscus rim, curved-dome catchlight, opposing TIR bounce, optional SVG `feDisplacementMap` |
| **02** | **Acrylic** | `acrylic` | — | `blur(18px) saturate(148%)` | `14px` / `10px` | Milky frosted PMMA slab with fine micro-noise luminance scattering & uniform 4-sided laser-cut edges |
| **03** | **Ceramic** | `ceramic` | **Exclusive** | `0px` *(100% opaque)* | `20px` / `16px` | Japanese matte glazed porcelain & Kuro-Raku stoneware, warm sculpted elevation, press-into-clay button physics |
| **04** | **Anodized** | `anodized` | **Exclusive** | `0px` *(100% opaque)* | `8px` / `6px` | CNC brushed aluminum/titanium with horizontal micro-grooves, triple-band liquid-metal anisotropic sheen & milled bevels |
| **05** | **Obsidian** | `obsidian` | **Exclusive** | `blur(10px) saturate(110%)` | `12px` / `8px` | Volcanic piano black (`#050507`) & alabaster monochrome with razor `1px` silver pointer spotlight hairline |

`<PrismProvider>` (also exported as `<LightRigProvider>`) manages:
- `theme` / `mode` (`light | dark`) and `target` (`root | self`)
- `lightMode` (`pointer | ambient | fixed`) updating `--prism-light-x`, `--prism-light-y`, `--prism-light-angle`, `--prism-light-intensity` on a single `requestAnimationFrame`-throttled loop that auto-pauses when `document.hidden` is true
- `refraction` (`off | subtle | vivid`) driving `<PrismOpticalFilters />` with safe cross-browser `backdrop-filter` fallback
- `sound` (muted by default, zero-asset SSR-safe Web Audio synthesizer for subtle glass/ceramic/metal tactile cues)
- Automatic OS `prefers-reduced-motion` and `prefers-reduced-transparency` listeners

---

## How Prism UI Compares (Honest Benchmark)

Full clean-room visual & architectural study available in [`docs/competitor-study.md`](./docs/competitor-study.md):

| Feature | **Prism UI (`v2.4.0`)** | Liquid Glass UI | Glassy UI | Mo Ui Kit | Gallium UI | Ti UI Library |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| **License / Cost** | **MIT · 100% Free** | MIT (Free) | MIT (Free) | `$99` (54 free / 643 paid) | Preview npm | Google Sign-in gated |
| **shadcn Registry Items** | **113 items** (70 UI + 40 blocks + 3 base) | ~22 components | 54 components | Figma + React kits | 42 components | Effects snippets |
| **Exclusive Physical Materials** | **5 materials** (incl. Ceramic, Anodized, Obsidian) | Glass only | Glass only | Pastel glass | Liquid metal only | Multi-style snippets |
| **Rendering Runtime** | **Pure CSS + rAF (0 WebGL · 60fps)** | WebGL2 required | CSS + Chromium SVG | CSS / Tailwind | WebGL2 required | CSS / GLSL / 3D |
| **WCAG 2.1 AA Audited** | **10/10 combos (`>= 5.49:1`)** | — | — | — | — | — |
| **AI-Native Tooling** | **Standalone CLI + Stdio MCP + 10 Skills + `llms.txt`** | `llms.txt` + skill | Docs | — | Docs | — |

---

## Quick Start

### Option 1 (Recommended — Works Immediately): shadcn Registry JSON

Install any of the **113 free registry items** directly into any React 19 + Tailwind CSS v4 + shadcn project. Every item declares full HTTPS URL `registryDependencies`, rewrites internal imports cleanly to `@/components/ui/prism/*` and `@/lib/prism/*`, includes external npm dependencies, and prepends `"use client";` for Next.js App Router:

```bash
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/spatial-dock.json
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/button.json
```

Import the generated material stylesheet in `src/index.css` (or `app/globals.css`):

```css
@import "tailwindcss";
@import "./styles/prism/index.css";
```

Wrap your app with `<PrismProvider>` (or `<LightRigProvider>`) and render any Prism component:

```tsx
import { PrismProvider } from "@/components/ui/prism/PrismProvider";
import { OpticalCard } from "@/components/ui/prism/OpticalCard";
import { Button } from "@/components/ui/prism/Button";

export function App() {
  return (
    <PrismProvider
      defaultTheme="liquid-glass"
      defaultMode="dark"
      defaultLightMode="pointer"
      defaultRefraction="subtle"
    >
      <main className="prism-canvas min-h-screen p-8">
        <OpticalCard tilt chromatic className="max-w-md space-y-4">
          <h1 className="prism-display text-2xl font-bold">Prism Optical Rig</h1>
          <p className="text-sm text-[var(--prism-fg-secondary)]">
            Switch seamlessly across Liquid Glass, Acrylic, Ceramic, Anodized, and Obsidian.
          </p>
          <Button variant="primary">Launch Workspace</Button>
        </OpticalCard>
      </main>
    </PrismProvider>
  );
}
```

### Option 2 — Scoped Packages (`@trungtien-org/prism-ui` & `@trungtien-org/prism-ui-cli`)

> **Distribution transparency:** `@trungtien-org/prism-ui` and `@trungtien-org/prism-ui-cli` (`v2.4.0`) are currently distributed via **GitHub / local tarball (`npm pack`)** and are **not yet published to npmjs.org**. Do **not** run unscoped `npm install prism-ui`, as that package name on npmjs.org belongs to an unrelated third-party project.

```bash
# Build & pack locally from a cloned repo:
git clone https://github.com/trungtien-org/prism-ui.git
cd prism-ui && npm install && npm run build

# Run the standalone CLI from any project directory (bundles offline r/*.json, llms.txt & 10 skills):
node /path/to/prism-ui/packages/cli/dist/index.js init
node /path/to/prism-ui/packages/cli/dist/index.js list
node /path/to/prism-ui/packages/cli/dist/index.js add prism-provider optical-card spatial-dock
node /path/to/prism-ui/packages/cli/dist/index.js skill list
node /path/to/prism-ui/packages/cli/dist/index.js skill add all --claude
```

---

## Complete Component & Block Catalog (113 Registry Items · 100% Live Docs)

Every single item below has a dedicated interactive API page at `https://trungtien-org.github.io/prism-ui/docs/<slug>` and a live shadcn JSON endpoint at `https://trungtien-org.github.io/prism-ui/r/<slug>.json`.

### Foundation Kits (3)
[`prism-styles`](https://trungtien-org.github.io/prism-ui/docs/prism-styles) · [`prism-provider`](https://trungtien-org.github.io/prism-ui/docs/prism-provider) · [`prism-icons`](https://trungtien-org.github.io/prism-ui/docs/prism-icons) *(76 geometric 1.65px-stroke SVGs — [browse all 76 icons](https://trungtien-org.github.io/prism-ui/icons))*

### Accessible Base UI Primitives on `@base-ui/react` (70)
- **Actions & Triggers (8):** [`button`](https://trungtien-org.github.io/prism-ui/docs/button) · [`icon-button`](https://trungtien-org.github.io/prism-ui/docs/icon-button) · [`action-button`](https://trungtien-org.github.io/prism-ui/docs/action-button) · [`hold-button`](https://trungtien-org.github.io/prism-ui/docs/hold-button) · [`toggle-group`](https://trungtien-org.github.io/prism-ui/docs/toggle-group) · [`segmented-control`](https://trungtien-org.github.io/prism-ui/docs/segmented-control) · [`slide-to-confirm`](https://trungtien-org.github.io/prism-ui/docs/slide-to-confirm) · [`kbd`](https://trungtien-org.github.io/prism-ui/docs/kbd)
- **Forms & Inputs (22):** [`input`](https://trungtien-org.github.io/prism-ui/docs/input) · [`textarea`](https://trungtien-org.github.io/prism-ui/docs/textarea) · [`label`](https://trungtien-org.github.io/prism-ui/docs/label) · [`form-field`](https://trungtien-org.github.io/prism-ui/docs/form-field) · [`input-group`](https://trungtien-org.github.io/prism-ui/docs/input-group) · [`number-stepper`](https://trungtien-org.github.io/prism-ui/docs/number-stepper) · [`copy-field`](https://trungtien-org.github.io/prism-ui/docs/copy-field) · [`inline-edit`](https://trungtien-org.github.io/prism-ui/docs/inline-edit) · [`rating`](https://trungtien-org.github.io/prism-ui/docs/rating) · [`otp-input`](https://trungtien-org.github.io/prism-ui/docs/otp-input) · [`secret-field`](https://trungtien-org.github.io/prism-ui/docs/secret-field) · [`tag-input`](https://trungtien-org.github.io/prism-ui/docs/tag-input) · [`checkbox`](https://trungtien-org.github.io/prism-ui/docs/checkbox) · [`radio-group`](https://trungtien-org.github.io/prism-ui/docs/radio-group) · [`switch`](https://trungtien-org.github.io/prism-ui/docs/switch) · [`ceramic-toggle`](https://trungtien-org.github.io/prism-ui/docs/ceramic-toggle) · [`slider`](https://trungtien-org.github.io/prism-ui/docs/slider) · [`select`](https://trungtien-org.github.io/prism-ui/docs/select) · [`combobox`](https://trungtien-org.github.io/prism-ui/docs/combobox) · [`calendar`](https://trungtien-org.github.io/prism-ui/docs/calendar) · [`date-picker`](https://trungtien-org.github.io/prism-ui/docs/date-picker) · [`file-dropzone`](https://trungtien-org.github.io/prism-ui/docs/file-dropzone)
- **Overlays, Dialogs & Menus (10):** [`dialog`](https://trungtien-org.github.io/prism-ui/docs/dialog) · [`alert-dialog`](https://trungtien-org.github.io/prism-ui/docs/alert-dialog) · [`sheet`](https://trungtien-org.github.io/prism-ui/docs/sheet) · [`drawer`](https://trungtien-org.github.io/prism-ui/docs/drawer) · [`popover`](https://trungtien-org.github.io/prism-ui/docs/popover) · [`hover-card`](https://trungtien-org.github.io/prism-ui/docs/hover-card) · [`tooltip`](https://trungtien-org.github.io/prism-ui/docs/tooltip) · [`dropdown-menu`](https://trungtien-org.github.io/prism-ui/docs/dropdown-menu) · [`context-menu`](https://trungtien-org.github.io/prism-ui/docs/context-menu) · [`command-palette`](https://trungtien-org.github.io/prism-ui/docs/command-palette)
- **Navigation & Layout (9):** [`card`](https://trungtien-org.github.io/prism-ui/docs/card) · [`tabs`](https://trungtien-org.github.io/prism-ui/docs/tabs) · [`accordion`](https://trungtien-org.github.io/prism-ui/docs/accordion) · [`collapsible`](https://trungtien-org.github.io/prism-ui/docs/collapsible) · [`breadcrumb`](https://trungtien-org.github.io/prism-ui/docs/breadcrumb) · [`pagination`](https://trungtien-org.github.io/prism-ui/docs/pagination) · [`separator`](https://trungtien-org.github.io/prism-ui/docs/separator) · [`scroll-area`](https://trungtien-org.github.io/prism-ui/docs/scroll-area) · [`resizable`](https://trungtien-org.github.io/prism-ui/docs/resizable)
- **Feedback, Status & Data Display (21):** [`alert`](https://trungtien-org.github.io/prism-ui/docs/alert) · [`callout`](https://trungtien-org.github.io/prism-ui/docs/callout) · [`announcement-bar`](https://trungtien-org.github.io/prism-ui/docs/announcement-bar) · [`toast`](https://trungtien-org.github.io/prism-ui/docs/toast) · [`badge`](https://trungtien-org.github.io/prism-ui/docs/badge) · [`status-dot`](https://trungtien-org.github.io/prism-ui/docs/status-dot) · [`avatar`](https://trungtien-org.github.io/prism-ui/docs/avatar) · [`avatar-group`](https://trungtien-org.github.io/prism-ui/docs/avatar-group) · [`progress`](https://trungtien-org.github.io/prism-ui/docs/progress) · [`liquid-progress-bar`](https://trungtien-org.github.io/prism-ui/docs/liquid-progress-bar) · [`meter`](https://trungtien-org.github.io/prism-ui/docs/meter) · [`sparkline`](https://trungtien-org.github.io/prism-ui/docs/sparkline) · [`spinner`](https://trungtien-org.github.io/prism-ui/docs/spinner) · [`skeleton`](https://trungtien-org.github.io/prism-ui/docs/skeleton) · [`animated-number`](https://trungtien-org.github.io/prism-ui/docs/animated-number) · [`countdown`](https://trungtien-org.github.io/prism-ui/docs/countdown) · [`stat-metric`](https://trungtien-org.github.io/prism-ui/docs/stat-metric) · [`table`](https://trungtien-org.github.io/prism-ui/docs/table) · [`code-block`](https://trungtien-org.github.io/prism-ui/docs/code-block) · [`carousel`](https://trungtien-org.github.io/prism-ui/docs/carousel) · [`empty-state`](https://trungtien-org.github.io/prism-ui/docs/empty-state)

### Optical, Spatial & Commercial App Blocks (40)
- **Signature Optical & Spatial (15):** [`optical-card`](https://trungtien-org.github.io/prism-ui/docs/optical-card) · [`spatial-dock`](https://trungtien-org.github.io/prism-ui/docs/spatial-dock) · [`floating-command-orb`](https://trungtien-org.github.io/prism-ui/docs/floating-command-orb) · [`refraction-lens`](https://trungtien-org.github.io/prism-ui/docs/refraction-lens) · [`ambient-weather-glass`](https://trungtien-org.github.io/prism-ui/docs/ambient-weather-glass) · [`material-swatch-lab`](https://trungtien-org.github.io/prism-ui/docs/material-swatch-lab) · [`bento-spotlight-grid`](https://trungtien-org.github.io/prism-ui/docs/bento-spotlight-grid) · [`light-rig-control-bar`](https://trungtien-org.github.io/prism-ui/docs/light-rig-control-bar) · [`glass-metric-strip`](https://trungtien-org.github.io/prism-ui/docs/glass-metric-strip) · [`spatial-notification-stack`](https://trungtien-org.github.io/prism-ui/docs/spatial-notification-stack) · [`optical-media-player`](https://trungtien-org.github.io/prism-ui/docs/optical-media-player) · [`tactile-dial-control`](https://trungtien-org.github.io/prism-ui/docs/tactile-dial-control) · [`ai-prompt-console`](https://trungtien-org.github.io/prism-ui/docs/ai-prompt-console) · [`pricing-glass-matrix`](https://trungtien-org.github.io/prism-ui/docs/pricing-glass-matrix) · [`smart-device-tile`](https://trungtien-org.github.io/prism-ui/docs/smart-device-tile)
- **Data & Operations (7):** [`data-table`](https://trungtien-org.github.io/prism-ui/docs/data-table) · [`data-flow`](https://trungtien-org.github.io/prism-ui/docs/data-flow) · [`kanban-board`](https://trungtien-org.github.io/prism-ui/docs/kanban-board) · [`timeline`](https://trungtien-org.github.io/prism-ui/docs/timeline) · [`uptime-heatmap`](https://trungtien-org.github.io/prism-ui/docs/uptime-heatmap) · [`optical-chart`](https://trungtien-org.github.io/prism-ui/docs/optical-chart) · [`leaderboard`](https://trungtien-org.github.io/prism-ui/docs/leaderboard)
- **AI & Developer Surfaces (6):** [`ai-agent-card`](https://trungtien-org.github.io/prism-ui/docs/ai-agent-card) · [`execution-trace`](https://trungtien-org.github.io/prism-ui/docs/execution-trace) · [`full-chat`](https://trungtien-org.github.io/prism-ui/docs/full-chat) · [`prompt-library`](https://trungtien-org.github.io/prism-ui/docs/prompt-library) · [`glass-terminal`](https://trungtien-org.github.io/prism-ui/docs/glass-terminal) · [`notification-center`](https://trungtien-org.github.io/prism-ui/docs/notification-center)
- **Workspace & Productivity (9):** [`app-shell`](https://trungtien-org.github.io/prism-ui/docs/app-shell) · [`control-center`](https://trungtien-org.github.io/prism-ui/docs/control-center) · [`focus-timer`](https://trungtien-org.github.io/prism-ui/docs/focus-timer) · [`project-checklist`](https://trungtien-org.github.io/prism-ui/docs/project-checklist) · [`export-panel`](https://trungtien-org.github.io/prism-ui/docs/export-panel) · [`palette-picker`](https://trungtien-org.github.io/prism-ui/docs/palette-picker) · [`questionnaire`](https://trungtien-org.github.io/prism-ui/docs/questionnaire) · [`spatial-window`](https://trungtien-org.github.io/prism-ui/docs/spatial-window) · [`folder-deck`](https://trungtien-org.github.io/prism-ui/docs/folder-deck)
- **SaaS & Delight (3):** [`auth-card`](https://trungtien-org.github.io/prism-ui/docs/auth-card) · [`marketing-showcase`](https://trungtien-org.github.io/prism-ui/docs/marketing-showcase) · [`optical-404`](https://trungtien-org.github.io/prism-ui/docs/optical-404)

---

## AI-Native Ecosystem: CLI, Stdio MCP Server, 10 Skills & `llms.txt`

### Built-in Zero-Dependency Stdio MCP Server
`@trungtien-org/prism-ui-cli` bundles offline `r/*.json`, `llms.txt`, and all `10` skills inside `packages/cli/dist/assets/`, so it works from **any working directory** (`degraded: false`) in **Claude Code**, **Cursor**, **Antigravity**, **Codex**, or **Windsurf**:

```json
{
  "mcpServers": {
    "prism-ui": {
      "command": "node",
      "args": ["/path/to/prism-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}
```

- **8 MCP Tools:** `list_components`, `search_components`, `get_component`, `list_materials_and_tokens`, `get_optical_guide`, `generate_light_rig_spec`, `list_skills`, `get_skill`
- **3 MCP Resources:** `prism://llms.txt`, `prism://registry.json`, `prism://skills/SKILL.md`
- **Machine-Readable Catalog:** [`https://trungtien-org.github.io/prism-ui/llms.txt`](https://trungtien-org.github.io/prism-ui/llms.txt)

### 10 Modular `prism-*` AI Skills
| Skill | Kind | Purpose |
|---|:-:|---|
| `prism-optical-materials` | Executable (`audit-tokens.mjs`) | 5-material surface authoring & hardcoded color token auditor |
| `prism-light-rig` | Executable (`generate-light-rig.mjs`) | Calibrated `--prism-light-*` CSS vector & specular rim generator |
| `prism-wcag-glass` | Executable (`audit-contrast.mjs`) | Real alpha-composited WCAG 2.1 AA contrast auditor across all 10 combos |
| `prism-bilingual-typography` | Executable (`audit-diacritics.mjs`) | EN/VI typography pairing & diacritic-clipping / sub-11px font auditor |
| `prism-refraction-optics` | Playbook | Liquid Glass SVG `feDisplacementMap` refraction + Safari/Firefox fallbacks |
| `prism-spatial-layout` | Playbook | SpatialDock, BentoSpotlightGrid & zero-overflow 360px→1600px layouts |
| `prism-tactile-acoustics` | Playbook | Zero-asset SSR-safe Web Audio glass/ceramic/metal sound synthesis |
| `prism-ai-surfaces` | Playbook | FloatingCommandOrb, AiPromptConsole & CommandPalette UX states |
| `prism-registry-authoring` | Playbook | `@registry` JSDoc pragma authoring & dual distribution lockstep |
| `prism-mcp-integration` | Playbook | Multi-agent stdio MCP setup for Claude, Cursor, Antigravity & Codex |

---

## Accessibility & Performance Benchmarks

### Verified WCAG 2.1 AA Contrast Matrix (Measured by `npm run audit:contrast`)
Every material × Light/Dark pair is alpha-composited over its real `--prism-bg` canvas and mathematically asserted to pass `>= 4.5:1`:

| Material | Mode | `fg / surface` | `muted / surface` | `accent / surface` | `accent-fg / accent` | Status |
|---|---|---:|---:|---:|---:|:---:|
| **Liquid Glass** | Light | `16.83:1` | `8.08:1` | `6.06:1` | `6.70:1` | PASS AA |
| **Liquid Glass** | Dark | `17.85:1` | `9.42:1` | `8.80:1` | `8.80:1` | PASS AA |
| **Acrylic** | Light | `16.84:1` | `7.29:1` | `7.50:1` | `7.90:1` | PASS AA |
| **Acrylic** | Dark | `12.49:1` | `7.56:1` | `6.56:1` | `9.57:1` | PASS AA |
| **Ceramic** | Light | `15.70:1` | `7.29:1` | `6.02:1` | `6.33:1` | PASS AA |
| **Ceramic** | Dark | `12.14:1` | `6.67:1` | `5.49:1` | `7.33:1` | PASS AA |
| **Anodized** | Light | `14.70:1` | `7.31:1` | `5.78:1` | `7.33:1` | PASS AA |
| **Anodized** | Dark | `12.77:1` | `6.45:1` | `7.66:1` | `10.05:1` | PASS AA |
| **Obsidian** | Light | `20.12:1` | `7.50:1` | `18.32:1` | `18.32:1` | PASS AA |
| **Obsidian** | Dark | `19.25:1` | `6.99:1` | `15.55:1` | `16.35:1` | PASS AA |

### Runtime & Bundle Benchmarks
- **Initial Docs Entry Chunk:** `25.05 KB` (`9.37 KB` gzip) via `React.lazy` route splitting + Vite `manualChunks`
- **GPU & Animation Budget:** `0` WebGL2 contexts required; single rAF-throttled Light Rig auto-pauses on `document.hidden`; honors `prefers-reduced-motion` & `prefers-reduced-transparency`
- **Quality Gates (`npm test`):** `113/113` (100%) live showcase coverage, `113/113` registry integrity (`233` full-URL deps, `0` relative TS imports), `0` Vietnamese diacritic risks, `0` sub-11px fonts, `7/7` strict craft/a11y/responsive checkers (`0` issues across both `packages/ui/src` and `apps/web/src`), `0px` horizontal overflow and `>= 16px` mobile inputs across all 10 combos

---

## Local Development & Verification

```bash
git clone https://github.com/trungtien-org/prism-ui.git
cd prism-ui
npm install

# Run bilingual interactive docs locally
npm run dev

# Full quality verification pipeline
npm run typecheck && npm run build && npm test && npm run build:registry
```

### Contributing
Contributions are welcome! Please ensure any new component or block includes `@registry` JSDoc metadata, passes `npm run typecheck && npm test && npm run build:registry`, respects all 5 materials via `--prism-*` tokens, and preserves WCAG 2.1 AA contrast and diacritic-safe EN/VI typography.

---

## Sister Libraries in `trungtien-org`

Prism UI is part of the **`trungtien-org`** open-source React 19 + Tailwind CSS v4 + shadcn design system family — each engineered around a distinct physical or typographic craft:

| Library | Aesthetic & Craft Focus | Live Showcase | Repository |
|---|---|---|---|
| **Nibble UI** | Multi-era pixel art & retro tactile gaming UI (`113` registry items, `113` pixel SVGs) | [Live Docs](https://trungtien-org.github.io/nibble-ui/) | [`trungtien-org/nibble-ui`](https://github.com/trungtien-org/nibble-ui) |
| **Dial UI** | Tactile hardware, industrial design & analog synthesizer controls | [Live Docs](https://trungtien-org.github.io/dial-ui/) | [`trungtien-org/dial-ui`](https://github.com/trungtien-org/dial-ui) |
| **Folio UI** | Tactile print, paper craft & editorial publication systems | [Live Docs](https://trungtien-org.github.io/folio-ui/) | [`trungtien-org/folio-ui`](https://github.com/trungtien-org/folio-ui) |
| **Inkwell UI** | Hand-drawn ink, watercolor, drafting, woodblock & chalk art mediums | [Live Docs](https://trungtien-org.github.io/inkwell-ui/) | [`trungtien-org/inkwell-ui`](https://github.com/trungtien-org/inkwell-ui) |
| **Prism UI** *(this repo)* | Optical glass, pointer Light Rig & 5 physical architectural materials (`113` items) | [Live Docs](https://trungtien-org.github.io/prism-ui/) | [`trungtien-org/prism-ui`](https://github.com/trungtien-org/prism-ui) |
| **Forma UI** | Swiss graphic, Bauhaus, neo-brutal, high-density TUI & kinetic poster UI | [Live Docs](https://trungtien-org.github.io/forma-ui/) | [`trungtien-org/forma-ui`](https://github.com/trungtien-org/forma-ui) |
| **Gov UI** | Authoritative, WCAG 2.2 AA/AAA portals for universities & public services | [Live Docs](https://trungtien-org.github.io/gov-ui/) | [`trungtien-org/gov-ui`](https://github.com/trungtien-org/gov-ui) |

---

## License

[MIT](./LICENSE) © 2026 trungtien-org
