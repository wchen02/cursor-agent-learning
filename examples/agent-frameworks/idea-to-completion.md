# Agent Framework: Idea to Completion (Loop + Human-in-the-Loop)

End-to-end workflow from a **rough idea** to **project completion**, with **loops** and **two human-in-the-loop gates**: approve the plan, then approve the implementation (with optional "request changes" to loop until approved).

## Business context

Use when:
- The user has a vague or high-level idea and wants to reach a shippable outcome.
- You want human approval of both the **plan** and the **implementation** before completion.
- You expect iteration: the human can request changes and the agent implements → verifies → presents again until approved.

## Flow (with loop)

```
User: rough idea (e.g. "Add a dashboard for X", "Better error reporting")
        ↓
  [Phase 1] Clarify
  - Research (explore / codebase search)
  - Summarize "what done looks like"; optional 1–2 clarifying questions
        ↓
  [Phase 2] Plan
  - Planner subagent → scope, steps, dependencies
        ↓
  ═══ GATE 1: HUMAN REVIEW (PLAN) ═══
  Agent stops. Human replies: "Approved" | "Refine: ..." | "Abort"
  ═════════════════════════════════════
  If "Refine" → re-plan, show plan, GATE 1 again
  If "Abort" → stop
  If "Approved" ↓
        ↓
  ┌─────────────────────────────────────────────────────────┐
  │  [Phase 3] IMPLEMENT → VERIFY → GATE 2 (loop)            │
  │                                                          │
  │  Implement (code, tests, docs)                           │
  │       ↓                                                  │
  │  Verifier subagent                                       │
  │       ↓                                                  │
  │  Review package for human                                │
  │       ↓                                                  │
  │  ═══ GATE 2: HUMAN REVIEW (IMPLEMENTATION) ═══            │
  │  Agent stops. Human: "Approved" | "Request changes: ..."  │
  │  | "Abort"                                                │
  │  ═══════════════════════════════════════════════════════  │
  │       ↓                                                  │
  │  If "Request changes" → back to Implement (loop)         │
  │  If "Abort" → stop                                        │
  │  If "Approved" → exit loop ↓                              │
  └─────────────────────────────────────────────────────────┘
        ↓
  [Phase 4] Completion (after approval only)
  - Completion checklist
  - Release notes / changelog draft
  - Handoff (what human does next: deploy, tag, PR)
```

## Human-in-the-loop gates

| Gate   | When              | Human options              | Agent action after reply        |
|--------|-------------------|----------------------------|----------------------------------|
| Gate 1 | After plan        | Approve / Refine / Abort   | Continue to Phase 3, or re-plan, or stop |
| Gate 2 | After implement + verify | Approve / Request changes / Abort | Phase 4, or loop to implement, or stop |

The agent **loops** at Phase 3 until the human approves at Gate 2 (or aborts).

## How to run

- **Skill:** `/idea-to-completion` then describe the rough idea (e.g. "I want a simple dashboard that shows last 7 days of API errors").
- The agent will: clarify (research + summary) → plan → **stop at Gate 1**. You approve or refine the plan. Then it implements → verifies → **stop at Gate 2**. You approve or request changes; if you request changes, it loops until you approve. After approval it runs Phase 4 (completion checklist, release notes, handoff).

## Subagents

| Subagent | Role                    | When        |
|----------|-------------------------|------------|
| explore  | Codebase research (built-in) | Phase 1   |
| planner  | Plan only               | Phase 2    |
| verifier | Confirm implementation  | Phase 3 (each loop) |

## Skill file

`.cursor/skills/idea-to-completion/SKILL.md`

## See also

- [Human-in-the-loop](human-in-the-loop.md) — Pattern for HITL gates.
- [Release with approval](release-with-approval.md) — Single approval gate before release.
- [docs/AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md) — Full list of frameworks.
