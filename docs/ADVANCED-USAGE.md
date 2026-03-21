# Advanced Usage: Patterns and Examples

This doc covers advanced patterns for rules, skills, subagents, hooks, and context. All examples live in this repo so you can run and modify them. **Categorized index:** [examples/README.md](../examples/README.md).

---

## 1. Advanced Rules

### Rule that references a file

Rules stay short by **pointing to** canonical examples instead of inlining them. Use `@path/to/file` in the rule body so the agent loads that file when the rule applies.

**Example:** `.cursor/rules/api-conventions.mdc` applies only to API-related files (`**/api/**`, `**/routes/**`) and references `examples/api-route-template.ts`. The agent gets the rule plus the template in context.

```markdown
---
description: API and route conventions; use shared request/response patterns
globs: "**/api/**/*.ts,**/routes/**/*.ts"
alwaysApply: false
---

When adding or editing API routes:
- Use the pattern in @examples/api-route-template.ts for request validation and error handling
- Export types from schemas; use zod (or project schema lib) for runtime validation
- Never log request bodies that may contain secrets
```

**Why it’s advanced:** Scoped by path, keeps rule small, single source of truth for the pattern.

### Multiple globs and manual invocation

You can combine:

- **Apply to specific files:** `globs: "**/*.test.ts,**/__tests__/**"`
- **Apply manually:** Don’t set `alwaysApply`, don’t match all files; user invokes with `@rule-name` when they want that rule.

Use multiple rules for different concerns (e.g. `api-conventions.mdc`, `testing-conventions.mdc`) and @-mention only the ones you need for the current task.

---

## 2. Advanced Skills

### Progressive disclosure: SKILL.md + reference.md + examples.md

For complex workflows, keep the main `SKILL.md` under ~500 lines and move detail into linked files. The agent reads SKILL.md first and follows links when needed.

**Example:** `.cursor/skills/security-audit/` has:

- **SKILL.md** — Short steps: “1. Dependencies 2. Secrets 3. Auth 4. Inputs 5. Report.” Plus: “For checklist details see [reference.md](reference.md). For sample findings see [examples.md](examples.md).”
- **reference.md** — Full checklist (CWE categories, what to grep for, how to interpret results).
- **examples.md** — Example findings (e.g. “Hardcoded secret in config”, “Missing CSRF on POST”) so the agent knows the desired output style.

**Why it’s advanced:** Same skill works for quick runs (SKILL.md only) and deep audits (reference + examples), without blowing context.

### Conditional workflow inside a skill

Use a short decision tree in the skill body:

```markdown
## 1. Determine scope

- **Full audit?** → Follow "Full audit" below (all steps).
- **Quick check (e.g. before PR)?** → Run only "Secrets" and "Dependencies" from reference.md.

## 2. Full audit (if chosen)
...
```

The agent follows the branch that matches the user’s request (“quick security check” vs “full security audit”).

### Skill with a utility script

For repeatable, fragile steps (e.g. “list all env vars used in code”), the skill can tell the agent to run a script under `.cursor/skills/<name>/scripts/` and use the output. Scripts are more reliable than generated one-off commands and keep the skill short.

**Example:** “Run `scripts/list-env-refs.sh` and include paths and variable names in the report.” The skill documents the script; the agent runs it and interprets results.

---

## 3. Advanced Subagents

### Readonly and model selection

- **readonly: true** — Subagent cannot edit files or run state-changing shell commands. Use for reviewers, auditors, or “analyze and report” agents.
- **model: fast** — Cheaper, faster; good for search, verification, test runs.
- **model: inherit** — Same model as parent; use when reasoning depth matters.
- **model: <id>** — Force a specific model when you need its strengths.

**Example:** `.cursor/agents/security-auditor.md` uses `readonly: true` and a clear description so the main agent delegates security review without giving the subagent write access.

### Orchestrator pattern: multiple subagents in sequence

For “research → plan → implement → verify”, define separate subagents and have the **main** agent coordinate them:

1. **Planner** — Analyzes requirements, produces a short technical plan (no code).
2. **Implementer** — Main agent (or a dedicated subagent) writes code from the plan.
3. **Verifier** — Runs tests and checks; reports pass/fail and gaps.

The main agent invokes them in order, passing the plan from Planner to Implementer and the diff/changes from Implementer to Verifier. Each subagent has its own context, so the main chat stays clean.

**Example:** `.cursor/agents/planner.md` is a “plan-only” subagent. You can say: “Use the planner to break down this feature, then implement the first two steps and use the verifier to confirm.”

### Background subagents

Set **is_background: true** so the subagent runs without blocking the parent. The parent gets a handle (e.g. agent ID) and can continue; you can “resume” the subagent later. Use for long-running tasks (e.g. “run full test suite and report when done”) so the main conversation isn’t stuck waiting.

---

## 4. Advanced Hooks

### Blocking a risky action (exit 2)

Hooks receive JSON on stdin. Return JSON with `"permission": "deny"` or **exit with code 2** to block the action. Other non-zero exit codes = hook failed but action still proceeds (fail-open).

**Example:** `.cursor/hooks/advanced/block-risky-shell.sh` parses the command from the hook payload. If it matches dangerous patterns (e.g. `rm -rf /`, `curl | bash`), it exits 2 (or outputs deny JSON, depending on Cursor version). See Cursor’s hooks docs for the exact response schema.

### Audit logging

A hook can log every invocation to a file or external service without blocking. Use `sessionStart`, `beforeShellExecution`, `afterFileEdit`, etc., and write timestamp + payload to a log file or send to an API. Useful for compliance or debugging agent behavior.

**Example:** `.cursor/hooks/advanced/audit.sh` reads stdin, appends a timestamped line to `.cursor/hooks/advanced/audit.log`, and exits 0. Register it in `hooks.json` for the events you want to audit.

### Prompt-based hooks (no script)

Cursor supports **prompt-based** hooks: instead of a script, you provide a natural-language prompt. An LLM evaluates the action (e.g. “Does this shell command look safe? Only allow read-only operations.”) and returns allow/deny. Good for policy without writing parsers.

In `hooks.json`:

```json
{
  "hooks": {
    "beforeShellExecution": [
      {
        "type": "prompt",
        "prompt": "Does this command look safe? Only allow read-only operations. Deny if it modifies files outside the project or runs package installers without explicit user intent.",
        "timeout": 10
      }
    ]
  }
}
```

### Matcher and timeout

For command hooks you can restrict when they run:

- **matcher** — Regex against the command string; hook runs only if it matches (e.g. `"matcher": "curl|wget|nc"` for network commands).
- **timeout** — Max seconds the hook can run; prevents hung scripts.

### Tools, shell, and script calling (learning examples)

- **Safe repo scripts** — [examples/scripts/](../examples/scripts/) (`demo-info.sh`, `count-docs-md.sh`) for practicing approved shell runs.
- **Pattern write-up** — [examples/agent-frameworks/tools-and-shell-calling.md](../examples/agent-frameworks/tools-and-shell-calling.md): shell vs hook scripts vs MCP tools.
- **Skill** — `/tool-script-calling` (`.cursor/skills/tool-script-calling/SKILL.md`).
- **MCP** — **project-docs** tool `list_example_scripts` returns the scripts README (read-only; does not execute scripts on the server).

### Local file memory (Markdown persistence)

- **Pattern** — Keep decisions and open questions in a repo file (e.g. `.cursor/agent-memory/MEMORY.md`) so a **new** Agent chat can read them without pasting thread history.
- **Write-up** — [examples/agent-frameworks/local-file-memory.md](../examples/agent-frameworks/local-file-memory.md).
- **Skill** — `/local-file-memory` (`.cursor/skills/local-file-memory/SKILL.md`).
- **Starter file** — [examples/agent-frameworks/local-file-memory-template/MEMORY.md](../examples/agent-frameworks/local-file-memory-template/MEMORY.md).

### Project vibe master workflow (split state + full stack)

- **Pattern** — Copy the bundled template tree **`.cursor/skills/project-vibe-master-workflow/initial-state/`** to **`.cursor/project-vibe-master/`** for **resume** state (many small Markdown files). Put **generated** practice artifacts (exports, scratch captures) in **`.cursor/skills/project-vibe-master-workflow/data/`** only.
- **Write-up** — [examples/agent-frameworks/project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md).
- **Skill** — `/project-vibe-master-workflow` (`.cursor/skills/project-vibe-master-workflow/SKILL.md`), **technique map** `reference.md`.
- **Pointer (legacy links)** — [examples/agent-frameworks/project-vibe-master-state.template.md](../examples/agent-frameworks/project-vibe-master-state.template.md).

---

## 5. Nested AGENTS.md

Cursor supports **nested** `AGENTS.md`: put one in any subdirectory. When the agent works on files under that directory, it gets that directory’s AGENTS.md (and ancestors). More specific paths override; instructions are merged.

**In this repo:** See [frontend/AGENTS.md](../frontend/AGENTS.md) for a minimal nested example (merged with root `AGENTS.md` when you work under `frontend/`).

**Typical larger projects:** A `frontend/AGENTS.md` might say “This is the React app. Use the component pattern from `components/README.md`. Run tests with `npm run test:frontend`.” The agent then gets both root `AGENTS.md` and `frontend/AGENTS.md`.

---

## 6. Context engineering (advanced)

- **Architecture doc** — A single `docs/architecture.md` that describes data flow, key directories, and patterns. Reference it from AGENTS.md or a rule so the agent always has high-level context.
- **Schemas and types** — Keep request/response and config shapes in TypeScript types or Zod schemas. Rules and skills can say “follow the types in `src/schemas/`”; the agent then stays within valid shapes.
- **Example-driven rules** — In addition to “do X”, include one or two concrete “good” examples (file paths or short snippets). Reduces ambiguity and improves consistency.

---

## 7. Advanced MCP patterns

- **MCP in a workflow** — Use MCP tools or resources to fetch live docs or API schemas, then plan and implement. The agent should check each MCP tool’s schema/descriptor before calling it (e.g. under `mcps/<server>/tools/<tool>.json`). **Written workflow:** [examples/agent-frameworks/mcp-docs-and-implement.md](../examples/agent-frameworks/mcp-docs-and-implement.md). **Skill:** `/mcp-docs-and-implement`; **rule:** `@mcp-patterns`.
- **Agile lifecycle + MCP** — Same phases and gates as `/agile-project-lifecycle`, with MCP during discovery, planning, and development. **Written workflow:** [examples/agent-frameworks/agile-project-lifecycle-mcp.md](../examples/agent-frameworks/agile-project-lifecycle-mcp.md). **Skill:** `/agile-project-lifecycle-mcp`.
- **MCP hooks** — Use `beforeMCPExecution` and `afterMCPExecution` to audit every MCP call or to block specific tools (exit 2 to deny). Combine with release-with-approval or security-review. **Written workflow:** [examples/agent-frameworks/mcp-hooks-audit.md](../examples/agent-frameworks/mcp-hooks-audit.md).

See [TIPS-AND-TRICKS.md](TIPS-AND-TRICKS.md) for when MCP helps and subagent inheritance of MCP tools.

---

## Where to find each example in this repo

| Topic | Location |
|-------|----------|
| Rule with file reference + globs | `.cursor/rules/api-conventions.mdc` |
| Referenced API template | `examples/api-route-template.ts` |
| Skill with reference + examples | `.cursor/skills/security-audit/` |
| Readonly / security subagent | `.cursor/agents/security-auditor.md` |
| Planner (orchestrator) | `.cursor/agents/planner.md` |
| Verifier / Debugger | `.cursor/agents/verifier.md`, `debugger.md` |
| Audit hook | `.cursor/hooks/advanced/audit.sh` |
| Block-risky-shell hook | `.cursor/hooks/advanced/block-risky-shell.sh` |
| Advanced hooks config | `.cursor/hooks.json` (optional entries) or `.cursor/hooks/advanced/README.md` |
| Nested AGENTS.md | `frontend/AGENTS.md` |
| **MCP docs → plan → implement** | **`examples/agent-frameworks/mcp-docs-and-implement.md`** |
| **Agile lifecycle + MCP** | **`examples/agent-frameworks/agile-project-lifecycle-mcp.md`** |
| **MCP hooks (audit/gate)** | **`examples/agent-frameworks/mcp-hooks-audit.md`** |
| **Tools / shell / MCP `list_example_scripts`** | **`examples/agent-frameworks/tools-and-shell-calling.md`**, **`examples/scripts/`** |
| **Project vibe master (split state template + `data/`)** | **`.cursor/skills/project-vibe-master-workflow/initial-state/`**, **`.cursor/skills/project-vibe-master-workflow/data/`**, **`examples/agent-frameworks/project-vibe-master-workflow.md`** |

See [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for paths and syntax, and [VIBE-CODING-GUIDE.md](VIBE-CODING-GUIDE.md) for core concepts.
