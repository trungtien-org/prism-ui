---
name: prism-refraction-optics
description: Apply SVG feDisplacementMap optical refraction cleanly with safe backdrop-filter fallbacks.
---

# Liquid Glass SVG Refraction & Cross-Browser Fallbacks

- Mount `<PrismOpticalFilters />` once via `<PrismProvider includeOpticalFilters>`.
- Scope `.prism-refract-lens` strictly to optical showcase lenses and glass accents—never on full-page scroll containers.
- Keep `scale` between `7` (`subtle`) and `15` (`vivid`) to sustain 60fps compositing.
