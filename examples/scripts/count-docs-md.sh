#!/usr/bin/env bash
# Count top-level Markdown files in docs/ (read-only). Repo root = parent of examples/.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DOCS="$ROOT/docs"
if [[ ! -d "$DOCS" ]]; then
  echo "count-docs-md: docs/ not found at $DOCS"
  exit 1
fi
# shellcheck disable=SC2012
n=$(ls -1 "$DOCS"/*.md 2>/dev/null | wc -l | tr -d ' ')
echo "count-docs-md: top-level .md files in docs/: $n"
