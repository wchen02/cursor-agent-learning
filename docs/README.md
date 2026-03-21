# Documentation

- **[VIBE-CODING-GUIDE.md](VIBE-CODING-GUIDE.md)** — Full guide: rules, skills, subagents, AGENTS.md, hooks, and how they fit together.
- **[ADVANCED-USAGE.md](ADVANCED-USAGE.md)** — Advanced patterns: rule file refs, progressive disclosure in skills, readonly/orchestrator subagents, blocking and audit hooks, nested AGENTS.md.
- **[AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md)** — Agent frameworks: feature-development, bugfix-and-verify, security-review, research→plan→implement, release-with-approval, idea-to-completion, agile-project-lifecycle, plus MCP variants (mcp-docs-and-implement, hooks audit, agile+MCP), **tools/shell/script calling** (`/tool-script-calling`), **local file memory** (`/local-file-memory` — Markdown persistence across chats), and **project vibe master** (`/project-vibe-master-workflow` — full-stack orchestration; state template in `.cursor/skills/project-vibe-master-workflow/initial-state/`, resume copy under `.cursor/project-vibe-master/`, optional generated practice files in that skill’s `data/`).
- **[QUICK-REFERENCE.md](QUICK-REFERENCE.md)** — Cheat sheet: paths, frontmatter, hook events, slash commands.
- **[EXERCISES.md](EXERCISES.md)** — Hands-on exercises (rules, skills, subagents, hooks, frameworks; optional MCP **15–17**; optional tools/shell **18**; optional local file memory **19**; optional project vibe master **20**) so learning sticks.
- **[LEARNING-SCHEDULE.md](LEARNING-SCHEDULE.md)** — Day-by-day schedule linking each day to exercise numbers (14-day, 10-day intensive, optional MCP + advanced days **15–20**).
- **[VERIFICATION.md](VERIFICATION.md)** — Smoke tests and component checks to confirm rules, skills, subagents, hooks, and frameworks behave as expected (referenced from the learning schedule after Day 14).
- **[TIPS-AND-TRICKS.md](TIPS-AND-TRICKS.md)** — Context discipline, @-mentions, rule precedence, parallel/resume subagents, prompt-based hooks, MCP, .cursorignore, Agent vs Tab.
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** — When rules, skills, hooks, or subagents don’t work — quick fixes.
- **[CROSS-AGENT-COMPARISON.md](CROSS-AGENT-COMPARISON.md)** — Cursor vs Claude Code, Windsurf, Copilot: what’s the same (AGENTS.md), what’s different (rules, skills, subagents, hooks), setup and porting.

Start with the guide, then do exercises; use the quick reference when you need a path or syntax. After the core schedule (or anytime), use **VERIFICATION.md** for smoke tests. Check tips-and-tricks and troubleshooting when something behaves unexpectedly.
