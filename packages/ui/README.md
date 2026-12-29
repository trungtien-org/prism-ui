# `@trungtien-org/prism-ui` (`v2.3.0`)

Optical Glass, Pointer-Reactive Lighting & 5 Physical Architectural Materials component library for **React 19** & **Tailwind CSS v4**.

- **5 Physical Materials × Light/Dark (10/10 WCAG 2.1 AA):** `liquid-glass`, `acrylic`, plus **3 exclusive materials**: `ceramic`, `anodized`, and `obsidian`
- **58 Accessible Base UI Primitives** built on `@base-ui/react`
- **40 Optical, Spatial & Commercial App Blocks**
- **76 Minimal Geometric SVG Icons** (`@trungtien-org/prism-ui/icons`)
- **60fps Pure-CSS Light Rig** (`<PrismProvider>` / `<LightRigProvider>`), zero WebGL2 overhead, automatic `prefers-reduced-motion` & `prefers-reduced-transparency` fallbacks

## Recommended Install (shadcn Registry — Works Immediately)

Install any of the **101 free registry items** directly into your React 19 + Tailwind CSS v4 + shadcn project:

```bash
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/spatial-dock.json
npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/button.json
```

> **Distribution note:** `@trungtien-org/prism-ui` is currently distributed via **GitHub / local tarball (`npm pack`)** and the hosted shadcn Registry JSON, and is **not yet published to npmjs.org**. Do not run unscoped `npm install prism-ui`, as that package name belongs to an unrelated third-party author.

## Package Usage (From Local Tarball / Workspace)

```tsx
import { PrismProvider, OpticalCard, Button } from "@trungtien-org/prism-ui";
import { PrismLogoIcon } from "@trungtien-org/prism-ui/icons";
import "@trungtien-org/prism-ui/styles.css";

export function Example() {
  return (
    <PrismProvider defaultTheme="liquid-glass" defaultMode="dark">
      <OpticalCard tilt chromatic>
        <Button variant="primary">
          <PrismLogoIcon size={16} />
          Launch Optical Rig
        </Button>
      </OpticalCard>
    </PrismProvider>
  );
}
```

## Links

- **Live Bilingual Docs (EN / VI):** [https://trungtien-org.github.io/prism-ui/](https://trungtien-org.github.io/prism-ui/)
- **Registry Index JSON:** [https://trungtien-org.github.io/prism-ui/r/registry.json](https://trungtien-org.github.io/prism-ui/r/registry.json)
- **Repository & Changelog:** [https://github.com/trungtien-org/prism-ui](https://github.com/trungtien-org/prism-ui)

## License

MIT © 2026 trungtien-org
