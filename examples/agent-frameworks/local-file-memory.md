# Local file memory (persisted agent context)

**Goal:** Teach how to give the agent **memory that survives new chats** by storing it in **plain files** in the repo (usually Markdown under `.cursor/`). This is not a built-in “AI memory” feature—it is a **pattern**: you choose a file layout, the agent **reads** those files when you ask (or when a skill tells it to), and **updates** them after meaningful work.

**How to practice:** Skill **`/local-file-memory`** (`.cursor/skills/local-file-memory/SKILL.md`). Exercise **19** in [docs/EXERCISES.md](../../docs/EXERCISES.md). Copyable starter: [local-file-memory-template/](local-file-memory-template/). For split state + full orchestration after this, see **`/project-vibe-master-workflow`** (exercise **20**).

---

## Why use files?

| Problem | What files fix |
|--------|----------------|
| New Agent chats start without yesterday’s decisions | A memory file holds **decisions**, **glossary**, **open questions** |
| Long threads lose details | You **append or edit** sections instead of relying on scrollback |
| Teammates + agent need the same source of truth | Markdown in git is **reviewable** in PRs |

**Rules vs memory:**

- **Rules** (`.cursor/rules/`) — relatively stable “how we work” and conventions.
- **Memory files** — **changing** notes: what we decided this week, current constraints, URLs, experiment results.

**Skills vs memory:**

- **Skills** define *procedure* (steps to run).
- **Memory files** store *state* (what we learned last time).

---

## Minimal pattern

1. **Pick a path** — e.g. `.cursor/agent-memory/MEMORY.md` (ignored by many teams from *secrets*, not from *structure*—see below).
2. **Use a small schema** — fixed headings so the agent knows where to read/write:
   - `## Current focus`
   - `## Decisions` (date + one line each)
   - `## Open questions`
   - `## Do not forget` (constraints, env quirks)
3. **Invoke explicitly** — “Read `.cursor/agent-memory/MEMORY.md` before continuing” or **`/local-file-memory`**.
4. **Update after work** — After a session, the agent (or you) adds decisions and checks off questions.

---

## Split files vs one file

| Approach | When it helps |
|----------|----------------|
| **One `MEMORY.md`** | Small projects; fastest to start |
| **Several files** (e.g. `decisions.md`, `glossary.md`) | Larger teams; less merge conflict |
| **Full split state** (`meta.md`, `progress.md`, `slices/`, …) | Long-running product work — see [project-vibe-master-workflow.md](project-vibe-master-workflow.md) and [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../../.cursor/skills/project-vibe-master-workflow/initial-state/) |

Local file memory is the **lightweight** end of that spectrum; project vibe master is the **structured workflow + split state** end.

---

## Safety

- **Never store secrets** (API keys, tokens, passwords) in memory files—use env vars and secret managers.
- If a file contains sensitive **non-secret** data (internal URLs, names), consider `.cursorignore` or a private branch—same judgment as for any doc.
- Prefer **facts and decisions** over dumping entire chat logs (hard to maintain).

---

## Summary

**Entry point:** **`/local-file-memory`**  
**Template:** [local-file-memory-template/MEMORY.md](local-file-memory-template/MEMORY.md)  
**Related:** [project-vibe-master-workflow.md](project-vibe-master-workflow.md) (orchestrated workflow + `.cursor/project-vibe-master/`; template in skill `initial-state/`, optional practice artifacts in skill `data/`), [ADVANCED-USAGE.md](../../docs/ADVANCED-USAGE.md) (progressive disclosure, nested AGENTS.md)
