# Agent framework examples

This folder documents **agent frameworks**: repeatable workflows that combine subagents and skills in a fixed order.

**Hands-on:** Step-by-step exercises **1–20** (including MCP, tools/shell, project vibe master, and local file memory) live in [docs/EXERCISES.md](../../docs/EXERCISES.md) with [docs/LEARNING-SCHEDULE.md](../../docs/LEARNING-SCHEDULE.md).

| File | Framework | Entry point |
|------|-----------|-------------|
| [feature-development.md](feature-development.md) | Plan → implement → verify | `/feature-development` |
| [bugfix-and-verify.md](bugfix-and-verify.md) | Debug → fix → verify | `/bugfix-and-verify` |
| [security-review.md](security-review.md) | Audit + optional deep review | `/security-audit` (optional **security-auditor** subagent) |
| [research-plan-implement.md](research-plan-implement.md) | Research → plan → implement | `/research-plan-implement` |
| **[release-with-approval.md](release-with-approval.md)** | **Release with human approval (HITL)** | **`/release-with-approval`** |
| **[idea-to-completion.md](idea-to-completion.md)** | **Rough idea → completion (loop + HITL)** | **`/idea-to-completion`** |
| **[agile-project-lifecycle.md](agile-project-lifecycle.md)** | **Full agile lifecycle (Replit-style)** | **`/agile-project-lifecycle`** |
| [human-in-the-loop.md](human-in-the-loop.md) | Human-in-the-loop pattern | — (pattern doc) |
| **[mcp-docs-and-implement.md](mcp-docs-and-implement.md)** | **MCP docs → plan → implement (advanced)** | `/mcp-docs-and-implement` |
| **[mcp-hooks-audit.md](mcp-hooks-audit.md)** | **MCP hooks: audit and gate (advanced)** | hooks.json + `.cursor/hooks/advanced/mcp-audit.sh`, `.cursor/hooks/examples/mcp-hooks.example.json` |
| **[agile-project-lifecycle-mcp.md](agile-project-lifecycle-mcp.md)** | **Agile lifecycle + MCP (advanced)** | `/agile-project-lifecycle-mcp` |
| **[tools-and-shell-calling.md](tools-and-shell-calling.md)** | **Shell, hooks, MCP tools (learning)** | **`/tool-script-calling`** |
| **[local-file-memory.md](local-file-memory.md)** | **Persisted context in Markdown** (read/update across chats) | **`/local-file-memory`** |
| **[local-file-memory-template/](local-file-memory-template/)** | Starter `MEMORY.md` → copy e.g. to `.cursor/agent-memory/` | *(used by `/local-file-memory`)* |
| **[project-vibe-master-workflow.md](project-vibe-master-workflow.md)** | **Full stack: rules + scripts + MCP + hooks + subagents + HITL + review/deploy + on-disk state (advanced)** | **`/project-vibe-master-workflow`** |
| **[`.cursor/skills/project-vibe-master-workflow/initial-state/`](../../.cursor/skills/project-vibe-master-workflow/initial-state/)** | **Split state templates** (`meta`, `progress`, `gates`, `slices/`, …) → copy to `.cursor/project-vibe-master/` | *(bundled in `/project-vibe-master-workflow` skill)* |
| **[`.cursor/skills/project-vibe-master-workflow/data/`](../../.cursor/skills/project-vibe-master-workflow/data/)** | Optional **generated** practice artifacts (not resume state) | *(same skill)* |
| **[project-vibe-master-state.template.md](project-vibe-master-state.template.md)** | Pointer to `initial-state/` + `data/` (legacy one-file link) | — |

**Real business use cases:** [release-with-approval.md](release-with-approval.md) (single approval gate). [idea-to-completion.md](idea-to-completion.md) (plan gate + implement-verify loop). [agile-project-lifecycle.md](agile-project-lifecycle.md) — **project-level** full agile lifecycle: requirements → develop → **unit → integration → e2e** tests → **feedback loop** with HITL until completion (Replit-style).

**Advanced (MCP):** Dedicated **skills** `/mcp-docs-and-implement`, `/agile-project-lifecycle-mcp`; **rule** `@mcp-patterns` ([.cursor/rules/mcp-patterns.mdc](../../.cursor/rules/mcp-patterns.mdc)); **agent** [mcp-docs-helper](../../.cursor/agents/mcp-docs-helper.md); **hooks** [.cursor/hooks/examples/mcp-hooks.example.json](../../.cursor/hooks/examples/mcp-hooks.example.json), [.cursor/hooks/advanced/mcp-audit.sh](../../.cursor/hooks/advanced/mcp-audit.sh). [mcp-docs-and-implement.md](mcp-docs-and-implement.md), [mcp-hooks-audit.md](mcp-hooks-audit.md), [agile-project-lifecycle-mcp.md](agile-project-lifecycle-mcp.md). **MCP server setup:** [../mcp-servers/README.md](../mcp-servers/README.md), [.cursor/mcp.json.example](../../.cursor/mcp.json.example).

**Tools / shell (learning):** Skill **`/tool-script-calling`**, scripts [../scripts/](../scripts/), pattern [tools-and-shell-calling.md](tools-and-shell-calling.md). **project-docs** MCP adds `list_example_scripts` (see [../mcp-servers/README.md](../mcp-servers/README.md)).

**Local file memory:** [local-file-memory.md](local-file-memory.md) — lightweight Markdown “memory” (decisions, open questions); do this **before** the full master workflow. Template: [local-file-memory-template/](local-file-memory-template/).

**Master orchestration (advanced):** [project-vibe-master-workflow.md](project-vibe-master-workflow.md) — single narrative combining agile+MCP patterns, shell demos, optional hooks, all major subagents, release-style HITL, and **split** on-disk state: template in [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../../.cursor/skills/project-vibe-master-workflow/initial-state/), optional generated files in [`data/`](../../.cursor/skills/project-vibe-master-workflow/data/) (builds on the same persistence idea as local file memory).

Full overview and customization: [docs/AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md).
