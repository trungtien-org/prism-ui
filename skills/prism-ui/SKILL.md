---
name: prism-ui
description: Optical Glass, Pointer-Reactive Lighting & Tactile Architectural Materials UI library for React 19 & Tailwind CSS v4.
---

# Prism UI (v2.4.0) — Master AI Agent Skill

Build modern React 19 + Tailwind CSS v4 applications using **Prism UI**'s 5 optical & architectural materials (`liquid-glass`, `acrylic`, `ceramic`, `anodized`, `obsidian`) in Light & Dark modes.

## Quick Setup (Recommended — shadcn Registry)
```bash
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/spatial-dock.json
```

> **Note:** `@trungtien-org/prism-ui` and `@trungtien-org/prism-ui-cli` are currently distributed via GitHub / local tarball (`npm pack`), not yet published to npmjs.org.

Or from a cloned repo / local `@trungtien-org/prism-ui-cli` tarball:
```bash
prism-ui init
prism-ui add prism-provider optical-card spatial-dock
```

## Non-Negotiable Principles
1. **Use `--prism-*` semantic tokens** — never hardcode raw page background or text colors inside reusable components.
2. **Guarantee WCAG AA contrast (>= 4.5:1)** on translucent surfaces via calibrated contrast floors and `@media (prefers-reduced-transparency: reduce)`.
3. **Diacritic-safe typography**: use `Plus Jakarta Sans`, `Be Vietnam Pro`, and `JetBrains Mono` with display line-height `>= 1.22` and body line-height `>= 1.5`, minimum font size `11px`.
4. **60fps Light Rig**: rely on `<PrismProvider>`'s rAF-throttled `--prism-light-x/y/angle` variables rather than per-component window listeners.
5. **No pixel art**: Prism UI is exclusively optical glass, frosted acrylic, Japanese ceramic, CNC brushed aluminum, and obsidian minimalism.
