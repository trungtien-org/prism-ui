# Prism UI

[![CI](https://github.com/trungtien-org/prism-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/trungtien-org/prism-ui/actions/workflows/ci.yml)
[![Deploy Docs](https://github.com/trungtien-org/prism-ui/actions/workflows/pages.yml/badge.svg)](https://trungtien-org.github.io/prism-ui/)
[![Version](https://img.shields.io/badge/version-2.2.0-0ea5e9)](./CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-10b981)](./LICENSE)

> **Free & Open-Source Liquid Glass + 4 Architectural Materials for shadcn, React 19 & Tailwind CSS v4.**
>
> **101+ free shadcn-ready registry items** (nearly 5× larger than 21-component kits and 100% MIT open-source vs $99 kits) switching seamlessly across **Liquid Glass**, **Frosted Acrylic**, and **3 exclusive physical materials nobody else builds** — **Japanese Ceramic**, **CNC Anodized Aluminum**, and **Volcanic Obsidian** — powered by a 60fps pointer Light Rig, mathematically verified WCAG 2.2 AA contrast across all 10 material × mode combinations, 76 geometric icons, a standalone CLI + stdio MCP server, and 10 modular AI Skills.

🌐 **Live Bilingual Docs (EN / VI):** [https://trungtien-org.github.io/prism-ui/](https://trungtien-org.github.io/prism-ui/)  
📋 **Changelog:** [CHANGELOG.md](./CHANGELOG.md) · [Live Releases](https://trungtien-org.github.io/prism-ui/releases)  
📖 **Design Manifesto & Research:** [docs/research-and-manifesto.md](./docs/research-and-manifesto.md)  
🤖 **LLMs Catalog:** [apps/web/public/llms.txt](./apps/web/public/llms.txt)

---

## Showcase (v2.2)

### Liquid Glass (Dark) — visionOS Optical Crystal & Pointer-Reactive Light Rig
![Prism UI Liquid Glass Dark Showcase](./docs/screenshots/hero-liquid-glass-dark.png)

### Japanese Matte Ceramic (Light · Vietnamese) — 100% Opaque Glazed Porcelain & Diacritic-Safe Typography
![Prism UI Ceramic Light Vietnamese Showcase](./docs/screenshots/studios-ceramic-light-vi.png)

### Volcanic Obsidian (Dark) — Monochrome Piano Black & 1px Silver Spotlight Hairline
![Prism UI Obsidian Dark Showcase](./docs/screenshots/templates-obsidian-dark.png)

---

## Five Physical Architectural Materials

Switch globally or inside isolated preview canvases (`<PrismProvider target="self">`) via `data-prism-theme` and `data-prism-mode`:

| Material | `data-prism-theme` | Blur | Card Radius | Button Radius | Optical Signature |
|---|---|---:|---:|---:|---|
| **Liquid Glass** | `liquid-glass` | `28px` | `26px` | `9999px` (pill) | visionOS refractive crystal, chromatic specular rim, optional SVG `feDisplacementMap` refraction |
| **Acrylic** | `acrylic` | `16px` | `14px` | `10px` | Frosted PMMA mica slab with micro-noise diffusion & uniform 4-sided laser-cut edges |
| **Ceramic** *(exclusive)* | `ceramic` | `0px` (100% opaque) | `20px` | `16px` | Japanese matte glazed stoneware with warm sculpted elevation & terracotta/celadon glazes |
| **Anodized** *(exclusive)* | `anodized` | `0px` (100% opaque) | `8px` | `6px` | CNC brushed titanium/aluminum with horizontal grain & liquid-metal anisotropic sheen |
| **Obsidian** *(exclusive)* | `obsidian` | `10px` | `12px` | `8px` | Volcanic piano black (`#050507`) with razor 1px white-silver pointer spotlight hairline |

All **10 material × Light/Dark combinations** are verified mathematically to pass **WCAG 2.1 AA (`>= 4.5:1`, minimum `5.49:1`)** in `npm test`.

---

## Quick Start

### Option 1 (Recommended — Works Immediately): shadcn Registry JSON

Install any of the **101 free registry items** directly into any React 19 + Tailwind CSS v4 + shadcn project. Every item uses full HTTPS URL `registryDependencies` and rewrites imports cleanly to `@/components/ui/prism/*` and `@/lib/prism/*`:

```bash
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/spatial-dock.json
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/button.json
```

Import the generated material stylesheet in `src/index.css`:

```css
@import "tailwindcss";
@import "./styles/prism/index.css";
```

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
        <OpticalCard tilt chromatic>
          <Button variant="primary">Launch Optical Rig</Button>
        </OpticalCard>
      </main>
    </PrismProvider>
  );
}
```

### Option 2 — Scoped Packages (`@trungtien-org/prism-ui` & `@trungtien-org/prism-ui-cli`)

> **Distribution note:** `@trungtien-org/prism-ui` and `@trungtien-org/prism-ui-cli` (`v2.2.0`) are currently distributed via GitHub / local tarball (`npm pack`) and are **not yet published to npmjs.org**. Do not run unscoped `npm install prism-ui`, as that package name belongs to an unrelated third-party author.

The CLI bundles offline `r/*.json`, `llms.txt`, and all `10` modular skills inside `packages/cli/dist/assets/`, so it runs 100% standalone from any directory:

```bash
# From a cloned repo or local tarball:
prism-ui init
prism-ui list
prism-ui add prism-provider optical-card spatial-dock
prism-ui skill list
prism-ui skill add all --claude
prism-ui mcp
```

---

## AI-Native Ecosystem: Built-in Stdio MCP Server & Modular Skills

### Built-in Zero-Dependency Stdio MCP Server
Connect Prism UI directly to **Claude Code**, **Cursor**, **Antigravity**, **Codex**, or **Windsurf**:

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

### 10 Modular `prism-*` AI Skills
Includes **4 executable audit/generator scripts** (`prism-optical-materials`, `prism-light-rig`, `prism-wcag-glass`, `prism-bilingual-typography`) and **6 optical playbooks** (`prism-refraction-optics`, `prism-spatial-layout`, `prism-tactile-acoustics`, `prism-ai-surfaces`, `prism-registry-authoring`, `prism-mcp-integration`).

---

## Component & Block Inventory (101 Registry Items · 100% Live Showcase)

- **3 Foundation Items:** `prism-styles`, `prism-provider`, `prism-icons`
- **58 Accessible Base Primitives (`@base-ui/react`):** `Button`, `IconButton`, `ActionButton`, `HoldButton`, `Badge`, `Card`, `Input`, `Textarea`, `Label`, `FormField` (`PasswordInput`, `SearchInput`, `NumberInput`), `InputGroup`, `OtpInput`, `SecretField`, `TagInput`, `Switch`, `CeramicToggle`, `Checkbox`, `RadioGroup`, `ToggleGroup`, `Slider`, `Select`, `Combobox`, `Calendar`, `DatePicker`, `Tabs`, `Collapsible`, `Dialog`, `AlertDialog`, `Sheet`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `DropdownMenu`, `ContextMenu`, `Accordion`, `Alert`, `AnnouncementBar`, `Progress`, `LiquidProgressBar`, `Spinner`, `AnimatedNumber`, `Countdown`, `Avatar`, `Separator`, `Skeleton`, `Breadcrumb`, `Pagination`, `Table`, `Toast`, `CommandPalette`, `Kbd`, `ScrollArea`, `StatMetric`, `CodeBlock` (`JsonInspector`), `Carousel`, `FileDropzone`, `Resizable`
- **40 Optical, Spatial & Commercial App Blocks:**
  - *Optical & Spatial (15):* `OpticalCard`, `SpatialDock`, `FloatingCommandOrb`, `RefractionLens`, `AmbientWeatherGlass`, `MaterialSwatchLab`, `BentoSpotlightGrid`, `LightRigControlBar`, `GlassMetricStrip`, `SpatialNotificationStack`, `OpticalMediaPlayer`, `TactileDialControl`, `AiPromptConsole`, `PricingGlassMatrix`, `SmartDeviceTile`
  - *Data & Ops (7):* `DataTable`, `DataFlow`, `KanbanBoard`, `Timeline`, `UptimeHeatmap`, `OpticalChart`, `Leaderboard`
  - *AI & Developer (6):* `AiAgentCard`, `ExecutionTrace`, `FullChat`, `PromptLibrary`, `GlassTerminal`, `NotificationCenter`
  - *Workspace & Productivity (9):* `AppShell`, `ControlCenter`, `FocusTimer`, `ProjectChecklist`, `ExportPanel`, `PalettePicker`, `Questionnaire`, `SpatialWindow`, `FolderDeck`
  - *SaaS & Delight (3):* `AuthCard`, `MarketingShowcase`, `Optical404`
- **76 Minimal Geometric Icons:** `@trungtien-org/prism-ui/icons` (`1.65px` stroke geometric SVG pack)

---

## Development & Verification

```bash
npm install
npm run dev
npm run typecheck && npm test && npm run build && npm run build:registry
```

## License

[MIT](./LICENSE) © 2026 trungtien-org
