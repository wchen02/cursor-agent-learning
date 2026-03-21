# Agent framework: Project vibe master workflow (advanced, full stack)

**Advanced.** One **idealized project-level** runbook that **combines every technique** demonstrated across this repo: **rules**, **safe shell scripts**, **MCP** (with schema-first discipline), **hooks** (shell + MCP), **all primary subagents**, **human-in-the-loop** at multiple gates, and **quality/ship skills**. Use for learning end-to-end orchestration or when you want a single narrative instead of picking frameworks one by one.

> **Entry point:** **`/project-vibe-master-workflow`** — [.cursor/skills/project-vibe-master-workflow/SKILL.md](../../.cursor/skills/project-vibe-master-workflow/SKILL.md)  
> **Technique map:** [.cursor/skills/project-vibe-master-workflow/reference.md](../../.cursor/skills/project-vibe-master-workflow/reference.md)  
> **Learn first (recommended):** one Markdown memory file + **`/local-file-memory`** — [local-file-memory.md](local-file-memory.md) (exercise **19** in [EXERCISES.md](../../docs/EXERCISES.md)); same persistence idea, single file.  
> **This workflow (exercise 20):** **split** on-disk state — copy [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../../.cursor/skills/project-vibe-master-workflow/initial-state/) → **`.cursor/project-vibe-master/`**. Optional generated artifacts → **`.cursor/skills/project-vibe-master-workflow/data/`**. Pointer: [project-vibe-master-state.template.md](project-vibe-master-state.template.md)

This document **does not modify** any existing skill, rule, subagent, or hook; it only **references** them.

---

## On-disk state: resume anytime (split files)

Progress lives in **`.cursor/project-vibe-master/`** as **several small Markdown files** so logs and slices do not become one unreadable document.

1. **Create once** — Copy the whole folder [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../../.cursor/skills/project-vibe-master-workflow/initial-state/) to `.cursor/project-vibe-master/`.
2. **Layout** — `README.md` (read order + “which file to edit”), `meta.md`, `progress.md` (snapshot + phase checklist), `gates.md`, `backlog.md`, `sessions.md`, and `slices/` (one file per slice + `slices/README.md` index).
3. **Every agent run** — Read **README.md** then **meta** → **progress** → **gates** → **slices** index → **only the active slice file(s)**; summarize **done vs remaining** and continue from the **first incomplete** step.
4. **After work** — Update the **narrowest** file: slice work touches **only** `slices/NN-slug.md`; gate decisions go to **gates.md** + **progress.md**; session summaries prepend **sessions.md**; bump **Last updated** in **meta.md**.
5. **At HITL stops** — Set **Blocked on** in **progress.md** before stopping.

You can open **`progress.md`** for a dashboard, **`gates.md`** for approvals, and **one slice file** for deep detail—without loading everything at once.

**Legacy:** An old single file `.cursor/project-vibe-master-state.md` can be migrated into this folder layout if you still have it.

---

## What this combines

| Technique | Where it appears in the flow | Existing pointers |
|-----------|------------------------------|-------------------|
| **Rules** | Conventions + MCP + HITL | `@general-conventions`, `@mcp-patterns`, `@human-in-the-loop`, optional `@typescript-patterns`, `@api-conventions` |
| **Shell / scripts** | Pre-flight orientation | [examples/scripts/](../scripts/), [tools-and-shell-calling.md](tools-and-shell-calling.md), **`/tool-script-calling`** |
| **MCP** | Discovery, planning, implement, verify | **`/mcp-docs-and-implement`**, **`/agile-project-lifecycle-mcp`**, **mcp-docs-helper** subagent, [mcp-docs-and-implement.md](mcp-docs-and-implement.md), [examples/mcp-servers/README.md](../mcp-servers/README.md) |
| **Hooks** | Optional audit/gate around shell and MCP | [.cursor/hooks/README.md](../../.cursor/hooks/README.md), [mcp-hooks-audit.md](mcp-hooks-audit.md), `mcp-hooks.example.json`, `mcp-audit.sh` |
| **Subagents** | Research, plan, debug, verify, security, docs | **explore** (Cursor built-in), **planner**, **debugger**, **verifier**, **security-auditor**, **mcp-docs-helper** (custom definitions in [.cursor/agents/](../../.cursor/agents/)) |
| **HITL** | Requirements, each iteration, final release | [human-in-the-loop.md](human-in-the-loop.md), **`/release-with-approval`**, **`/idea-to-completion`**, **`/agile-project-lifecycle`** |
| **Other skills** | Security baseline, review, deploy | **`/security-audit`**, **`/code-review`**, **`/deploy-checklist`** |

---

## End-to-end diagram

```
                         ┌──────────────────────────────────────┐
                         │  PHASE 0: PRE-FLIGHT                  │
                         │  Rules + optional shell demos + MCP   │
                         │  (list_example_scripts, doc fetch)    │
                         │  Hooks: shell/MCP if user enabled     │
                         └─────────────────┬────────────────────┘
                                           ↓
                         ┌──────────────────────────────────────┐
                         │  PHASE 1: DISCOVERY & REQUIREMENTS    │
                         │  explore + MCP + optional security    │
                         └─────────────────┬────────────────────┘
                                           ↓
                    ═══════  GATE 1 (HITL): APPROVE REQUIREMENTS  ═══════
                                           ↓
                         ┌──────────────────────────────────────┐
                         │  PHASE 2: PLAN SLICES (planner)       │
                         │  Optional MCP for API/library scope   │
                         └─────────────────┬────────────────────┘
                                           ↓
         ┌────────────────────────────────────────────────────────────────┐
         │  PHASE 3: PER-SLICE LOOP (repeat until Complete / final OK)   │
         │  Develop (MCP) → unit → integration → e2e/manual               │
         │  If failing: debugger → fix (mini bugfix-and-verify)          │
         │  verifier → optional MCP compliance check                      │
         └───────────────────────────────┬────────────────────────────────┘
                                         ↓
                    ═══════  GATE 2 (HITL): ITERATION FEEDBACK  ═══════
                                         ↓
                         ┌──────────────────────────────────────┐
                         │  PHASE 4: QUALITY & SHIP PREP        │
                         │  /code-review + security-auditor*    │
                         │  /deploy-checklist                   │
                         └─────────────────┬────────────────────┘
                                           ↓
                    ═══════  GATE 3 (HITL): RELEASE / HANDOFF  ═══════
                    (same pattern as release-with-approval)
                                           ↓
                         Completion notes — no deploy unless asked
```

\* **security-auditor** when auth, payments, or PII are in scope.

---

## How to run (prompt template)

Use **`/project-vibe-master-workflow`**, then describe the project. Optionally add:

- “Apply `@mcp-patterns`; use **project-docs** / Context7 / Stripe MCP where relevant.”
- “I have **beforeShellExecution** and **beforeMCPExecution** hooks enabled — respect denials and logs.”
- “Run **`./examples/scripts/demo-info.sh`** once for orientation.”
- “**Resume** — read `.cursor/project-vibe-master/` and continue.” *(If the folder exists, the skill does this automatically.)*
- “**Save exports** to `.cursor/skills/project-vibe-master-workflow/data/` (practice artifacts only; resume state stays in `.cursor/project-vibe-master/`).”

The agent should follow the skill phases and **stop at each gate** until you reply with the exact phrases the skill expects.

---

## How this relates to other frameworks

| If you only need… | Prefer… |
|-------------------|---------|
| Plan → implement → verify | **`/feature-development`** |
| Bug → fix → verify | **`/bugfix-and-verify`** |
| Research first | **`/research-plan-implement`** |
| Full agile + tests + HITL | **`/agile-project-lifecycle`** or **`/agile-project-lifecycle-mcp`** |
| MCP-heavy product build | **`/agile-project-lifecycle-mcp`** |
| Ship with one approval gate | **`/release-with-approval`** |
| Idea → plan gate → loop | **`/idea-to-completion`** |
| Shell vs hooks vs MCP | **`/tool-script-calling`** |

**Project vibe master** is the **superset narrative**: same ingredients, **one ordered story** from empty context to ship-ready handoff.

---

## See also

- [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../../.cursor/skills/project-vibe-master-workflow/initial-state/) — State **folder** template (copy to `.cursor/project-vibe-master/`)
- [`.cursor/skills/project-vibe-master-workflow/data/`](../../.cursor/skills/project-vibe-master-workflow/data/) — Generated artifacts from practice (not resume state)
- [project-vibe-master-state.template.md](project-vibe-master-state.template.md) — Short pointer for old links
- [docs/AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md) — Full framework index
- [agile-project-lifecycle-mcp.md](agile-project-lifecycle-mcp.md) — Agile + MCP detail
- [mcp-hooks-audit.md](mcp-hooks-audit.md) — MCP hook audit/gate
- [VIBE-CODING-GUIDE.md](../../docs/VIBE-CODING-GUIDE.md) — Concepts
