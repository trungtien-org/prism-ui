# Prism UI v2.3 — Direct Competitor & Optical Reference Study

> **Inspection Date:** 2026-12-29 · **Methodology:** Direct headless Chromium visual inspection (1600×900 & 1440×900 Playwright captures) + live HTML/DOM & public GitHub repository review. **Zero proprietary code or assets were copied** — all findings were distilled into original CSS/React optical engineering for `prism-ui`.

---

## 1. Competitive Landscape Matrix (Direct Observations)

| Library / Kit | URL / Repo | License & Pricing | Scope & Architecture | Materials / Aesthetics | Strengths Observed Visually | Clear Gaps `prism-ui` Solves |
|---|---|---|---|---|---|---|
| **Liquid Glass UI** (`bilalgursen/liquid-glass`) | [liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev/) · [GitHub](https://github.com/bilalgursen/liquid-glass) (`~8.3K ★`) | MIT (Free, sponsor-backed) | ~22 verb-named React components (`GlassButton`, `GlassTabs`, `GlassSlideToConfirm`, etc.) rendered in **WebGL2** + `@ui-sdk/react`, install via `shadcn` | Single aesthetic: clear/frosted Liquid Glass | Crisp floating refractive lens thumb on *Slide to explore* & `Play` button over faint grid; clean double-bevel white meniscus highlight + soft ambient caustic shadow; concise verb-based naming and immediate `npx shadcn add` flow | Small set (~22 items vs Prism UI's **101 items**); requires WebGL2 context; single glass aesthetic (no Acrylic, Ceramic, Anodized, or Obsidian); no full commercial app blocks, studios, or MCP server |
| **Glassy UI** | [glassyui.com](https://glassyui.com/) | MIT (Free) | 54 React components (+ React Native Expo), install via `shadcn`, frosted in all browsers / refracting in Chromium | Single aesthetic: Apple-style frosted/refractive glass | Ultra-clean airy hero showcasing live glass widgets ("Glass Horizon" media player & Control Center) floating over a vivid curved ribbon so corner refraction is immediately visible; crisp 1px white top-edge catchlight and glossy pill buttons | 54 components vs Prism UI's **101 items** (58 Base UI + 40 blocks + 3 foundation kits + 76 icons); glass-only (no Ceramic, Anodized, or Obsidian); no built-in stdio MCP server or 10 modular AI skills |
| **Mo Ui Kit** | [mouikit.xyz](https://mouikit.xyz/) | Commercial (`$99` All-Access · 54 free / 643 premium) | 697 Figma + React/Tailwind screens & components across AI tools, CRMs, shops | Pastel glass UI kits | Strong commercial framing of full product screens (AI Image & Video Kit, Voice AI, AI Memory Kit) with Light/Dark preview toggle directly in catalog chrome | Paid `$99` paywall for full access; design-kit catalog rather than a unified `@base-ui/react` accessible component + Light Rig + shadcn registry system |
| **ABM UI Components** | [sagar290.github.io/abm-ui-components](https://sagar290.github.io/abm-ui-components/design-system/) | Open-source demo | Apple Business Manager–style admin console design system | 3 presets (`Normal`, `Glossy`, `Colorful Glossy`) × Light/Dark | Clear visual preset picker cards letting users compare flat vs glossy vs iridescent glass variants in one glance | Small admin-specific primitive set; does not model opaque tactile substances (Ceramic, CNC Anodized) or volcanic monochrome Obsidian |
| **Ti UI Library** | [ti-ui-library.vercel.app](https://ti-ui-library.vercel.app/) | Sign-in gated (`Google OAuth` for Effects Library & code viewer) | 30 signature craft themes (including *All Clear Polymer*), CSS/GLSL/Three.js effects catalog | Multi-theme visual effects playground | Pure, milky luminous clarity on frosted pastel polymer surfaces; airy lavender/sky atmospheric canvas without muddy gray tinting | Requires Google login to enter the Effects Library and inspect code; individual effect snippets rather than an accessible Base UI + shadcn component library |
| **Gallium UI** | [galliumui.dev](https://galliumui.dev/) | Preview (`@sheikh566/gallium`) | 42 React components rendered by a shared **WebGL2** liquid-metal renderer + flat CSS fallback | Single signature: reflective liquid metal (Gallium) on warm matte stone stage | Remarkable tactile metal realism on buttons, segmented controls, and sliders: sharp high-contrast specular chrome meniscus ridge + crisp dark undercut + subtle alloy warmth against a calm neutral canvas | Preview-only; 42 components; requires WebGL2 for metal rendering; single metal aesthetic only (no glass, acrylic, ceramic, or obsidian) |
| **Prism UI (`v2.3.0`)** | [trungtien-org.github.io/prism-ui](https://trungtien-org.github.io/prism-ui/) | **MIT (100% Free & Open-Source)** | **101 shadcn Registry items** (58 `@base-ui/react` primitives + 40 optical/commercial blocks + 3 foundation kits) + **76 geometric icons** + 3 Studios + 3 Full-App Templates + CLI + stdio MCP + 10 AI Skills | **5 Physical Materials × Light/Dark (10/10 WCAG AA)**: Liquid Glass, Acrylic, + **3 exclusive materials (Ceramic, Anodized, Obsidian)** | Pure 60fps CSS + rAF Light Rig (zero WebGL2 overhead), mathematically audited `>= 4.5:1` WCAG AA contrast across all 10 combos, bilingual EN/VI diacritic-safe typography, 100% full-URL shadcn registry | Continuously refining glass meniscus realism, frost clarity, and CNC metallic luster without sacrificing 60fps or WCAG AA |

---

## 2. Key Optical & UX Takeaways Distilled Into `prism-ui` v2.3.0

From inspecting each site side-by-side with `prism-ui v2.2.0`, four high-impact, zero-WebGL upgrades were distilled and engineered for `v2.3.0`:

### 2.1 `Liquid Glass` — Curved Optical Meniscus & Buoyant Depth (Inspired by Liquid Glass UI & Glassy UI)
- **Observation:** In `v2.2.0`, `Liquid Glass` cards used a thicker uniform `2px` outer chromatic rim that could read slightly flat/neon rather than thick curved crystal. By contrast, both `Liquid Glass UI` and `Glassy UI` create unmistakable glass thickness via a **fine bright top-left specular meniscus** paired with a **soft opposing Total Internal Reflection (TIR) inner glow** and a calm, buoyant drop shadow.
- **v2.3.0 Engineering:**
  - Refined `--prism-rim-width` to a whole-pixel `1px` crisp optical meniscus on `liquid-glass` (zero sub-pixel blur on 1x displays) with a multi-stop dispersion rim transitioning smoothly from pure white catchlight through ice-cyan to faint rose/violet opposite bounce.
  - Added subtle curved-dome internal specular highlight & opposing edge TIR bounce in `--prism-shadow-md` / `--prism-shadow-lg`, plus glossy meniscus crown sheen on `.prism-btn-primary` and `.prism-btn-glass`.
  - Added an **optical refractive backdrop ribbon & subtle grid** behind the Hero Liquid Glass stage so visitors immediately see curved-edge backdrop refraction and saturation right on first load (just as Glassy UI's ribbon and Liquid Glass UI's grid make refraction unmistakable).

### 2.2 `Acrylic` — Pure Luminance Scattering & Frost Clarity (Inspired by Ti UI *All Clear Polymer* & Glassy UI)
- **Observation:** `Ti UI`'s *All Clear Polymer* and `Glassy UI`'s light frosted panes look exceptionally clean because their frost layer diffuses bright luminance instead of gray murkiness.
- **v2.3.0 Engineering:**
  - Upgraded `acrylic` backdrop optics to `blur(18px) saturate(148%)` with cleaner translucent luminance tint (`rgba(250, 252, 255, 0.78)` Light / `rgba(46, 58, 82, 0.64)` Dark), silkier 4-sided laser-cut inner frost rim, and balanced architectural noise opacity (`0.30` Light / `0.36` Dark) while preserving `10/10` WCAG AA contrast.

### 2.3 `Anodized` — Machined Liquid-Metal Meniscus & CNC Luster (Inspired by Gallium UI)
- **Observation:** `Gallium UI` demonstrates why metallic controls feel physically touchable: a crisp **high-contrast specular chrome ridge** directly adjacent to a **tight dark machined undercut**, contrasting against a calm brushed-metal plane.
- **v2.3.0 Engineering:**
  - Upgraded `anodized` surface texture with tighter horizontal CNC brushed micro-grooves + a **triple-band anisotropic liquid-metal sheen** tracking `--prism-light-x` and `--prism-light-angle`.
  - Added a machined metallic meniscus highlight + milled undercut bevel on `.prism-surface`, `.prism-btn`, and `.prism-btn-primary` — achieving Gallium-inspired metallic tactility in **100% pure 60fps CSS** with **0 WebGL2 cost** and `>= 5.5:1` WCAG AA contrast.

### 2.4 Hero & Material Lab Positioning — Making the 101+ Free Items & 3 Exclusive Materials Unmistakable
- **Observation:** Visitors scanning React glass libraries immediately ask two questions (confirmed by `references.md`): *"Does it work with shadcn?"* and *"Are there enough components to build a real app?"*
- **v2.3.0 Engineering:**
  - Added an interactive **Material Quick-Switch + Advantage Proof Strip** right in the Hero (`101 Free shadcn Items`, `3 Exclusive Materials: Ceramic · Anodized · Obsidian`, `10/10 WCAG AA`, `60fps · 0 WebGL`) so users can switch all 5 materials with one click above the fold.
  - Marked `03 Ceramic`, `04 Anodized`, and `05 Obsidian` in `MaterialSwatchLab` with a crisp `EXCLUSIVE` / `ĐỘC QUYỀN` pill in their spec footer to highlight the three physical surfaces no other React/shadcn library ships.

---

## 3. Clean-Room & Accessibility Guarantees
- **Clean-room engineering:** Zero CSS rules, shaders, SVGs, or TSX code were copied from any competitor site or repository.
- **Accessibility floor:** All 10 material × Light/Dark combinations continue to pass automated WCAG 2.1 AA contrast verification (`>= 4.5:1`) via `npm run audit:contrast`, OS `prefers-reduced-transparency` / `prefers-reduced-motion` fallbacks, and all 5 Knowns UI Skills checks.
