# Project Instructions

This repo is a **vibe coding learning project**. It demonstrates Cursor rules, skills, subagents, hooks, and AGENTS.md.

## For the agent

- **Documentation:** Explain concepts using `docs/VIBE-CODING-GUIDE.md` and `docs/QUICK-REFERENCE.md` when the user asks how things work. Prefer linking to existing docs over pasting long lists. For **official** Cursor product documentation (rules, skills, hooks, MCP, changelog), use `docs/CURSOR-OFFICIAL-DOCS.md` and the linked [cursor.com/docs](https://cursor.com/docs/) pages.
- **Examples:** The `.cursor/` directory contains example rules, skills, agents, and hooks. When suggesting changes, keep examples clear and educational.
- **Scope:** Prefer teaching and clarity over production hardening in this project.

## Code and conventions

- Follow the project’s own rules in `.cursor/rules/` when editing code or adding examples.
- Use the skills in `.cursor/skills/` when the user asks for a deploy checklist or code review.
- Suggest invoking subagents in `.cursor/agents/` (e.g. verifier, debugger) when the task fits their description.
- **Workflow skills:** Match the user’s goal to a skill from the matrix in [docs/AGENT-FRAMEWORK-EXAMPLES.md](docs/AGENT-FRAMEWORK-EXAMPLES.md#summary-table); themed runbooks live under [examples/agent-frameworks/](examples/agent-frameworks/). Common defaults: `/feature-development`, `/bugfix-and-verify`; research-first → `/research-plan-implement`; human sign-off → `/release-with-approval` or `/idea-to-completion`; full project loop → `/agile-project-lifecycle` (MCP variant: `/agile-project-lifecycle-mcp`). **Persisted chat context:** suggest `/local-file-memory` (and the template in `examples/agent-frameworks/local-file-memory-template/`) before `/project-vibe-master-workflow`. **MCP:** `@mcp-patterns`; delegate doc fetch to **mcp-docs-helper** when appropriate.
