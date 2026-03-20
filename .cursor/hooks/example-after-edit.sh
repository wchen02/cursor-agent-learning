#!/usr/bin/env bash
# Example hook: runs after the agent edits a file.
# Reads JSON from stdin. Exit 0 = success; exit 2 = block the action.

# Consume stdin (Cursor sends hook payload as JSON)
payload=$(cat)
# Optional: log for learning (comment out in production)
# echo "[afterFileEdit] $payload" >> /tmp/vibe-coding-hooks.log

# You could run a formatter here, e.g.:
# prettier --write "$edited_file"
# Or run a linter and exit 2 if it fails to block the edit.

exit 0
