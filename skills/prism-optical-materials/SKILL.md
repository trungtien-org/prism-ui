---
name: prism-optical-materials
description: Author unified UI across liquid-glass, acrylic, ceramic, anodized, and obsidian materials and audit hardcoded colors.
---

# 5-Material Optical Surface & Token Audit

Every component must read `--prism-surface`, `--prism-fg`, `--prism-muted`, `--prism-border`, and `--prism-accent` so switching `data-prism-theme` transforms materiality without visual regressions.

## Audit Command
```bash
node .agents/skills/prism-optical-materials/scripts/audit-tokens.mjs <target-dir>
```
