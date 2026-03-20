# Agent Framework: MCP docs lookup → Plan → Implement

**Advanced.** Use **MCP** (e.g. Context7, or other doc/API servers) to fetch up-to-date documentation or live data, then plan and implement. The agent calls MCP tools and/or resources instead of relying only on local files.

## Flow

```
User: "Add [feature] using [library/API]"
        ↓
  [1] MCP — Agent uses MCP tools to fetch docs/schema (e.g. Context7 docs, Stripe API, internal API schema)
        ↓
  [2] Planner subagent — Scope and steps using the fetched docs (optional)
        ↓
  [3] Implement — Code using the retrieved docs; call MCP again if more detail needed
        ↓
  [4] (Optional) Verifier subagent
        ↓
  Report to user
```

## When to use

- You need **current library/API docs** (e.g. React, Stripe, Prisma) and don’t want to paste them manually.
- You have an **MCP server** that exposes docs (Context7, custom doc server) or live data (API schema, DB).
- You want the agent to **check tool schemas** before calling MCP tools (see best practice below).

## How to run

- “Use Context7 (or the docs MCP) to look up [library] for [task], then implement [feature].”
- “Fetch the latest Stripe API docs via MCP and add a checkout flow.”
- “Query our API schema MCP and generate a client for endpoint X.”

## MCP best practices in the flow

1. **Check tool schema first** — Before calling an MCP tool, the agent should read the tool’s descriptor/schema (e.g. under `mcps/<server>/tools/<tool>.json`) so it uses correct parameters and required fields.
2. **Resources vs tools** — Use MCP **resources** for read-only docs/data; use **tools** when the agent must perform an action (e.g. run a query, trigger an API).
3. **Subagents** — Subagents inherit MCP tools from the parent; the planner or verifier can use the same MCP servers if their task needs live data.

## Subagents and MCP

| Subagent / main agent | Role with MCP |
|-----------------------|----------------|
| Main agent            | Calls MCP tools/resources, implements code |
| planner (optional)    | Can use MCP to refine scope (e.g. “what endpoints exist?”) |
| verifier (optional)   | Can use MCP to check docs compliance or run tool-based checks |

**Skill:** `/mcp-docs-and-implement` — [.cursor/skills/mcp-docs-and-implement/SKILL.md](../../.cursor/skills/mcp-docs-and-implement/SKILL.md).  
**Rule:** `@mcp-patterns` — [.cursor/rules/mcp-patterns.mdc](../../.cursor/rules/mcp-patterns.mdc) (server setup, check-tool-schema, hooks).  
**Agent (optional):** **mcp-docs-helper** — [.cursor/agents/mcp-docs-helper.md](../../.cursor/agents/mcp-docs-helper.md) (fetch and summarize docs via MCP).  
**Hooks:** [.cursor/hooks/examples/mcp-hooks.example.json](../../.cursor/hooks/examples/mcp-hooks.example.json), [.cursor/hooks/advanced/mcp-audit.sh](../../.cursor/hooks/advanced/mcp-audit.sh) — see [.cursor/hooks/README.md](../../.cursor/hooks/README.md) (MCP hooks section).

## Server setup in this repo

This repo includes a **working MCP server** you can use with this workflow:

- **Server:** [examples/mcp-servers/project-docs/](mcp-servers/project-docs/) — stdio server that exposes `get_docs(topic)` and `list_doc_topics`, plus a `project:///schema` resource with framework entry points.
- **Config:** Copy [.cursor/mcp.json.example](../../.cursor/mcp.json.example) to `.cursor/mcp.json` (or merge the `project-docs` entry into your existing MCP config). Run `npm install` in `examples/mcp-servers/project-docs/`, then restart Cursor.
- **Full setup:** [examples/mcp-servers/README.md](mcp-servers/README.md).

Once configured, you can say e.g. “Use project-docs MCP to get the quick-reference, then implement …” or invoke `/mcp-docs-and-implement`.

## See also

- [TIPS-AND-TRICKS.md](../../docs/TIPS-AND-TRICKS.md) — MCP section, hooks
- [research-plan-implement.md](research-plan-implement.md) — Same flow without MCP
- [examples/mcp-servers/README.md](mcp-servers/README.md) — MCP server setup in this repo
- Cursor MCP docs for server setup and tool/resource discovery
