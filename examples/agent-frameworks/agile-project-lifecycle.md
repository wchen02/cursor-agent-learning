# Agent Framework: Agile Project Lifecycle (Replit-Style)

**Project-level** workflow from a **rough idea** to a **working project** using a full **agile development lifecycle**: requirements → development → **unit** → **integration** → **e2e** (or manual test) → **feedback loop** with **human-in-the-loop** until completion. Replit-style: iterative, runnable every cycle, human tries and gives feedback.

## Business context

Use when:
- You want to build a **project** (or a major slice) from a rough idea, not just a single feature.
- You want the full **test pyramid** (unit, integration, e2e) and a clear **feedback cycle** each iteration.
- You want the human to **approve requirements** once, then **approve or give feedback** after each development cycle (try the app, then "Approved / Feedback: ... / Next iteration / Complete").

Replit-style means: **run the project every iteration**, human can test it, agent incorporates feedback and loops until the human is satisfied or moves on.

## Flow (with loops)

```
User: rough idea (e.g. "A small API that stores and lists tasks")
        ↓
  [Phase 0] Discovery & requirements
  - Research (explore), clarify, write requirements (outcomes, acceptance criteria, out of scope)
        ↓
  ═══ GATE 1: HUMAN REVIEW (REQUIREMENTS) ═══
  Human: "Approved" | "Refine: ..." | "Abort"
  ═══════════════════════════════════════════
  If "Refine" → update requirements, GATE 1 again. If "Approved" ↓
        ↓
  [Phase 1] Iteration planning
  - Planner: slices (e.g. Slice 1 API+unit, Slice 2 integration, Slice 3 e2e/manual)
  - Pick current slice
        ↓
  ┌─────────────────────────────────────────────────────────────────────────────┐
  │  [Phase 2] DEVELOPMENT CYCLE (loop per slice / per feedback)                  │
  │                                                                            │
  │  Develop (code for current slice; keep runnable)                            │
  │       ↓                                                                     │
  │  Unit tests (write + run; fix until pass)                                   │
  │       ↓                                                                     │
  │  Integration tests (write + run if applicable; else document manual)       │
  │       ↓                                                                     │
  │  E2E tests or manual test checklist (write + run or give steps)            │
  │       ↓                                                                     │
  │  Verifier subagent + build/run                                               │
  │       ↓                                                                     │
  │  ═══ GATE 2: HUMAN REVIEW (ITERATION) ═══                                   │
  │  Human tries project. Replies: "Approved" | "Next iteration" |               │
  │  "Feedback: ..." | "Complete" | "Abort"                                     │
  │  ═══════════════════════════════════════════════════════════════════════════  │
  │       ↓                                                                     │
  │  If "Feedback" → re-run Develop → Unit → Integration → E2E → Verify → GATE 2 │
  │  If "Approved" / "Next iteration" → next slice (or Phase 3 if no more)      │
  │  If "Complete" → Phase 3                                                    │
  │  If "Abort" → stop                                                          │
  └─────────────────────────────────────────────────────────────────────────────┘
        ↓
  [Phase 3] Completion (after "Complete" or final approval)
  - Completion checklist, release notes/changelog draft, handoff
```

## Human-in-the-loop gates

| Gate   | When              | Human options                    | Agent action after reply        |
|--------|-------------------|----------------------------------|----------------------------------|
| Gate 1 | After requirements | Approve / Refine / Abort       | Start iteration planning, or re-do requirements, or stop |
| Gate 2 | After each dev cycle (unit→integration→e2e→verify) | Approved / Next iteration / Feedback / Complete / Abort | Next slice, or loop same slice with feedback, or completion, or stop |

The agent **loops** Phase 2 until the human says "Complete" or "Next iteration" (and then either the next slice or Phase 3).

## Test pyramid in the cycle

Each development cycle includes (see skill’s [reference.md](../../.cursor/skills/agile-project-lifecycle/reference.md)):

- **Unit tests** — Write and run; fix until pass.
- **Integration tests** — If the slice touches API/DB/services: write and run; or document manual steps.
- **E2E or manual** — If user-facing or critical path: add e2e tests or a manual test checklist; run e2e or ask human to run checklist.

Build and run must succeed so the human can try the project before replying at Gate 2.

## How to run

- **Skill:** `/agile-project-lifecycle` then describe the rough idea (e.g. "A small task API with list/add/delete and a simple UI").
- The agent: discovers → writes requirements → **stops at Gate 1**. You approve or refine requirements. It plans slices and runs the first development cycle (develop → unit → integration → e2e → verify) → **stops at Gate 2**. You try the project and reply "Approved", "Feedback: ...", "Next iteration", or "Complete". If you give feedback, it loops the development cycle until you approve or complete. After "Complete" or final approval it runs Phase 3 (completion).

## Subagents

| Subagent | Role                    | When        |
|----------|-------------------------|------------|
| explore  | Codebase research (built-in) | Phase 0   |
| planner  | Slices and iteration plan    | Phase 1   |
| verifier | Confirm implementation + tests | Phase 2 (each cycle) |

## Skill and reference

- **Skill:** `.cursor/skills/agile-project-lifecycle/SKILL.md`
- **Reference (test levels, slices, requirements):** `.cursor/skills/agile-project-lifecycle/reference.md`

## See also

- [Human-in-the-loop](human-in-the-loop.md)
- [Idea to completion](idea-to-completion.md) — Simpler loop (plan gate + implement-verify gate).
- [docs/AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md)
