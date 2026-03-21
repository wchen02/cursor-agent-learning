# Vibe Coding Quick Reference

Paths, syntax, and hook events in one place.

---

## Paths

| What | Project | User (global) |
|------|---------|----------------|
| **Rules** | `.cursor/rules/*.mdc` or `*.md` | (User rules in Cursor Settings) |
| **Skills** | `.cursor/skills/<name>/SKILL.md` or `.agents/skills/<name>/SKILL.md` | `~/.cursor/skills/<name>/SKILL.md` (also `.claude/` / `.codex/` paths for compatibility) |
| **Subagents** | `.cursor/agents/<name>.md` | `~/.cursor/agents/<name>.md` |
| **Hooks config** | `.cursor/hooks.json` | `~/.cursor/hooks.json` |
| **Hook scripts** | `.cursor/hooks/*.sh` (or any executable) | `~/.cursor/hooks/*.sh` |
| **AGENTS.md** | Project root or any subdirectory | — |

---

## Available Rules and Skills

### Rules

| Rule | Description | Use |
|------|-------------|-----|
| `general-conventions` | General coding conventions and project context | Always applied |
| `api-conventions` | API and route conventions; shared request/response and error-handling patterns | Applied to API/route files |
| `typescript-patterns` | TypeScript and JavaScript patterns for this project | Applied to TS/JS files |
| `human-in-the-loop` | When and how to use HITL in agent workflows | Apply before merge, deploy, release, or security fixes |
| `mcp-patterns` | MCP usage for agent-framework MCP examples | Apply when running MCP workflows or editing MCP examples |

Use `@rule-name` to manually invoke a rule.

### Skills (this repo)

`agile-project-lifecycle` · `agile-project-lifecycle-mcp` · `bugfix-and-verify` · `code-review` · `deploy-checklist` · `feature-development` · `idea-to-completion` · `local-file-memory` · `mcp-docs-and-implement` · `project-vibe-master-workflow` · `release-with-approval` · `research-plan-implement` · `security-audit` · `tool-script-calling`

Each skill’s **description and steps:** `.cursor/skills/<name>/SKILL.md`. **When to use which:** [AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md#summary-table).

Use `/skill-name` or `@skill-name` to invoke a skill.

### Subagents (this repo)

| Subagent | Description |
|----------|-------------|
| `planner` | Technical plans and task breakdowns (readonly) |
| `verifier` | Validates that completed work is functional |
| `debugger` | Root cause and minimal fix suggestions for errors and test failures |
| `security-auditor` | Security-focused review (readonly) |
| `mcp-docs-helper` | Fetches and summarizes docs or schema via MCP (readonly) |

Use `/subagent-name` or “Use the … subagent to …” (see each file under `.cursor/agents/`).

---

## Rule frontmatter (.mdc)

```yaml
---
description: "Short description (used for Apply Intelligently)"
globs: "**/*.ts,**/*.tsx"   # optional; for Apply to Specific Files
alwaysApply: true          # optional; default false
---
```

- **Always Apply:** `alwaysApply: true` (no globs needed).
- **Apply to specific files:** set `globs`, `alwaysApply: false` or omit.
- **Apply manually:** no globs, `alwaysApply: false`; use `@rule-name` in chat.

---

## Skill frontmatter (SKILL.md)

```yaml
---
name: my-skill
description: What it does. Use when [trigger scenarios].
---
```

- Invoke: `/my-skill` or `@my-skill` in Agent chat.

---

## Subagent frontmatter (.cursor/agents/name.md)

```yaml
---
name: my-agent
description: When to delegate to this agent.
model: inherit   # or "fast" or model ID
readonly: false  # true = no writes
is_background: false
---
```

- Invoke: `/my-agent do something` or “Use the my-agent subagent to …”.

---

## Hooks: events (Agent)

| Event | When |
|-------|------|
| `sessionStart` | Agent session starts |
| `sessionEnd` | Agent session ends |
| `beforeSubmitPrompt` | Before user prompt is submitted |
| `beforeReadFile` | Before agent reads a file |
| `afterFileEdit` | After agent edits a file |
| `beforeShellExecution` | Before shell command runs |
| `afterShellExecution` | After shell command runs |
| `beforeMCPExecution` | Before MCP tool runs |
| `afterMCPExecution` | After MCP tool runs |
| `subagentStart` | Subagent (Task) starts |
| `subagentStop` | Subagent (Task) stops |
| `preToolUse` / `postToolUse` / `postToolUseFailure` | Around any tool use |
| `afterAgentResponse` / `afterAgentThought` | After agent output |
| `stop` | Agent completion |
| `preCompact` | Before context compaction |

**Tab (inline):** `beforeTabFileRead`, `afterTabFileEdit`.

---

## Hooks: config (hooks.json)

```json
{
  "version": 1,
  "hooks": {
    "afterFileEdit": [{ "command": ".cursor/hooks/format.sh" }],
    "beforeShellExecution": [
      {
        "command": ".cursor/hooks/approve-shell.sh",
        "timeout": 30,
        "matcher": "curl|wget"
      }
    ]
  }
}
```

- **Project:** paths relative to project root (e.g. `.cursor/hooks/format.sh`).
- **User (~/.cursor/):** paths relative to `~/.cursor/` (e.g. `./hooks/format.sh`).
- **Exit code 2** = block the action; other failures = fail-open (action proceeds).

---

## Slash commands (built-in)

- `/create-rule` — Create a new rule from chat.
- `/create-skill` — Create a new skill from chat.
- `/migrate-to-skills` — Convert eligible rules/commands to skills.
- `/skill-name` — Run a skill (e.g. `/deploy-checklist`, `/code-review`, `/tool-script-calling`).
- `/agent-name` — Invoke a subagent (e.g. `/verifier`, `/debugger`).

---

## Links

- **[Official Cursor documentation](CURSOR-OFFICIAL-DOCS.md)** — hub, rules, skills, subagents, hooks, MCP, changelog.
- [Full guide](VIBE-CODING-GUIDE.md)
- [Advanced usage](ADVANCED-USAGE.md)
- [Agent framework examples](AGENT-FRAMEWORK-EXAMPLES.md)
- [Exercises](EXERCISES.md)
- [Learning schedule](LEARNING-SCHEDULE.md)
- [Verification guide](VERIFICATION.md)
- [Tips and tricks](TIPS-AND-TRICKS.md)
- [Troubleshooting](TROUBLESHOOTING.md)
- [Cross-agent comparison](CROSS-AGENT-COMPARISON.md) (Cursor vs Claude, Windsurf, Copilot)
- [Cursor docs hub](https://cursor.com/docs/)
- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Skills](https://cursor.com/docs/skills) · [Skills in chat](https://cursor.com/docs/agent/chat/commands)
- [Cursor Subagents](https://cursor.com/docs/agent/subagents)
- [Cursor Hooks](https://cursor.com/docs/hooks)
- [MCP](https://cursor.com/docs/context/mcp)
