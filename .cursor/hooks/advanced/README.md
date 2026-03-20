# Advanced hook examples

These scripts demonstrate **advanced** hook usage. They are optional; enable them by adding entries to `.cursor/hooks.json`.

## audit.sh

- **Purpose:** Log every hook invocation to `.cursor/hooks/advanced/audit.log`.
- **Use:** Add to any event you want to audit (e.g. `afterFileEdit`, `beforeShellExecution`, `sessionStart`).
- **Note:** `CURSOR_HOOK_EVENT` may be set by Cursor to the event name; if not, log shows "unknown". Script never blocks (exit 0).

## block-risky-shell.sh

- **Purpose:** Block shell commands that match dangerous patterns (e.g. `rm -rf /`, `curl | bash`).
- **Requires:** `jq` (to parse JSON). If `jq` is missing, the script exits 0 so the command is allowed (fail-open).
- **To enable:** Add to `beforeShellExecution` in `hooks.json`:

```json
"beforeShellExecution": [
  {
    "command": ".cursor/hooks/advanced/block-risky-shell.sh",
    "timeout": 5
  }
]
```

- **Optional:** Use `"matcher": "rm|curl|wget"` so the hook runs only for commands matching that regex, reducing overhead.

## mcp-audit.sh (MCP hooks)

- **Purpose:** Audit MCP tool calls: append each invocation to `.cursor/hooks/advanced/mcp-audit.log` with timestamp, event, server, and tool name. Does not block; exit 0 so the MCP tool always runs.
- **Use:** Add to `beforeMCPExecution` and/or `afterMCPExecution` in `hooks.json`. Example config: copy from `.cursor/hooks/examples/mcp-hooks.example.json` into your `hooks.json`.
- **To block a tool:** In a custom script, exit with code 2 (and optionally output `{"permission": "deny"}` to stderr) to deny the MCP call. See [examples/agent-frameworks/mcp-hooks-audit.md](../../examples/agent-frameworks/mcp-hooks-audit.md).
- **Written workflow:** [examples/agent-frameworks/mcp-hooks-audit.md](../../examples/agent-frameworks/mcp-hooks-audit.md).

Make scripts executable: `chmod +x .cursor/hooks/advanced/*.sh`
