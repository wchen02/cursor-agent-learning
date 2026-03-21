# Troubleshooting

Quick fixes for when rules, skills, subagents, or hooks don’t behave as expected. See [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for paths and syntax.

---

## Rules

### "My rule isn’t being applied"

- **Apply Intelligently:** The agent uses the rule’s `description` to decide. Make the description **specific** and include **trigger terms** (e.g. "Use when working with API routes or request validation"). Vague descriptions get skipped.
- **Apply to Specific Files:** Check that `globs` matches the files you have open or in context. Test with `**/*.ts` or the exact path. Globs are relative to the project root.
- **Always Apply:** Set `alwaysApply: true` in the frontmatter (and no `globs`, or they’re ignored). Reload or start a new chat so Cursor picks up the change.
- **Apply Manually:** If the rule has no globs and `alwaysApply: false`, it won’t apply unless you **@-mention** it (e.g. `@my-rule`). Type `@` and select the rule by name.
- **File format:** Use `.mdc` for frontmatter; `.md` works but has no metadata. Ensure YAML frontmatter is valid (no tabs; colons and quotes correct).

### "The agent ignores my rule"

- **Precedence:** Team rules override project rules; project override user rules. If a team rule contradicts yours, the team rule wins.
- **Conflicting rules:** Two rules may give opposite guidance. Split or reword so one "wins" for the scenario (e.g. one rule for API, one for tests) or make one more specific (e.g. globs).
- **Too long:** Very long rules can get summarized or deprioritized. Keep under ~500 lines; use references (`@file`) for detail.

---

## Skills

### "The skill doesn’t appear when I type /"

- **Path:** Skills live in `.cursor/skills/<name>/SKILL.md`. The `<name>` (folder name) becomes the slash command (e.g. `deploy-checklist` → `/deploy-checklist`). Check the folder and file exist.
- **SKILL.md:** The file must be named `SKILL.md` (or the locale variant your Cursor uses). Case-sensitive on some systems.
- **Reload:** Close and reopen the project or start a new Agent chat so Cursor rescans `.cursor/skills/`.
- **User vs project:** User skills in `~/.cursor/skills/` are global. If you have both project and user skills with the same name, project usually wins; if the wrong one runs, rename or move one.

### "The agent doesn’t follow the skill steps"

- **Clarity:** Steps should be **numbered and imperative** (e.g. "1. Run the test suite. 2. If tests pass, run the build."). Vague or optional wording can be interpreted loosely.
- **Invocation:** Use `/skill-name` to **run** the skill. Using `@skill-name` only attaches it as context; the agent may not execute it step-by-step unless you ask it to.
- **Length:** If SKILL.md is huge, the agent may summarize. Keep the main file under ~500 lines; put detail in `reference.md` or `examples.md` and link.

---

## Subagents

### "The subagent isn’t invoked"

- **Description:** The main agent uses the subagent’s `description` to decide when to delegate. Make it **specific** and include phrases like "Use when …" or "Use for …" with clear trigger scenarios.
- **Explicit call:** You can force invocation: type `/subagent-name` and then the task (e.g. "/verifier confirm the last change").
- **Path:** Subagents live in `.cursor/agents/<name>.md` (project) or `~/.cursor/agents/<name>.md` (user). File name = command name (e.g. `verifier.md` → `/verifier`).

### "The subagent used a different model"

- **Config:** Check the subagent’s frontmatter: `model: inherit` (parent’s model), `model: fast`, or a specific model ID.
- **Overrides:** Cursor may override if the model isn’t on your plan, requires Max Mode and it’s off, or the org admin blocked it. You’ll get a fallback model in those cases.

### "Subagent didn’t have the context I expected"

- Subagents start with **empty context**. The parent agent should pass what’s needed in the **prompt** (e.g. "Verify this implementation: [summary or diff]"). Don’t assume the subagent sees the full chat history.

---

## Hooks

### "The hook never runs"

- **Path:** Project hooks run from the **project root**. In `hooks.json` use paths like `.cursor/hooks/script.sh`, not `./hooks/script.sh` (that can resolve wrong). For user hooks in `~/.cursor/hooks.json`, scripts run from `~/.cursor/` so `./hooks/script.sh` is correct.
- **Executable:** Run `chmod +x .cursor/hooks/your-script.sh`. Non-executable scripts may be skipped.
- **Config:** Ensure `hooks.json` is valid JSON and the event name is correct (e.g. `afterFileEdit`, not `after_file_edit`). Cursor reloads the config when the file changes; try a new chat or restart.
- **Event:** Confirm the event actually fired (e.g. you edited a file for `afterFileEdit`, or ran a shell command for `beforeShellExecution`). Tab uses different events than Agent (see [TIPS-AND-TRICKS.md](TIPS-AND-TRICKS.md)).

### "The hook blocks everything" / "The hook doesn’t block"

- **Blocking:** To block an action, the hook must **exit with code 2** (or return JSON with `permission: "deny"` per Cursor’s spec). Any other non-zero exit is often treated as "hook failed, action proceeds" (fail-open).
- **Script errors:** If the script crashes (e.g. missing `jq`), it may exit non-zero; Cursor may allow the action. Add error handling and fallback to exit 0 (allow) if you don’t want to lock the user out.

### "I don’t see hook output"

- Hooks communicate via **stdin (JSON)** and **stdout (JSON)**. Logging to stderr or a file won’t show in the chat. For debugging, write to a file (e.g. `/tmp/hook.log` or `.cursor/hooks/debug.log`) and inspect it.

---

## AGENTS.md

### "The agent doesn’t follow AGENTS.md"

- **Location:** AGENTS.md must be in the **project root** (or in a subdirectory for nested instructions). Check the file name is exactly `AGENTS.md`.
- **Nested:** When working in a subdirectory, Cursor may merge root and that directory’s AGENTS.md; more specific (deeper) instructions can override. If the agent seems to ignore root, check for an AGENTS.md in the current path.
- **Clarity:** Instructions should be concrete ("Use TypeScript strict mode") rather than vague ("Write good code"). The agent applies what it can interpret.

---

## General

### "Changes to .cursor/ didn’t take effect"

- **New chat:** Start a **new Agent chat** so Cursor reloads rules, skills, and agents. Some changes (e.g. hooks.json) are picked up on next action.
- **Paths:** Double-check paths (no typos, correct slashes). On Windows, use forward slashes in `hooks.json` and rule references.

### "Where do I look next?"

- [QUICK-REFERENCE.md](QUICK-REFERENCE.md) — Paths, frontmatter, hook events.
- [TIPS-AND-TRICKS.md](TIPS-AND-TRICKS.md) — Context, @-mentions, precedence, safety.
- [VERIFICATION.md](VERIFICATION.md) — Step-by-step checks that rules, skills, hooks, and frameworks work.
- [CURSOR-OFFICIAL-DOCS.md](CURSOR-OFFICIAL-DOCS.md) — Index of official Cursor documentation (hub, changelog, rules, skills, hooks, subagents, MCP).  
- [Cursor Rules](https://cursor.com/docs/rules) / [Cursor Hooks](https://cursor.com/docs/hooks) / [Cursor Subagents](https://cursor.com/docs/agent/subagents) / [MCP](https://cursor.com/docs/context/mcp) — Official docs.
