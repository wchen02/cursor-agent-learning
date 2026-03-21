# Project vibe master — workflow state (on-disk, split files)

**Purpose:** Small Markdown files under one folder so **no single giant file**. The agent **reads this README first**, then the files below, and **updates the right file** after each milestone. Humans can jump to **gates.md**, **slices/**, etc. Rerunning **`/project-vibe-master-workflow`** resumes from recorded progress.

## Default location in your repo

Copy this **entire folder** to:

**`.cursor/project-vibe-master/`**

(Keep the same internal layout: `meta.md`, `progress.md`, `gates.md`, `slices/`, …)

> Optional: add `.cursor/project-vibe-master/` to `.gitignore` if you don’t want to commit state.

## Read order (every agent run)

1. **`README.md`** (this file) — confirm layout.
2. **`meta.md`** — last updated, project one-liner.
3. **`progress.md`** — snapshot + phase checklist (primary resume signal).
4. **`gates.md`** — don’t re-run gates already approved unless the user asks.
5. **`slices/README.md`** — which slice is current; open only the **active** slice file(s).
6. **`backlog.md`** — deferred work.
7. **`sessions.md`** — newest entries at top (skim latest 1–3).

## Write rules (which file to touch)

| What changed | Update |
|----------------|--------|
| Timestamps, project name, custom path | `meta.md` |
| Phase / snapshot / blocked-on / done-remaining | `progress.md` |
| Human gate reply | `gates.md` + `progress.md` (checkboxes) |
| Slice plan (new slice) | Add `slices/NN-slug.md`, list it in `slices/README.md` |
| Slice work (develop, tests, verify) | That slice’s file only |
| Deferred ideas | `backlog.md` |
| Session summary | `sessions.md` (prepend entry) |

## Template source

This folder ships **inside** the skill at `.cursor/skills/project-vibe-master-workflow/initial-state/` — copy it into your project’s `.cursor/project-vibe-master/`.

**Generated outputs** (exports, scratch captures, MCP dumps, etc. from practicing this workflow) belong in the skill’s **`data/`** folder: `.cursor/skills/project-vibe-master-workflow/data/` — not in `initial-state/` (that tree stays a clean template).
