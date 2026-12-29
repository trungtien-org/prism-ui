---
name: prism-mcp-integration
description: Connect @trungtien-org/prism-ui-cli's built-in stdio MCP server to Claude Code, Cursor, Antigravity, Codex, and Windsurf.
---

# Built-in `prism-ui mcp` & Multi-Agent Setup

Configure any MCP-capable IDE or agent using the local `@trungtien-org/prism-ui-cli` binary (bundled with offline registry & skills):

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

Available tools: `list_components`, `search_components`, `get_component`, `list_materials_and_tokens`, `get_optical_guide`, `generate_light_rig_spec`, `list_skills`, `get_skill`.
Resources: `prism://llms.txt`, `prism://registry.json`, `prism://skills/SKILL.md`.
