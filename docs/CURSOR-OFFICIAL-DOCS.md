# Official Cursor documentation

This project teaches Cursor’s **rules**, **skills**, **subagents**, **hooks**, and **AGENTS.md**. Use the links below as the **canonical, maintained** reference on [cursor.com](https://cursor.com).

## Staying up to date

- **[Cursor documentation hub](https://cursor.com/docs/)** — entry point for all product docs.
- **[Changelog](https://www.cursor.com/changelog)** — release notes and new features.
- **[Documentation sitemap (`llms.txt`)](https://cursor.com/llms.txt)** — machine-readable list of doc URLs (useful when a path moves).

If a link in this repo 404s, check the hub or `llms.txt` first, then update [CURSOR-OFFICIAL-DOCS.md](CURSOR-OFFICIAL-DOCS.md) in a PR.

---

## Agent customization (aligned with this repo)

| Topic | Official doc |
|--------|----------------|
| **Rules** (project, user, team) and **AGENTS.md** | [cursor.com/docs/rules](https://cursor.com/docs/rules) |
| **Skills** (format, directories, frontmatter) | [cursor.com/docs/skills](https://cursor.com/docs/skills) |
| **Skills in chat** (slash commands, `/create-skill`, `/migrate-to-skills`) | [cursor.com/docs/agent/chat/commands](https://cursor.com/docs/agent/chat/commands) |
| **Subagents** | [cursor.com/docs/agent/subagents](https://cursor.com/docs/agent/subagents) |
| **Hooks** | [cursor.com/docs/hooks](https://cursor.com/docs/hooks) |
| **MCP** (Model Context Protocol) | [cursor.com/docs/context/mcp](https://cursor.com/docs/context/mcp) — same topic is also covered at [cursor.com/docs/mcp](https://cursor.com/docs/mcp) |

Skill discovery (from official docs): project skills can live under **`.cursor/skills/`** or **`.agents/skills/`**; user skills under **`~/.cursor/skills/`**; plus **`.claude/skills/`** / **`.codex/skills/`** for compatibility.

---

## Agent behavior and tools

| Topic | Official doc |
|--------|----------------|
| **Cursor Agent** (overview, tools, checkpoints) | [cursor.com/docs/agent/overview](https://cursor.com/docs/agent/overview) |
| **Plan Mode** | [cursor.com/docs/agent/plan-mode](https://cursor.com/docs/agent/plan-mode) |

---

## Related product areas (optional)

| Topic | Official doc |
|--------|----------------|
| **CLI** | [cursor.com/docs/cli/overview](https://cursor.com/docs/cli/overview) |
| **Plugins / marketplace** | [cursor.com/docs/plugins](https://cursor.com/docs/plugins) |
| **Models & pricing** | [cursor.com/docs/models-and-pricing](https://cursor.com/docs/models-and-pricing) |

---

## Local teaching docs in this repo

- [VIBE-CODING-GUIDE.md](VIBE-CODING-GUIDE.md) — concepts and how pieces fit together.
- [QUICK-REFERENCE.md](QUICK-REFERENCE.md) — paths, frontmatter, hook events.

Official docs always win for **exact behavior**, UI labels, and **version-specific** features; this repo adds exercises and patterns for learning.
