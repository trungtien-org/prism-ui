---
name: prism-wcag-glass
description: Audit translucent glass styles for WCAG contrast floors and prefers-reduced-transparency fallbacks.
---

# WCAG 2.2 Contrast Floor on Translucent Surfaces

Never rely on `backdrop-filter: blur()` alone for text legibility. Always pair glass layers with a calibrated semi-opaque tint and provide `@media (prefers-reduced-transparency: reduce)` solid overrides.
