#!/usr/bin/env bash
# Advanced example: block risky shell commands. Exit 2 = block the action.
# Register in hooks.json under beforeShellExecution. Optional: use "matcher" to run only for certain commands.
# Requires jq. If jq is missing, the hook exits 0 (allow) to avoid locking the user out.

payload=$(cat)
command=$(echo "$payload" | jq -r '.command // .arguments[0] // empty' 2>/dev/null || true)

if [ -z "$command" ]; then
  exit 0
fi

# Patterns that should be blocked (customize for your environment)
block_patterns=(
  'rm\s+-rf\s+/'
  'rm\s+-rf\s+/\s'
  ':\s*\{\s*:\s*\|'
  'curl\s+.*\s+\|\s*(bash|sh)\s'
  'wget\s+.*\s+-O\s+-\s*\|\s*(bash|sh)'
)

for pattern in "${block_patterns[@]}"; do
  if echo "$command" | grep -qE "$pattern"; then
    echo "{\"permission\": \"deny\", \"reason\": \"Blocked by hook: command matches risky pattern\"}" >&2
    exit 2
  fi
done

exit 0
