# Agent Framework: Release with Human Approval (Human-in-the-Loop)

Real business use case: **customer-facing or production release** with a **mandatory human review** before any final release steps (tag, changelog push, deploy).

## Business context

Many teams require a human to approve changes before they reach production or customers. This workflow:

- Lets the agent do plan → implement → verify → prepare a review package.
- **Stops** and presents a clear summary and diff to the human.
- Resumes **only** after explicit approval (or handles "request changes" / "abort").

Use it for:

- New features or API changes that affect customers
- Changes that could be breaking (API contract, config, behavior)
- Compliance or policy requiring sign-off before release

## Flow

```
User: "Prepare release for [feature/API]"
        ↓
  [1] Planner subagent → scope, steps, breaking changes
        ↓
  [2] Implement (code, tests, docs); no merge/tag/deploy
        ↓
  [3] Verifier subagent (+ optional security-auditor)
        ↓
  [4] Agent builds REVIEW PACKAGE for human:
      - What changed
      - Breaking changes
      - Risk notes
      - "How to review"
        ↓
  ═══ HUMAN IN THE LOOP ═══
  Agent stops. Human reviews diff and summary.
  Human replies: "Approved" | "Request changes: ..." | "Abort"
  ═══════════════════════════
        ↓
  If "Approved" only:
  [5] Agent: release notes, tag suggestion (no deploy unless user asks)
  If "Request changes": agent loops back to implement/verify
  If "Abort": stop, no release steps
```

## Human-in-the-loop (HITL) in this workflow

| Phase              | Who       | What happens                                      |
|--------------------|-----------|----------------------------------------------------|
| Plan, implement, verify, review package | Agent     | Full automation up to the gate                    |
| **Gate**           | **Human** | Review summary + diff; approve / request changes / abort |
| After approval     | Agent     | Release notes, tag suggestion; deploy only if user explicitly asks |

The agent must **never** proceed to step 5 without an explicit approval message from the user.

## How to run

- **Skill:** `/release-with-approval` then describe the release (e.g. "Release the new billing API" or "Ship feature X").
- The agent will run steps 1–4 and then stop with the review package and handoff line. Reply "Approved" (or your chosen phrase) to continue to step 5.

## Subagents

| Subagent         | Role                    | When              |
|------------------|-------------------------|-------------------|
| planner          | Release plan, breaking changes | Step 1        |
| verifier         | Confirm tests and implementation | Step 3    |
| security-auditor | Optional security report | Step 3 (sensitive areas) |

## Skill file

`.cursor/skills/release-with-approval/SKILL.md`

## See also

- [Human-in-the-loop pattern](human-in-the-loop.md) — When and how to use HITL in agent workflows.
- [docs/AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md) — Full list of frameworks.
