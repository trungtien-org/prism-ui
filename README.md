# Prism UI

> **Optical Glass, Pointer-Reactive Lighting & Tactile Architectural Materials** component library for **React 19** & **Tailwind CSS v4**.
>
> One unified accessible component API transforming smoothly across **5 physical surface materials** (`liquid-glass`, `acrylic`, `ceramic`, `anodized`, `obsidian`) × **Light / Dark** modes — powered by a 60fps rAF Light Rig, optional SVG optical refraction, subtle ceramic/glass Web Audio acoustics, dual npm + shadcn Registry JSON distribution, a built-in stdio MCP Server, and 10 modular AI Skills.

🌐 **Live Bilingual Showcase (EN / VI):** [https://trungtien-org.github.io/prism-ui/](https://trungtien-org.github.io/prism-ui/)  
📖 **Design Manifesto & Research:** [docs/research-and-manifesto.md](./docs/research-and-manifesto.md)  
🤖 **LLMs Catalog:** [apps/web/public/llms.txt](./apps/web/public/llms.txt)

---

## Showcase

### Liquid Glass (Dark) — visionOS Optical Crystal & Pointer-Reactive Light Rig
![Prism UI Liquid Glass Dark Showcase](./docs/screenshots/hero-liquid-glass-dark.png)

### Japanese Matte Ceramic (Light · Vietnamese) — Tactile Glazed Porcelain & Diacritic-Safe Typography
![Prism UI Ceramic Light Vietnamese Showcase](./docs/screenshots/studios-ceramic-light-vi.png)

### Smoked Obsidian (Dark) — Commercial Spatial AI Workspace Template
![Prism UI Obsidian Dark Templates](./docs/screenshots/templates-obsidian-dark.png)

---

## Five Physical Architectural Materials

Switch globally or inside isolated preview canvases (`<PrismProvider target="self">`) via `data-prism-theme` and `data-prism-mode`:

| Material | `data-prism-theme` | Optical Signature |
|---|---|---|
| **Liquid Glass** | `liquid-glass` | visionOS crystal depth, 24px blur, chromatic specular rim, optional SVG `feDisplacementMap` refraction |
| **Acrylic** | `acrylic` | Architectural frosted mica with fine SVG micro-noise grain and clean edge-light hairlines |
| **Ceramic** | `ceramic` | Japanese matte glazed porcelain with warm sculpted multi-tier elevation and crisp structural borders |
| **Anodized** | `anodized` | CNC brushed aluminum with directional grain and pointer-following conic anisotropic sheen |
| **Obsidian** | `obsidian` | Linear / Raycast / Vercel inspired sub-surface dark slate with razor 1px specular hairlines |

---

## Quick Start (Dual Distribution)

### Option 1 — Standalone npm Package
```bash
npm install prism-ui
```

```tsx
import { PrismProvider, OpticalCard, FloatingCommandOrb, Button } from "prism-ui";
import "prism-ui/styles.css";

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
          <FloatingCommandOrb state="listening" label="Prism Copilot" />
          <Button variant="primary">Launch Optical Rig</Button>
        </OpticalCard>
      </main>
    </PrismProvider>
  );
}
```

### Option 2 — `@prism-ui/cli` & shadcn-Compatible Registry JSON
```bash
npx @prism-ui/cli init
npx @prism-ui/cli list
npx @prism-ui/cli add prism-provider optical-card spatial-dock floating-command-orb
```

Or install any of the **101 registry items** directly with the shadcn CLI:
```bash
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json
```

---

## AI-Native Ecosystem: Built-in Stdio MCP Server & Modular Skills

### Built-in Zero-Dependency Stdio MCP Server
Connect Prism UI directly to **Claude Code**, **Cursor**, **Antigravity**, **Codex**, or **Windsurf**:

```json
{
  "mcpServers": {
    "prism-ui": {
      "command": "npx",
      "args": ["-y", "@prism-ui/cli", "mcp"]
    }
  }
}
```

- **8 MCP Tools:** `list_components`, `search_components`, `get_component`, `list_materials_and_tokens`, `get_optical_guide`, `generate_light_rig_spec`, `list_skills`, `get_skill`
- **3 MCP Resources:** `prism://llms.txt`, `prism://registry.json`, `prism://skills/SKILL.md`

### 10 Modular `prism-*` AI Skills
```bash
npx @prism-ui/cli skill list
npx @prism-ui/cli skill add all           # Installs to .agents/skills/
npx @prism-ui/cli skill add all --claude  # Installs to .claude/skills/
```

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
- **76 Minimal Geometric Icons:** `prism-ui/icons` (`1.65px` stroke geometric SVG pack)

---

## Development & Verification

```bash
npm install
npm run dev
npm run typecheck && npm test && npm run build && npm run build:registry
```

## License

[MIT](./LICENSE) © 2026 trungtien-org
