---
name: prism-tactile-acoustics
description: Synthesize zero-asset ceramic, glass, and anodized Web Audio UI feedback safely across SSR and browsers.
---

# Zero-Asset Ceramic & Glass Web Audio FX

- Keep `defaultSound={false}` so audio is opt-in and respects user silence.
- Call `playSound("ceramic" | "glass" | "tap" | "toggle" | "confirm" | "tick")` from `usePrism()`.
- All oscillator nodes self-dispose cleanly after 20–140ms envelopes with zero external audio assets.
