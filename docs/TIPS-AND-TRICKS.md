# Tips and Tricks

Techniques and advanced usage that make rules, skills, subagents, and hooks more effective. See [ADVANCED-USAGE.md](ADVANCED-USAGE.md) for patterns and [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for syntax.

---

## 1. Context discipline

**Problem:** Long rules or pasted code bloat the context window; the agent may lose focus or hit limits.

**Tips:**
- **Reference, don’t paste.** In rules, use `@path/to/file` so the agent loads the file when the rule applies. Keep the rule short.
- **Progressive disclosure.** Put the essentials in SKILL.md; move long checklists or examples to `reference.md` or `examples.md` and link from the skill.
- **One concern per rule.** Split "API style" and "testing style" into separate rules; @-mention only what you need for the current task.
- **Keep rules under ~50–500 lines.** If a rule grows, split it or move detail to a referenced doc.
- **Persist across chats with a memory file.** New Agent threads do not see old messages; keep a Markdown file (e.g. `.cursor/agent-memory/MEMORY.md`) for decisions and open questions, and run **`/local-file-memory`** or @-mention that file when resuming. See [local-file-memory.md](../examples/agent-frameworks/local-file-memory.md) and [EXERCISES.md](EXERCISES.md) §19.
- **Split state for big workflows.** For the full-stack runbook with many small Markdown files, use **`/project-vibe-master-workflow`**: copy `.cursor/skills/project-vibe-master-workflow/initial-state/` → `.cursor/project-vibe-master/`; put optional exports/scratch in that skill’s `data/`. See [project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md) and [EXERCISES.md](EXERCISES.md) §20.

---

## 2. @-mentions: what to use when

| Mention | Use when |
|--------|----------|
| `@rule-name` | You want that rule’s instructions in context (manual rule application). |
| `@filename` or `@path/to/file` | You want the agent to read that file (e.g. a template, a spec). |
| `@folder/` | You want the agent to consider files in that folder (Cursor may include representative or relevant files). |
| `@codebase` | Broad search over the repo; use for "where do we do X?" or "find all usages of Y." |
| `@web` or URL | Fetch external docs or pages (when enabled). |
| `@skill-name` | Attach the skill as context (alternative to `/skill-name` when you want the steps available while you ask something else). |

**Trick:** Combine `@rule-name` and `@file` in one message so the agent has both the rule and the file it applies to (e.g. `@api-conventions` and `@src/api/users.ts`).

---

## 3. Rule precedence and scope

When multiple rules could apply, Cursor merges them; **conflicting guidance is resolved by precedence**:

| Priority (higher wins) | Source | Where |
|------------------------|--------|--------|
| 1 (highest) | Team rules | Dashboard (Team/Enterprise) |
| 2 | Project rules | `.cursor/rules/` |
| 3 | User rules | Cursor Settings → Rules |

- **Project rules** are version-controlled; the team shares them.
- **User rules** are global (all projects); use for personal preferences (e.g. "Reply concisely").
- **Team rules** can be enforced so members can’t disable them; use for org-wide standards.

---

## 4. Creating rules and skills from chat

You don’t have to create files by hand:

- **`/create-rule`** — Describe what you want (e.g. "A rule that enforces using async/await in our API handlers"). The agent generates a `.mdc` in `.cursor/rules/` with frontmatter and content.
- **`/create-skill`** — Describe the workflow (e.g. "A skill that runs tests, then builds, then reminds me to update the changelog"). The agent walks you through naming and structure and saves a skill under `.cursor/skills/`.
- **`/migrate-to-skills`** — Converts eligible slash commands and dynamic rules into skills (Cursor 2.4+). Rules with `alwaysApply: true` or specific `globs` are not migrated.

**Trick:** After creating a rule or skill, ask the agent to "refine the description so it’s specific and includes trigger terms" — that improves when the agent (or you) will use it.

---

## 5. Parallel subagents

The main agent can **launch multiple subagents at once**. Use this when tasks are independent:

- "Review the API changes and update the documentation in parallel."
- "Run the verifier on the auth module and the security-auditor on the payment module at the same time."

The agent sends multiple Task (subagent) invocations in one turn; they run concurrently. Good for speed; each subagent uses its own context (and tokens).

---

## 6. Resuming a subagent

For long-running or multi-turn work, you can **resume** a subagent so it keeps its context:

- When a subagent finishes, the agent may return an **agent ID** (or you see it in the UI).
- In a follow-up message: "Resume agent &lt;id&gt; and continue with the next slice" or "Resume and analyze the remaining tests."

Background subagents can write state; you can resume after they complete to continue the conversation with that context. See Cursor’s subagent docs for the exact resume syntax.

---

## 7. Token and cost awareness

- **Subagents use tokens independently.** Running several subagents in parallel multiplies token use. Use `model: fast` for high-volume or verification tasks.
- **Rules and AGENTS.md are injected every time.** Shorter, focused rules cost less and stay effective.
- **Progressive disclosure saves tokens.** Put only what’s needed in SKILL.md; the agent reads reference/examples only when the skill links to them.
- **Explore and bash** are built-in subagents; they use a faster model by default to keep cost and latency lower.

---

## 8. Safety patterns

- **Readonly subagents** — Use `readonly: true` for reviewers, auditors, or planners so they never edit files or run state-changing commands.
- **Hooks that block** — Use `beforeShellExecution` with a script that exits 2 (or returns `permission: "deny"`) to block risky commands (e.g. `rm -rf /`, `curl | bash`). See `.cursor/hooks/advanced/block-risky-shell.sh`.
- **Prompt-based hooks** — Use a hook with `"type": "prompt"` and a natural-language policy (e.g. "Only allow read-only shell commands") so an LLM evaluates the action without writing a parser. See [Prompt-based hook example](#9-prompt-based-hook-example) below.
- **Human-in-the-loop** — For releases or sensitive changes, use a workflow that stops for explicit human approval (e.g. `/release-with-approval`, `/idea-to-completion`).

---

## 9. Prompt-based hook example

You can gate actions with a **natural-language policy** instead of a script. A copy-paste example lives in `.cursor/hooks/examples/prompt-based-hook.example.json`. In `hooks.json`:

```json
{
  "version": 1,
  "hooks": {
    "beforeShellExecution": [
      {
        "type": "prompt",
        "prompt": "Does this command look safe? Only allow read-only operations (e.g. ls, cat, grep). Deny if it modifies files outside the project, installs packages, or runs remote scripts.",
        "timeout": 10
      }
    ]
  }
}
```

The hook sends the command to an LLM; the LLM returns allow/deny. No script to maintain; adjust the prompt to change policy. See Cursor’s hooks docs for the exact response format.

---

## 10. .cursorignore

To keep the agent from reading noisy or irrelevant files, add a **`.cursorignore`** at the project root (same syntax as `.gitignore`):

```
node_modules/
.git/
dist/
*.min.js
.env
```

The agent will skip these when using @codebase or when gathering context. Use for large generated dirs, secrets, or vendored code so the agent focuses on what matters.

---

## 11. MCP (Model Context Protocol)

**MCP** lets Cursor connect to external tools (databases, APIs, internal services) so the agent can call them as tools or read them as resources.

- **When it helps:** When the agent needs live data (e.g. "Query our API for the latest schema"), docs from a URL, or actions in an external system. Configure MCP servers in Cursor settings.
- **Hooks:** You can gate MCP usage with `beforeMCPExecution` / `afterMCPExecution` hooks (e.g. audit or block certain tools).
- **Subagents:** Subagents inherit MCP tools from the parent; they can use them in their context.

For setup and server list, see [Cursor’s MCP docs](https://cursor.com/docs/context/model-context-protocol). **In this repo:** a working example MCP server (**project-docs**) and config live in [examples/mcp-servers/](../examples/mcp-servers/) and [.cursor/mcp.json.example](../.cursor/mcp.json.example). Copy the example to `.cursor/mcp.json` and run `npm install` in `examples/mcp-servers/project-docs/` to use it with the MCP framework examples.

**Workflows:** Use **`/mcp-docs-and-implement`** or **`/agile-project-lifecycle-mcp`**, rule **`@mcp-patterns`**, and optional **mcp-docs-helper** subagent; see [AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md) (section 8).

---

## 12. Agent (Chat) vs Tab (inline)

- **Rules and User rules** apply to **Agent (Chat / Composer)**. They do **not** apply to **Cursor Tab** (inline completions).
- **Hooks** have different events: Agent uses `afterFileEdit`, `beforeShellExecution`, etc.; Tab uses `afterTabFileEdit`, `beforeTabFileRead`. You can enforce different policies for Tab (e.g. no file reads in certain dirs) vs Agent.

If you expect a rule to affect inline completions and it doesn’t, that’s by design; use rules for Agent and Tab-specific hooks if you need to constrain Tab.

---

## 13. Version control and sharing

- **Commit `.cursor/rules/`, `.cursor/skills/`, `.cursor/agents/`** so the team gets the same behavior. Review rule/skill changes in PRs like code.
- **AGENTS.md** is a single file; great for open-source or cross-tool projects (Claude Code, Windsurf, etc. can read it).
- **User rules** and **user-level hooks** live in `~/.cursor/`; they’re not in the repo. Document team expectations in project rules or a CONTRIBUTING.md so new members know what to set locally if needed.

---

## See also

- [ADVANCED-USAGE.md](ADVANCED-USAGE.md) — Patterns and examples
- [QUICK-REFERENCE.md](QUICK-REFERENCE.md) — Paths and syntax
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) — When things don’t work
