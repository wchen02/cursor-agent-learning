#!/usr/bin/env bash
# Example hook: runs when an agent session starts.
# Can inject context by printing JSON to stdout (see Cursor hooks docs for schema).

# Consume stdin
cat > /dev/null

# Optional: output extra context for the agent (format depends on Cursor version)
# echo '{"context": "Session started at $(date -Iseconds)"}'

exit 0
