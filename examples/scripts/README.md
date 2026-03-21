# Example scripts (agent / hook exercises)

**Index:** [examples/README.md](../README.md) (this folder = shell demos).

Small **read-only** scripts the agent can run via the **shell tool** to practice **tool/script calling** without touching production systems.

| Script | What it does |
|--------|----------------|
| [`demo-info.sh`](demo-info.sh) | Prints a short JSON line (safe to parse in demos). |
| [`count-docs-md.sh`](count-docs-md.sh) | Counts top-level `.md` files in `docs/` (relative to repo root). |

## Run from repo root

```bash
chmod +x examples/scripts/*.sh   # once
./examples/scripts/demo-info.sh
./examples/scripts/count-docs-md.sh
```

## How this fits the learning repo

- **Shell tool** — The agent runs these paths explicitly (user-approved in Cursor).
- **Hooks** — Pair with `beforeShellExecution` / `afterShellExecution` (see [tools-and-shell-calling.md](../agent-frameworks/tools-and-shell-calling.md)).
- **Skills** — A skill can say “run `examples/scripts/count-docs-md.sh` and summarize” ([tool-script-calling skill](../../.cursor/skills/tool-script-calling/SKILL.md)).
- **MCP** — The **project-docs** server exposes `list_example_scripts` to fetch this README via MCP (no script execution on the server).

See [tools-and-shell-calling.md](../agent-frameworks/tools-and-shell-calling.md) for the full pattern.
