# Vibe Coding Quick Reference

Paths, syntax, and hook events in one place.

---

## Paths

| What | Project | User (global) |
|------|---------|----------------|
| **Rules** | `.cursor/rules/*.mdc` or `*.md` | (User rules in Cursor Settings) |
| **Skills** | `.cursor/skills/<name>/SKILL.md` | `~/.cursor/skills/<name>/SKILL.md` |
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

### Skills

| Skill | Description |
|-------|-------------|
| `agile-project-lifecycle` | Full agile development lifecycle at project level: rough idea → requirements → development → unit/integration/e2e tests → feedback loop with human-in-the-loop until completion |
| `agile-project-lifecycle-mcp` | Full agile lifecycle with MCP: use MCP to fetch current docs/API schema during discovery and development |
| `bugfix-and-verify` | Fixes bugs or test failures using debugger → fix → verify |
| `code-review` | Review code for correctness, style, and maintainability |
| `deploy-checklist` | Run a pre-deploy checklist (tests, build, env) |
| `feature-development` | Implements a feature using plan → implement → verify |
| `idea-to-completion` | Takes a rough idea to project completion with research, plan, implement-verify loop, and human-in-the-loop gates |
| `local-file-memory` | Read and update a Markdown memory file in the repo for context across Agent chats |
| `mcp-docs-and-implement` | Implement using up-to-date docs or APIs via MCP |
| `project-vibe-master-workflow` | End-to-end project-level vibe workflow: template in skill `initial-state/`, resume under `.cursor/project-vibe-master/`; optional practice artifacts in skill `data/`; combines rules, shell/scripts, MCP, hooks, subagents, HITL, and review/deploy skills |
| `release-with-approval` | Prepares a customer-facing or production release with human approval before final steps |
| `research-plan-implement` | Research codebase first, then plan, then implement |
| `security-audit` | Run a security audit (dependencies, secrets, auth, inputs) |
| `tool-script-calling` | Practice agent shell commands, hook scripts around shell, and MCP tool calls |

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

- [Full guide](VIBE-CODING-GUIDE.md)
- [Advanced usage](ADVANCED-USAGE.md)
- [Agent framework examples](AGENT-FRAMEWORK-EXAMPLES.md)
- [Exercises](EXERCISES.md)
- [Learning schedule](LEARNING-SCHEDULE.md)
- [Verification guide](VERIFICATION.md)
- [Tips and tricks](TIPS-AND-TRICKS.md)
- [Troubleshooting](TROUBLESHOOTING.md)
- [Cross-agent comparison](CROSS-AGENT-COMPARISON.md) (Cursor vs Claude, Windsurf, Copilot)
- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Skills](https://cursor.com/docs/agent/chat/commands)
- [Cursor Subagents](https://cursor.com/docs/agent/subagents)
- [Cursor Hooks](https://cursor.com/docs/hooks)
