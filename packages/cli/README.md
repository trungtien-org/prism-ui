# `@trungtien-org/prism-ui-cli` (`v2.4.0`)

Standalone CLI and built-in zero-dependency **stdio MCP server** for **Prism UI**, bundled with offline registry JSON (`r/*.json`), `llms.txt`, and all **10 modular `prism-*` AI skills** inside `dist/assets/` so every command works from any directory outside the monorepo.

> **Distribution note:** `@trungtien-org/prism-ui-cli` is currently distributed via **GitHub / local tarball (`npm pack`)** and is **not yet published to npmjs.org**. For zero-install component scaffolding right now, use the hosted shadcn Registry:
>
> ```bash
> npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json
> ```

## CLI Commands (From Local Tarball / Built Binary)

```bash
prism-ui --version
prism-ui init
prism-ui list
prism-ui add prism-provider optical-card spatial-dock
prism-ui skill list
prism-ui skill add all --claude
prism-ui mcp
```

## Built-in Stdio MCP Server (8 Tools · 3 Resources)

Connect directly to **Claude Code**, **Cursor**, **Antigravity**, **Codex**, or **Windsurf**:

```json
{
  "mcpServers": {
    "prism-ui": {
      "command": "node",
      "args": ["/path/to/prism-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}
```

- **8 Tools:** `list_components`, `search_components`, `get_component`, `list_materials_and_tokens`, `get_optical_guide`, `generate_light_rig_spec`, `list_skills`, `get_skill`
- **3 Resources:** `prism://llms.txt`, `prism://registry.json`, `prism://skills/SKILL.md`

## Links

- **Live Docs & Skills Guide:** [https://trungtien-org.github.io/prism-ui/skills](https://trungtien-org.github.io/prism-ui/skills)
- **Repository:** [https://github.com/trungtien-org/prism-ui](https://github.com/trungtien-org/prism-ui)

## License

MIT © 2026 trungtien-org
