# Vibe Coding: Complete Learning Guide

This guide explains how to use **rules**, **skills**, **subagents**, **AGENTS.md**, and **hooks** in Cursor so you can code effectively with the AI agent.

---

## 1. Rules

**What they are:** Short, persistent instructions that Cursor injects into the agent’s context. Rules fix the “AI doesn’t remember” problem by giving every conversation the same baseline (style, conventions, patterns).

**Where they live:** `.cursor/rules/` as `.md` or `.mdc` files. Use `.mdc` when you want frontmatter (`description`, `globs`, `alwaysApply`).

**How they’re applied:**

| Type | When it runs |
|------|----------------|
| **Always Apply** | Every chat session |
| **Apply Intelligently** | When the agent thinks the rule is relevant (uses `description`) |
| **Apply to Specific Files** | When an open file matches `globs` (e.g. `**/*.ts`) |
| **Apply Manually** | When you @-mention the rule (e.g. `@my-rule`) |

**Best practices:**

- One concern per rule; keep each under ~50–500 lines.
- Reference files with `@filename` instead of pasting big blocks.
- Prefer concrete examples (“do this / not that”) over vague advice.
- Add rules when the agent keeps making the same kind of mistake.

**In this project:** See `.cursor/rules/general-conventions.mdc` and `.cursor/rules/typescript-patterns.mdc` for examples.

---

## 2. Skills

**What they are:** Reusable, step-by-step workflows. More detailed than rules and **invoked on demand** (not auto-injected into every chat).

**Where they live:** `.cursor/skills/your-skill-name/SKILL.md` (and optional `reference.md`, `examples.md`, `scripts/`).

**How to use them:**

- In chat: `/skill-name` (e.g. `/deploy-checklist`) or `@skill-name`.
- The agent reads the skill and follows the instructions.

**Rules vs skills:**

| Use rules when… | Use skills when… |
|-----------------|------------------|
| You want short, always-on guidelines | You want a repeatable procedure |
| Style, conventions, “how we code” | “Deploy to staging”, “run security audit”, “write tests” |
| Applied automatically (by type or file) | You invoke explicitly with `/` or `@` |

**Best practices:**

- Start with a clear purpose and when to use it (for the `description` in frontmatter).
- Keep the main `SKILL.md` under ~500 lines; put details in `reference.md` or `examples.md`.
- Use third-person descriptions so the agent can decide when to apply the skill.

**In this project:** See `.cursor/skills/deploy-checklist/` and `.cursor/skills/code-review/` for examples.

---

## 3. Subagents

**What they are:** Separate “mini-agents” with their own context. The main agent can delegate work to them (e.g. “explore codebase”, “run tests”, “verify this change”). Good for long or noisy tasks so the main chat stays focused.

**Where they live:** `.cursor/agents/name.md` (project) or `~/.cursor/agents/name.md` (user). Same idea in `.claude/agents/` and `.codex/agents/` for compatibility.

**Format:** Markdown file with YAML frontmatter:

```yaml
---
name: my-agent
description: When to use this agent (Agent reads this to decide delegation)
model: inherit   # or "fast" or a model ID
readonly: false  # true = no file edits, no state-changing shell
is_background: false
---
```

Then the prompt/instructions in the body.

**How to use them:**

- **Automatic:** The main agent can delegate based on your `description`.
- **Explicit:** `/agent-name do something` or “Use the verifier subagent to …”.

**When to use subagents vs skills:**

| Use subagents when… | Use skills when… |
|--------------------|------------------|
| You need a separate context (long research, many steps) | Single-purpose, one-shot workflow |
| Parallel work (e.g. “review API and update docs in parallel”) | Quick, repeatable action |
| You want an independent check (e.g. verifier) | No need for a separate context window |

**Built-in subagents:** Cursor has `explore` (codebase search), `bash` (shell), `browser` (MCP). You don’t configure these.

**In this project:** See `.cursor/agents/` — e.g. `verifier.md`, `debugger.md`, `planner.md`, `security-auditor.md`, `mcp-docs-helper.md`.

---

## 4. AGENTS.md

**What it is:** A single markdown file of project instructions. Simpler than maintaining many rule files; supported by Cursor and other tools (e.g. Claude Code, Windsurf).

**Where it lives:** Project root, or in subdirectories for nested instructions (e.g. `frontend/AGENTS.md`, `backend/AGENTS.md`). More specific paths override more general ones.

**When to use it:**

- You want one place to document “how this project works” for the AI.
- You prefer a single file over multiple rules.
- You want cross-tool compatibility.

**In this project:** See root `AGENTS.md` for a minimal example; [frontend/AGENTS.md](../frontend/AGENTS.md) shows nested instructions for a subdirectory.

---

## 5. Hooks

**What they are:** Scripts that run **before or after** specific agent actions (e.g. after file edit, before shell run). They get JSON on stdin and can return JSON on stdout. Exit code `2` = block the action; other failures = fail-open (action continues).

**Where they live:**

- Config: `.cursor/hooks.json` (project) or `~/.cursor/hooks.json` (user).
- Scripts: e.g. `.cursor/hooks/format.sh`, `.cursor/hooks/audit.sh`.

**Use cases:**

- Inject context at session start.
- Run formatters after file edits.
- Audit or block shell commands (e.g. block `rm -rf` or allow only read-only).
- Audit MCP or file access.
- Subagent lifecycle: `subagentStart` / `subagentStop`.

**Agent hook events (summary):**

- `sessionStart` / `sessionEnd`
- `beforeSubmitPrompt`
- `beforeReadFile` / `afterFileEdit`
- `beforeShellExecution` / `afterShellExecution`
- `beforeMCPExecution` / `afterMCPExecution`
- `subagentStart` / `subagentStop`
- `preToolUse` / `postToolUse` / `postToolUseFailure`
- `afterAgentResponse` / `afterAgentThought`, `stop`, `preCompact`

**In this project:** See `.cursor/hooks.json` and `.cursor/hooks/` for example config and scripts.

---

## 6. Commands (slash commands)

**What they are:** Typing `/` in Agent chat shows built-in and custom commands. **Skills** appear as slash commands (e.g. `/deploy-checklist`). There is also `/create-rule` and `/create-skill` to generate rules and skills from chat.

**Creating a “command”:** Add a skill; it becomes available as `/skill-name`. No separate “commands” config file—skills are the way you define custom commands.

---

## 7. Local file memory (persist across chats)

**What it is:** A **pattern**, not a separate Cursor product: you store notes the agent should remember next time in a **normal file** (usually Markdown under `.cursor/`, e.g. `.cursor/agent-memory/MEMORY.md`). New Agent chats do not see old thread history, but they **can read the file** if you ask—or if a **skill** tells them to read and update it after each session.

**Why it helps:** Captures **decisions**, **open questions**, and **constraints** you would otherwise re-type. Works well with git (reviewable, diffable). For a **single** memory log, one file is enough; for long projects, **split files** or the **`/project-vibe-master-workflow`** template ([`initial-state/`](../.cursor/skills/project-vibe-master-workflow/initial-state/) inside that skill) scale better.

**How to try it:** Skill **`/local-file-memory`**, write-up [local-file-memory.md](../examples/agent-frameworks/local-file-memory.md), exercise **19** in [EXERCISES.md](EXERCISES.md). Do not put secrets in memory files.

**Split state + full orchestration (advanced):** Skill **`/project-vibe-master-workflow`**, exercise **20** — copy [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../.cursor/skills/project-vibe-master-workflow/initial-state/) to `.cursor/project-vibe-master/`; optional practice artifacts in [`.cursor/skills/project-vibe-master-workflow/data/`](../.cursor/skills/project-vibe-master-workflow/data/). Write-up [project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md).

---

## 8. Putting it together

1. **Baseline behavior:** Use **AGENTS.md** or a few **rules** (e.g. “general-conventions”, “typescript-patterns”) so the agent always follows your style and structure.
2. **Procedures:** Add **skills** for workflows you run often (deploy, review, test, release).
3. **Heavy or parallel work:** Add **subagents** (verifier, debugger, reviewer) and invoke them by name or let the agent delegate.
4. **Safety and automation:** Use **hooks** to format, audit, or gate risky operations.
5. **Session-spanning context (optional):** Add a **memory file** and use **`/local-file-memory`** or “read memory before continuing” so new chats stay aligned with past decisions. For long product-style work with gates and many files, use **`/project-vibe-master-workflow`** and split state under `.cursor/project-vibe-master/` (template from the skill’s `initial-state/`).

Start small (e.g. one rule + one skill), then add more as you see repeated mistakes or repeated workflows.

---

## 9. Further reading

- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Skills / Commands](https://cursor.com/docs/agent/chat/commands)
- [Cursor Subagents](https://cursor.com/docs/agent/subagents)
- [Cursor Hooks](https://cursor.com/docs/hooks)
- [Quick Reference](QUICK-REFERENCE.md) (paths and syntax in this repo)
- [Exercises](EXERCISES.md) (hands-on tasks so learning sticks)
- [Learning schedule](LEARNING-SCHEDULE.md) (day-by-day map to exercise numbers)
- [Verification](VERIFICATION.md) (smoke tests and systematic checks)
- [Tips and tricks](TIPS-AND-TRICKS.md) — context, @-mentions, precedence, hooks, MCP
- [Troubleshooting](TROUBLESHOOTING.md) — when rules/skills/hooks don’t work
- [Cross-agent comparison](CROSS-AGENT-COMPARISON.md) — same concepts in Claude Code, Windsurf, Copilot; setup differences
- [Advanced Usage](ADVANCED-USAGE.md) (rule file refs, progressive disclosure, orchestrator subagents, blocking/audit hooks, nested AGENTS.md)
