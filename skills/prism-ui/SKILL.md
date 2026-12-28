---
name: prism-ui
description: Optical Glass, Pointer-Reactive Lighting & Tactile Architectural Materials UI library for React 19 & Tailwind CSS v4.
---

# Prism UI — Master AI Agent Skill

Build modern React 19 + Tailwind CSS v4 applications using **Prism UI**'s 5 optical & architectural materials (`liquid-glass`, `acrylic`, `ceramic`, `anodized`, `obsidian`) in Light & Dark modes.

## Quick Setup
```bash
npm install prism-ui
```
Or copy source via CLI / shadcn registry:
```bash
npx @prism-ui/cli init
npx @prism-ui/cli add prism-provider optical-card spatial-dock
```

## Non-Negotiable Principles
1. **Use `--prism-*` semantic tokens** — never hardcode raw page background or text colors inside reusable components.
2. **Guarantee WCAG AA contrast (>= 4.5:1)** on translucent surfaces via semi-opaque contrast floors and `@media (prefers-reduced-transparency: reduce)`.
3. **Diacritic-safe typography**: use `Plus Jakarta Sans`, `Be Vietnam Pro`, and `JetBrains Mono` with display line-height `>= 1.22` and body line-height `>= 1.5`.
4. **60fps Light Rig**: rely on `<PrismProvider>`'s rAF-throttled `--prism-light-x/y/angle` variables rather than per-component window listeners.
5. **No pixel art**: Prism UI is exclusively optical glass, ceramic, brushed aluminum, and obsidian minimalism.
