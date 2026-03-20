# Pattern: Tools, shell, and script calling

How the agent **runs commands** and **calls tools** in Cursor: built-in **shell**, **hook scripts**, **skill-owned scripts**, and **MCP tools**.

## 1. Shell tool (terminal commands)

The agent uses the **shell / terminal** tool to run commands you approve. Typical flow:

1. Agent proposes a command (e.g. `npm test`, `./examples/scripts/demo-info.sh`).
2. You allow or edit it in the IDE.
3. Agent reads stdout/stderr and continues.

**Teaching example:** From the **repo root**, run the safe demos:

```bash
./examples/scripts/demo-info.sh
./examples/scripts/count-docs-md.sh
```

**Practice prompts:**

- “Run `examples/scripts/demo-info.sh` and tell me what JSON keys you see.”
- “Run `examples/scripts/count-docs-md.sh` and confirm the count matches `ls docs/*.md | wc -l`.”

Prefer **explicit paths** and **small scripts** over long one-liners so behavior is repeatable (see [Skill with a utility script](../../docs/ADVANCED-USAGE.md#skill-with-a-utility-script) in ADVANCED-USAGE).

---

## 2. Hook scripts around shell (`beforeShellExecution` / `afterShellExecution`)

Hooks can **audit**, **log**, or **block** shell commands before they run. Payload is JSON on stdin; **exit 2** (or deny permission per Cursor docs) blocks execution.

**Examples in this repo:**

| File | Role |
|------|------|
| [`.cursor/hooks/advanced/block-risky-shell.sh`](../../.cursor/hooks/advanced/block-risky-shell.sh) | Block patterns like `rm -rf /`, `curl \| bash`. |
| [`.cursor/hooks/advanced/audit.sh`](../../.cursor/hooks/advanced/audit.sh) | Append-only audit log, allow all. |

**Config:** [QUICK-REFERENCE.md](../../docs/QUICK-REFERENCE.md) — `hooks.json`, `matcher`, `timeout`.

**Flow:**

```
Agent requests shell command
        ↓
  beforeShellExecution (optional script or prompt hook)
        ↓
  Allow → command runs → afterShellExecution (optional)
        ↓
  Deny (exit 2) → command blocked; agent sees error
```

Combine with **exercise 9** in [EXERCISES.md](../../docs/EXERCISES.md): run a harmless script and confirm hooks still fire if registered.

---

## 3. MCP tools (different from shell)

**MCP tools** run inside an MCP **server process** (stdio or other transport), not as arbitrary user shell unless the server implements that (avoid arbitrary shell in MCP for learning).

**Pattern:**

1. **Check tool schema** first (e.g. `mcps/<server>/tools/<tool>.json` or Cursor’s MCP file system).
2. Call the tool with correct arguments.
3. Use **resources** for read-only blobs; **tools** for structured actions.

**This repo:** [project-docs](../../mcp-servers/README.md) exposes `get_docs`, `list_doc_topics`, and **`list_example_scripts`** (returns the [examples/scripts/README.md](../scripts/README.md) content so the agent can discover scripts **without** executing them on the server).

**Written workflows:** [mcp-docs-and-implement.md](mcp-docs-and-implement.md), [mcp-hooks-audit.md](mcp-hooks-audit.md). **Rule:** `@mcp-patterns`.

---

## 4. Skill entry point

Use the skill **`/tool-script-calling`** (`.cursor/skills/tool-script-calling/SKILL.md`) for a short ordered practice: shell demo scripts → optional hook mention → optional MCP `list_example_scripts`.

---

## Summary

| Mechanism | Who runs it | Typical use |
|-----------|-------------|-------------|
| **Shell tool** | Host / your machine (with approval) | Tests, `npm`, repo scripts under `examples/scripts/` |
| **Hook script** | Cursor before/after shell | Audit, block risky commands |
| **MCP tool** | MCP server | Docs, schemas, **read-only** catalog of scripts |

See also [QUICK-REFERENCE.md](../../docs/QUICK-REFERENCE.md) (hook events), [ADVANCED-USAGE.md](../../docs/ADVANCED-USAGE.md) (hooks, skill scripts), and [AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md) (section 9 — tools & shell).
