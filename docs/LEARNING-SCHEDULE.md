# Learning schedule (by day)

Use this with **[EXERCISES.md](EXERCISES.md)** — each day lists **which exercise numbers** to do; open `EXERCISES.md` for full steps and verify hints.

**Assumptions:** This repo is open in Cursor; budget about **45–90 minutes** per day (longer on framework days if you want deeper runs).

**Prep (once, before Day 1):** Skim [VIBE-CODING-GUIDE.md](VIBE-CODING-GUIDE.md) and bookmark [QUICK-REFERENCE.md](QUICK-REFERENCE.md).

---

## 14-day schedule (one focus per day)

| Day | Read / review (optional) | Exercises | What you practice |
|-----|----------------------------|-----------|------------------|
| **1** | VIBE-CODING-GUIDE § rules | **1** | `@typescript-patterns` — manual rule |
| **2** | QUICK-REFERENCE — rule frontmatter | **2** | Create `testing-conventions` rule |
| **3** | VIBE-CODING-GUIDE § AGENTS.md | **3** | Edit `AGENTS.md`, see behavior change |
| **4** | VIBE-CODING-GUIDE § skills | **4** | `/deploy-checklist` or `/code-review` |
| **5** | ADVANCED-USAGE — progressive disclosure (skim) | **5** | Create `/commit-message` skill |
| **6** | VIBE-CODING-GUIDE § subagents | **6** | `/planner` then implement step 1 |
| **7** | ADVANCED-USAGE — readonly subagents (skim) | **7** | Custom subagent (e.g. docs-writer) |
| **8** | QUICK-REFERENCE — hook events | **8** | Confirm `afterFileEdit` / log |
| **9** | ADVANCED-USAGE — audit / block hooks | **9** | Audit hook + harmless shell |
| **10** | [AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md) § core flows | **10** | One framework: `/feature-development`, `/bugfix-and-verify`, or `/idea-to-completion` |
| **11** | [human-in-the-loop.md](../examples/agent-frameworks/human-in-the-loop.md) (skim) | **11** | `/release-with-approval` + gate replies |
| **12** | [agile-project-lifecycle.md](../examples/agent-frameworks/agile-project-lifecycle.md) (skim) | **12** | `/agile-project-lifecycle` — one slice + Gate 2 |
| **13** | [research-plan-implement.md](../examples/agent-frameworks/research-plan-implement.md) (skim) | **13** | `/research-plan-implement` — research before plan |
| **14** | [security-review.md](../examples/agent-frameworks/security-review.md) (skim) | **14** | `/security-audit` (+ optional `/security-auditor`) |

**After Day 14:** Work through the **Self-check checklist** at the bottom of [EXERCISES.md](EXERCISES.md). For systematic verification steps, see [VERIFICATION.md](VERIFICATION.md).

---

## Optional: MCP + advanced (Days 15–20)

**Exercises 15–17** need MCP setup per [examples/mcp-servers/README.md](../examples/mcp-servers/README.md). **Exercise 18** uses repo shell scripts from [examples/scripts/](../examples/scripts/); optional **project-docs** MCP adds `list_example_scripts`. **Exercise 19** is **`/local-file-memory`** (Markdown memory file — see [EXERCISES.md](EXERCISES.md) §19, [local-file-memory.md](../examples/agent-frameworks/local-file-memory.md)). **Exercise 20** is the full-stack **`/project-vibe-master-workflow`** (copy [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../.cursor/skills/project-vibe-master-workflow/initial-state/) → `.cursor/project-vibe-master/`; optional practice artifacts in [`.cursor/skills/project-vibe-master-workflow/data/`](../.cursor/skills/project-vibe-master-workflow/data/) — see [EXERCISES.md](EXERCISES.md) §20).

When you run MCP-backed steps, apply `.cursor/rules/mcp-patterns.mdc` (or @-mention `@mcp-patterns` in chat).

| Day | Exercises | What you practice |
|-----|-----------|-------------------|
| **15** | **15** | `/mcp-docs-and-implement` + project-docs MCP |
| **16** | **16** | MCP hooks audit pattern (read + optional merge) |
| **17** | **17** | `/agile-project-lifecycle-mcp` — tiny idea + gates |
| **18** (optional) | **18** | `/tool-script-calling` — shell demos + optional `list_example_scripts` |
| **19** (optional) | **19** | `/local-file-memory` — read/update `.cursor/agent-memory/MEMORY.md` across chats ([local-file-memory.md](../examples/agent-frameworks/local-file-memory.md)) |
| **20** (optional) | **20** | `/project-vibe-master-workflow` — template in skill `initial-state/` → `.cursor/project-vibe-master/` + gates ([project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md)) |

---

## 10-day intensive (same exercises, paired days)

Use if you have **~60–120 min/day** and want to finish core content (exercises **1–14**) in two weeks with weekends off, or **10 consecutive days**.

| Day | Exercises |
|-----|-----------|
| **1** | **1**, **2** — rules: apply + create |
| **2** | **3**, **4** — AGENTS.md + invoke a skill |
| **3** | **5** — create a skill |
| **4** | **6**, **7** — planner + custom subagent |
| **5** | **8**, **9** — hook runs + audit hook |
| **6** | **10** — one full framework (keep scope tiny) |
| **7** | **11** — release-with-approval |
| **8** | **12** — agile lifecycle one slice |
| **9** | **13**, **14** — research-plan-implement + security-audit |
| **10** | Catch-up, **Self-check checklist** in EXERCISES.md, or start optional **15–17** (MCP), **18** (tools/shell), **19** (memory), **20** (vibe master) |

---

## Quick map: exercise → topic

| # | Topic |
|---|--------|
| 1–3 | Rules + AGENTS.md |
| 4–5 | Skills |
| 6–7 | Subagents |
| 8–9 | Hooks |
| 10–14 | Agent frameworks (core, HITL, agile, research, security) |
| 15–17 | MCP (optional) |
| 18 | Tools / shell / script calling (optional) |
| 19 | Local file memory — Markdown persistence across chats (optional) |
| 20 | Project vibe master — full-stack orchestration; copy skill `initial-state/` → `.cursor/project-vibe-master/`; optional practice artifacts in skill `data/` |

For all example categories, see [examples/README.md](../examples/README.md). Framework runbooks by theme: [examples/agent-frameworks/README.md](../examples/agent-frameworks/README.md).
