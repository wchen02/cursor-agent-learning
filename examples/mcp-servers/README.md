# MCP server examples

**Index:** [examples/README.md](../README.md) (this folder = sample MCP servers).

This folder contains **working MCP (Model Context Protocol) servers** you can use with the agent-framework MCP examples ([mcp-docs-and-implement](../agent-frameworks/mcp-docs-and-implement.md), [mcp-hooks-audit](../agent-frameworks/mcp-hooks-audit.md), [agile-project-lifecycle-mcp](../agent-frameworks/agile-project-lifecycle-mcp.md)).

## project-docs

A stdio MCP server that exposes **project documentation** and a **project schema** so the agent can fetch current docs and framework entry points via MCP.

### Tools

| Tool | Description |
|------|-------------|
| `get_docs` | Fetch a doc by topic (e.g. `quick-reference`, `agent-framework-examples`, `tips-and-tricks`). |
| `list_doc_topics` | List available topics for `get_docs`. |
| `list_example_scripts` | Return [examples/scripts/README.md](../scripts/README.md) (safe shell demos + links; **does not execute** scripts). |

### Resources

| URI | Description |
|-----|-------------|
| `project:///schema` | Project paths and framework entry points (skills, rules, hooks). |

### Setup

1. **Install dependencies** (from this folder):

   ```bash
   cd examples/mcp-servers/project-docs && npm install
   ```

2. **Configure Cursor** to use the server. Either:

   - **Project config:** Copy [.cursor/mcp.json.example](../../.cursor/mcp.json.example) to `.cursor/mcp.json` (or merge the `mcpServers` entry into your existing `.cursor/mcp.json`).
   - **Cursor Settings:** Settings → Tools & MCP → Add new MCP server:
     - Name: `project-docs`
     - Command: `node`
     - Args: `examples/mcp-servers/project-docs/src/index.js` (path relative to project root)
     - Leave env empty unless you need to override something.

3. **Restart Cursor** so it picks up the MCP server.

The server is started by Cursor with **current working directory = project root**, so it reads `docs/` from the repo.

### Run manually (optional)

From the **project root**:

```bash
node examples/mcp-servers/project-docs/src/index.js
```

Logs go to stderr; stdin/stdout are used for JSON-RPC. Use an MCP client or Cursor to call tools/resources.

### Use with MCP examples

- **`/mcp-docs-and-implement`** — Ask the agent to “use project-docs MCP to get the quick-reference, then implement …”. The agent will call `get_docs` or the schema resource, then plan and implement.
- **`/tool-script-calling`** — Use `list_example_scripts` to discover [examples/scripts/](../scripts/), then run the shell demos from the repo root if you want hands-on practice.
- **MCP hooks** — Enable [.cursor/hooks/examples/mcp-hooks.example.json](../../.cursor/hooks/examples/mcp-hooks.example.json) to audit calls to `project-docs` (and any other MCP servers).
- **Agile lifecycle + MCP** — Run **`/agile-project-lifecycle-mcp`** (not the base `/agile-project-lifecycle` skill) so MCP is part of the workflow; the agent can use `project-docs` or other servers during discovery and development.

## Adding another MCP server

To add a second server (e.g. a small “API schema” server):

1. Create a subfolder under `examples/mcp-servers/` with its own `package.json` and server code (stdio transport).
2. Add an entry to `.cursor/mcp.json` (or `mcp.json.example`) under `mcpServers`.
3. Document it in this README.

See [Cursor MCP documentation](https://cursor.com/docs/context/mcp) ([alternate URL](https://cursor.com/docs/mcp)) and [Model Context Protocol](https://modelcontextprotocol.io) for server and client behavior.
