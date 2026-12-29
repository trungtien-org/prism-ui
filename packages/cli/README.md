# @trungtien-org/prism-ui-cli

Standalone CLI and built-in zero-dependency stdio MCP server for **Prism UI** (v2.2.0), bundled with offline registry JSON (`r/*.json`), `llms.txt`, and 10 modular `prism-*` AI skills.

> **Distribution note:** `@trungtien-org/prism-ui-cli` is currently distributed via GitHub / local tarball (not yet published to npmjs.org). For immediate zero-install component scaffolding, use the hosted shadcn Registry:
> `npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json`

## Usage (from local tarball / built binary)

```bash
prism-ui init
prism-ui list
prism-ui add prism-provider optical-card spatial-dock
prism-ui skill list
prism-ui skill add all
prism-ui mcp
```

Live docs: https://trungtien-org.github.io/prism-ui/
