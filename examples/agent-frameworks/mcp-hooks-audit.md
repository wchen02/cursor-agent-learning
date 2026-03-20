# Pattern: MCP hooks — audit and gate tool use

**Advanced.** Use **beforeMCPExecution** and **afterMCPExecution** hooks to audit or restrict which MCP tools run and when. Useful for compliance, security, or release workflows.

## Why use MCP hooks

- **Audit** — Log every MCP tool call (server, tool name, params) for debugging or compliance.
- **Gate** — Block specific tools (e.g. “no production DB writes”) or require human approval for sensitive tools.
- **Integrate with release/security** — Combine with [release-with-approval.md](release-with-approval.md) or [security-review.md](security-review.md): e.g. “Before release, only allow read-only MCP tools.”

## Flow

```
Agent is about to call MCP tool
        ↓
  beforeMCPExecution hook runs (receives server, tool, params)
        ↓
  Hook returns allow / deny (or exit 2 to block)
        ↓
  If allowed → tool runs → afterMCPExecution hook runs (optional audit)
        ↓
  Agent continues or receives “blocked” / error
```

## Hook implementation options

1. **Script hook** — A script reads JSON on stdin (server name, tool name, arguments). It logs to a file or sends to an API; to block, exit with code 2 or output `{"permission": "deny"}` (see Cursor hooks docs for exact schema).
2. **Prompt-based hook** — Use a natural-language prompt so an LLM decides allow/deny (e.g. “Only allow MCP tools that read documentation; deny any tool that modifies external systems”).

## Example: audit only (no block)

- Hook script appends to `.cursor/hooks/advanced/mcp-audit.log`: timestamp, server, tool name, and whether it’s read-only or not (if inferrable). Exit 0 so the tool always runs.

## Example: block dangerous MCP tools

- In `beforeMCPExecution`, if `toolName` matches a blocklist (e.g. `execute_sql`, `deploy`) and params suggest production, exit 2. Otherwise exit 0.

## Where to configure

- **hooks.json** — Add `beforeMCPExecution` and/or `afterMCPExecution` with your script or prompt-based hook. See [QUICK-REFERENCE.md](../../docs/QUICK-REFERENCE.md) for event names and [ADVANCED-USAGE.md](../../docs/ADVANCED-USAGE.md) for hook examples.

## Combine with frameworks

- **Release with approval** — Add MCP audit hook so all MCP calls during the release workflow are logged; optionally block non–read-only MCP tools until human approval.
- **Security review** — Security-auditor (or main agent) can report “MCP tools in use” and recommend hook policy (allowlist/blocklist).

**Dedicated MCP hooks and rule:** For MCP examples, use the **MCP-only** hook script and config: [.cursor/hooks/advanced/mcp-audit.sh](../../.cursor/hooks/advanced/mcp-audit.sh), [.cursor/hooks/examples/mcp-hooks.example.json](../../.cursor/hooks/examples/mcp-hooks.example.json). See [.cursor/hooks/README.md](../../.cursor/hooks/README.md) (MCP hooks section) and **rule** [.cursor/rules/mcp-patterns.mdc](../../.cursor/rules/mcp-patterns.mdc).

## Example MCP server in this repo

To try MCP hooks with a real server: use the **project-docs** MCP server ([examples/mcp-servers/README.md](../mcp-servers/README.md)). Copy [.cursor/mcp.json.example](../../.cursor/mcp.json.example) to `.cursor/mcp.json`, run `npm install` in `examples/mcp-servers/project-docs/`, then enable the audit hook from [.cursor/hooks/examples/mcp-hooks.example.json](../../.cursor/hooks/examples/mcp-hooks.example.json).

## See also

- [QUICK-REFERENCE.md](../../docs/QUICK-REFERENCE.md) — `beforeMCPExecution` / `afterMCPExecution`
- [ADVANCED-USAGE.md](../../docs/ADVANCED-USAGE.md) — Blocking (exit 2), audit logging, prompt-based hooks
- [release-with-approval.md](release-with-approval.md) — Human-in-the-loop release
- [human-in-the-loop.md](human-in-the-loop.md) — HITL pattern
