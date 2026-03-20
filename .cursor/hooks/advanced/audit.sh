#!/usr/bin/env bash
# Advanced example: audit log hook. Appends every invocation to a log file.
# Register in .cursor/hooks.json for events you want to audit (e.g. afterFileEdit, beforeShellExecution).
# Does not block; exit 0 so the action always proceeds.

set -e
payload=$(cat)
timestamp=$(date -u '+%Y-%m-%dT%H:%M:%SZ')
event="${CURSOR_HOOK_EVENT:-unknown}"
logdir=".cursor/hooks/advanced"
logfile="${logdir}/audit.log"

mkdir -p "$logdir"
# One line per invocation: timestamp, event, payload (single line)
echo "[${timestamp}] event=${event} payload=${payload}" >> "$logfile"

exit 0
