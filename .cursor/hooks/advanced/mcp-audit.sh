#!/usr/bin/env bash
# MCP audit hook: log every MCP tool call (audit-only; does not block).
# Register in .cursor/hooks.json under beforeMCPExecution and/or afterMCPExecution.
# Exit 0 so the MCP tool always runs. See examples/agent-frameworks/mcp-hooks-audit.md.
# To block a tool, exit 2 (and optionally output {"permission": "deny"} to stderr).

set -e
payload=$(cat)
timestamp=$(date -u '+%Y-%m-%dT%H:%M:%SZ')
event="${CURSOR_HOOK_EVENT:-unknown}"
logdir=".cursor/hooks/advanced"
logfile="${logdir}/mcp-audit.log"

mkdir -p "$logdir"

# Try to extract server and tool name from JSON (Cursor may send e.g. server, toolName, arguments)
if command -v jq >/dev/null 2>&1; then
  server=$(echo "$payload" | jq -r '.server // .serverName // ""' 2>/dev/null || true)
  tool=$(echo "$payload" | jq -r '.toolName // .tool // .name // ""' 2>/dev/null || true)
  line="[${timestamp}] event=${event} server=${server} tool=${tool}"
else
  line="[${timestamp}] event=${event} payload=${payload}"
fi

echo "$line" >> "$logfile"
exit 0
