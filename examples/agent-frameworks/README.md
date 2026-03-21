# Agent framework examples

This folder documents **agent frameworks**: repeatable workflows that combine subagents and skills in a fixed order. Files here are **markdown runbooks**; skills live under `.cursor/skills/`.

**Hands-on:** Exercises **1–20** in [docs/EXERCISES.md](../../docs/EXERCISES.md) · day plan [docs/LEARNING-SCHEDULE.md](../../docs/LEARNING-SCHEDULE.md) · full narrative [docs/AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md) · parent index [examples/README.md](../README.md).

---

## 1. Core delivery

Single-task flows: plan, fix, research, or audit without full product lifecycle.

| File | Framework | Entry point |
|------|-----------|-------------|
| [feature-development.md](feature-development.md) | Plan → implement → verify | `/feature-development` |
| [bugfix-and-verify.md](bugfix-and-verify.md) | Debug → fix → verify | `/bugfix-and-verify` |
| [research-plan-implement.md](research-plan-implement.md) | Research → plan → implement | `/research-plan-implement` |
| [security-review.md](security-review.md) | Audit + optional deep review | `/security-audit` (optional **security-auditor** subagent) |

---

## 2. Human gates & product lifecycle

Stopping points for human approval, multi-gate ideas, or full agile loops (requirements → tests → feedback).

| File | Framework | Entry point |
|------|-----------|-------------|
| [human-in-the-loop.md](human-in-the-loop.md) | HITL pattern (concept) | — (pattern doc) |
| [release-with-approval.md](release-with-approval.md) | Release with human approval | `/release-with-approval` |
| [idea-to-completion.md](idea-to-completion.md) | Rough idea → completion (loop + HITL) | `/idea-to-completion` |
| [agile-project-lifecycle.md](agile-project-lifecycle.md) | Full agile lifecycle (Replit-style) | `/agile-project-lifecycle` |

**Real business use cases:** [release-with-approval.md](release-with-approval.md) (one approval gate). [idea-to-completion.md](idea-to-completion.md) (plan gate + implement-verify loop). [agile-project-lifecycle.md](agile-project-lifecycle.md) — project-level: requirements → develop → **unit → integration → e2e** → **feedback loop + HITL** until completion.

---

## 3. Context on disk (Markdown state)

Persist decisions and progress in normal files; scale from one memory file to split templates.

| File / path | What it is | Entry point |
|-------------|------------|-------------|
| [local-file-memory.md](local-file-memory.md) | One (or few) Markdown files across chats | **`/local-file-memory`** |
| [local-file-memory-template/](local-file-memory-template/) | Starter `MEMORY.md` (copy e.g. to `.cursor/agent-memory/`) | *(used by `/local-file-memory`)* |
| [project-vibe-master-workflow.md](project-vibe-master-workflow.md) | Full stack + split on-disk state | **`/project-vibe-master-workflow`** |
| [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../../.cursor/skills/project-vibe-master-workflow/initial-state/) | Template tree → copy to `.cursor/project-vibe-master/` | *(bundled in skill)* |
| [`.cursor/skills/project-vibe-master-workflow/data/`](../../.cursor/skills/project-vibe-master-workflow/data/) | Optional generated practice artifacts | *(same skill)* |
| [project-vibe-master-state.template.md](project-vibe-master-state.template.md) | Pointer to `initial-state/` + `data/` (legacy one-file link) | — |

**Order:** Do [local-file-memory.md](local-file-memory.md) **before** [project-vibe-master-workflow.md](project-vibe-master-workflow.md) — same persistence idea, single file vs split state + full orchestration.

---

## 4. MCP, hooks & shell tooling

External tools, hook gates, and safe shell demos (often needs [../mcp-servers/README.md](../mcp-servers/README.md) + `.cursor/mcp.json`).

| File | Framework | Entry point |
|------|-----------|-------------|
| [mcp-docs-and-implement.md](mcp-docs-and-implement.md) | MCP docs → plan → implement | `/mcp-docs-and-implement` |
| [mcp-hooks-audit.md](mcp-hooks-audit.md) | MCP hooks: audit and gate | `hooks.json` + `.cursor/hooks/advanced/mcp-audit.sh`, `.cursor/hooks/examples/mcp-hooks.example.json` |
| [agile-project-lifecycle-mcp.md](agile-project-lifecycle-mcp.md) | Agile lifecycle + MCP | `/agile-project-lifecycle-mcp` |
| [tools-and-shell-calling.md](tools-and-shell-calling.md) | Shell, hook scripts, MCP tool discovery | **`/tool-script-calling`** |

**Cross-links:** **Rule** `@mcp-patterns` ([.cursor/rules/mcp-patterns.mdc](../../.cursor/rules/mcp-patterns.mdc)) · **agent** [mcp-docs-helper](../../.cursor/agents/mcp-docs-helper.md) · **scripts** [../scripts/](../scripts/) · **MCP setup** [../mcp-servers/README.md](../mcp-servers/README.md), [.cursor/mcp.json.example](../../.cursor/mcp.json.example).

---

## 5. Quick map: skill → doc

| Skill / command | Doc |
|-----------------|-----|
| `/feature-development` | [feature-development.md](feature-development.md) |
| `/bugfix-and-verify` | [bugfix-and-verify.md](bugfix-and-verify.md) |
| `/research-plan-implement` | [research-plan-implement.md](research-plan-implement.md) |
| `/security-audit` | [security-review.md](security-review.md) |
| `/release-with-approval` | [release-with-approval.md](release-with-approval.md) |
| `/idea-to-completion` | [idea-to-completion.md](idea-to-completion.md) |
| `/agile-project-lifecycle` | [agile-project-lifecycle.md](agile-project-lifecycle.md) |
| `/agile-project-lifecycle-mcp` | [agile-project-lifecycle-mcp.md](agile-project-lifecycle-mcp.md) |
| `/mcp-docs-and-implement` | [mcp-docs-and-implement.md](mcp-docs-and-implement.md) |
| `/tool-script-calling` | [tools-and-shell-calling.md](tools-and-shell-calling.md) |
| `/local-file-memory` | [local-file-memory.md](local-file-memory.md) |
| `/project-vibe-master-workflow` | [project-vibe-master-workflow.md](project-vibe-master-workflow.md) |

Full overview and customization: [docs/AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md).
