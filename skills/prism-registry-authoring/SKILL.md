---
name: prism-registry-authoring
description: Author @registry JSDoc pragmas for dual npm + shadcn Registry JSON distribution.
---

# @registry Pragma Authoring & Dual Distribution

Add a top-of-file JSDoc pragma to every component or block:
```ts
/**
 * @registry
 * name="my-optical-widget"
 * type="block"
 * title="MyOpticalWidget"
 * description="Short clear description."
 */
```
Then run `npm run build:registry` to regenerate `apps/web/public/r/*.json` and `apps/web/public/llms.txt`.
