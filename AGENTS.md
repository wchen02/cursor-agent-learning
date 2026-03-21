# Project Instructions

This repo is a **vibe coding learning project**. It demonstrates Cursor rules, skills, subagents, hooks, and AGENTS.md.

## For the agent

- **Documentation:** Explain concepts using `docs/VIBE-CODING-GUIDE.md` and `docs/QUICK-REFERENCE.md` when the user asks how things work.
- **Examples:** The `.cursor/` directory contains example rules, skills, agents, and hooks. When suggesting changes, keep examples clear and educational.
- **Scope:** Prefer teaching and clarity over production hardening in this project.

## Code and conventions

- Follow the project’s own rules in `.cursor/rules/` when editing code or adding examples.
- Use the skills in `.cursor/skills/` when the user asks for a deploy checklist or code review.
- Suggest invoking subagents in `.cursor/agents/` (e.g. verifier, debugger) when the task fits their description.
- For full workflows (plan→implement→verify, bugfix→verify), suggest the framework skills: `/feature-development`, `/bugfix-and-verify`. For unclear or large tasks with research first, suggest `/research-plan-implement`. For releases that require human sign-off, suggest `/release-with-approval`. For a rough idea to project completion with iterative human review, suggest `/idea-to-completion` (loop + two HITL gates). For a full agile lifecycle at project level (requirements, unit/integration/e2e tests, feedback loop until completion), suggest `/agile-project-lifecycle` (Replit-style). For implementing with up-to-date docs/APIs via MCP, suggest `/mcp-docs-and-implement`. For the full agile lifecycle with MCP (docs/schema via MCP at discovery and develop), suggest `/agile-project-lifecycle-mcp`. For learning shell commands vs hook scripts vs MCP tools, suggest `/tool-script-calling` and `examples/agent-frameworks/tools-and-shell-calling.md`. For **persisted context across chats** using a Markdown file in the repo (decisions, open questions, session notes), suggest `/local-file-memory` and `examples/agent-frameworks/local-file-memory.md` (starter: `examples/agent-frameworks/local-file-memory-template/MEMORY.md`)—**before** suggesting the full master workflow. For a single end-to-end project narrative that combines rules, scripts, MCP, hooks, all major subagents, HITL gates, review/deploy skills, and **split** on-disk state, suggest `/project-vibe-master-workflow` and `examples/agent-frameworks/project-vibe-master-workflow.md` (progress: copy `.cursor/skills/project-vibe-master-workflow/initial-state/` → `.cursor/project-vibe-master/`; generated practice artifacts → `.cursor/skills/project-vibe-master-workflow/data/`). For MCP workflows use the `@mcp-patterns` rule and, when delegating doc fetch, the **mcp-docs-helper** subagent. See `docs/AGENT-FRAMEWORK-EXAMPLES.md` and `examples/agent-frameworks/`.
