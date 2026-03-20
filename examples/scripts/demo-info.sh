#!/usr/bin/env bash
# Safe demo output for agent shell / hook exercises. No network, no writes.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
printf '{"example":"demo-info","script_dir":"%s","ok":true}\n' "$SCRIPT_DIR"
