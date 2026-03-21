# Vibe Coding Learning Project

A hands-on project to learn **Cursor’s agent customization**: rules, skills, subagents, commands, hooks, and AGENTS.md. Everything is set up with examples and docs so you can try things and tweak them.

## What’s in this repo

| Path | Purpose |
|------|--------|
| **[docs/VIBE-CODING-GUIDE.md](docs/VIBE-CODING-GUIDE.md)** | Main guide: concepts, when to use what, best practices |
| **[docs/ADVANCED-USAGE.md](docs/ADVANCED-USAGE.md)** | Advanced: rule refs, multi-file skills, subagent orchestrator, blocking/audit hooks |
| **[docs/AGENT-FRAMEWORK-EXAMPLES.md](docs/AGENT-FRAMEWORK-EXAMPLES.md)** | Framework walkthroughs (skills + subagents + gates); [summary table](docs/AGENT-FRAMEWORK-EXAMPLES.md#summary-table) |
| **[docs/QUICK-REFERENCE.md](docs/QUICK-REFERENCE.md)** | Cheat sheet: paths, syntax, hook events |
| **[docs/EXERCISES.md](docs/EXERCISES.md)** | Hands-on exercises so learning sticks (rules, skills, subagents, hooks, frameworks) |
| **[docs/LEARNING-SCHEDULE.md](docs/LEARNING-SCHEDULE.md)** | Day-by-day learning plan mapped to those exercises (14-day, 10-day intensive, optional MCP + advanced incl. local file memory) |
| **[docs/VERIFICATION.md](docs/VERIFICATION.md)** | Smoke tests and deeper checks that `.cursor/` and frameworks work as intended |
| **[docs/TIPS-AND-TRICKS.md](docs/TIPS-AND-TRICKS.md)** | Context discipline, @-mentions, precedence, parallel/resume subagents, prompt-based hooks, MCP, .cursorignore |
| **[docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)** | When rules/skills/hooks/subagents don’t work — quick fixes |
| **[docs/CROSS-AGENT-COMPARISON.md](docs/CROSS-AGENT-COMPARISON.md)** | Cursor vs Claude Code, Windsurf, Copilot: differences and setup (AGENTS.md, rules, skills, hooks) |
| **`.cursor/rules/`** | Example project rules (general + file-specific) |
| **`.cursor/skills/`** | Example skills (workflows you invoke with `/skill-name`) |
| **`.cursor/agents/`** | Example subagents (specialized agents the main agent can call) |
| **`.cursor/hooks.json`** + **`.cursor/hooks/`** | Example hooks; **`.cursor/hooks/advanced/`** for audit and block-risky-shell |
| **`AGENTS.md`** | Root-level agent instructions; **`frontend/AGENTS.md`** = nested example |
| **`examples/`** | **[examples/README.md](examples/README.md)** — categorized index: code templates, framework runbooks, shell demos, MCP sample server; **`examples/agent-frameworks/`** groups workflows by theme (delivery, lifecycle, context on disk, MCP/shell) |

**Documentation index:** [docs/README.md](docs/README.md). **Official Cursor docs (links + how to stay current):** [docs/CURSOR-OFFICIAL-DOCS.md](docs/CURSOR-OFFICIAL-DOCS.md).

## Quick start

1. **Open this folder in Cursor** so it picks up `.cursor/` and `AGENTS.md`.
2. **Read the guide**: [docs/VIBE-CODING-GUIDE.md](docs/VIBE-CODING-GUIDE.md).
3. **Try the examples**:
   - Rules and skills: `@general-conventions`, `@typescript-patterns`, `/deploy-checklist`, `/code-review`, `@api-conventions`, `/security-audit`, `/planner`.
   - Subagents: e.g. verifier, debugger (see `.cursor/agents/`).
   - **Workflows:** Pick a skill from [docs/AGENT-FRAMEWORK-EXAMPLES.md](docs/AGENT-FRAMEWORK-EXAMPLES.md#summary-table) or the themed index [examples/agent-frameworks/README.md](examples/agent-frameworks/README.md). MCP, hooks, and split-state setup: [docs/ADVANCED-USAGE.md](docs/ADVANCED-USAGE.md), [examples/mcp-servers/README.md](examples/mcp-servers/README.md), `.cursor/hooks/advanced/`.
   - Edit a file and see the example hook behavior (if hooks are enabled).
4. **Do the exercises**: [docs/EXERCISES.md](docs/EXERCISES.md) — hands-on tasks for rules, skills, subagents, hooks, and frameworks.
5. **Use the cheat sheet**: [docs/QUICK-REFERENCE.md](docs/QUICK-REFERENCE.md). **Advanced patterns**: [docs/ADVANCED-USAGE.md](docs/ADVANCED-USAGE.md).

## Concepts at a glance

- **Rules** — Short, persistent instructions (style, conventions). Applied by rule type (always / intelligent / file pattern / manual).
- **Skills** — Multi-step workflows. Invoked on demand with `/skill-name` or `@skill-name`.
- **Subagents** — Separate agents with their own context. Good for isolation and parallel work (e.g. verifier, debugger).
- **AGENTS.md** — One markdown file of project instructions; simple alternative to multiple rules.
- **Hooks** — Scripts that run before/after agent actions (e.g. format after edit, audit shell, block risky commands).

See the guide and quick reference for details and examples.

## License

MIT — use and adapt for learning and your own projects.
