---
name: prism-light-rig
description: Generate calibrated --prism-light-* CSS variables and specular rim configurations for Prism UI.
---

# Pointer-Reactive Light Rig & Specular Rims

`<PrismProvider>` drives `--prism-light-x`, `--prism-light-y`, `--prism-light-angle`, and `--prism-light-intensity` through a single `requestAnimationFrame`-throttled loop that auto-pauses when `document.hidden` is true.

## Generator Command
```bash
node .agents/skills/prism-light-rig/scripts/generate-light-rig.mjs --angle 135 --intensity 0.82
```
