# Example hooks

These scripts are **examples** for learning. They read JSON from stdin and exit 0.

- **example-after-edit.sh** — Runs after the agent edits a file (see `hooks.json` → `afterFileEdit`).
- **example-session-start.sh** — Runs when an agent session starts.

To enable more events, edit `.cursor/hooks.json` and add commands for the events listed in `docs/QUICK-REFERENCE.md`. Exit code **2** blocks the action; other non-zero exit codes are treated as hook failure but the action still proceeds (fail-open).

Make any new script executable: `chmod +x .cursor/hooks/your-script.sh`.

---

## MCP hooks (for MCP examples only)

For **MCP examples** (mcp-docs-and-implement, mcp-hooks-audit, agile-project-lifecycle-mcp), use these dedicated hooks:

- **Script:** [hooks/advanced/mcp-audit.sh](advanced/mcp-audit.sh) — logs each MCP tool call (audit-only; does not block).
- **Example config:** [hooks/examples/mcp-hooks.example.json](examples/mcp-hooks.example.json) — copy `beforeMCPExecution` / `afterMCPExecution` into `.cursor/hooks.json`.
- **Rule:** `@mcp-patterns` or [.cursor/rules/mcp-patterns.mdc](../rules/mcp-patterns.mdc) — when to use MCP, server setup, and hook wiring.
- **Written workflow:** [examples/agent-frameworks/mcp-hooks-audit.md](../../examples/agent-frameworks/mcp-hooks-audit.md).
