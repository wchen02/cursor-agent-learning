# Human-in-the-Loop (HITL) in Agent Workflows

**Human-in-the-loop** means the workflow includes at least one step where a **human must review, approve, or provide input** before the agent continues. The agent stops at that step and does not proceed until the human responds.

## Why use HITL

- **Safety:** Prevent the agent from merging, deploying, or changing production without explicit approval.
- **Compliance:** Meet policies that require human sign-off (e.g. before release, before touching payment or PII).
- **Quality:** A human reviews the diff and summary before final steps; catches intent errors or edge cases.
- **Control:** You decide what gets shipped; the agent prepares and suggests, you approve.

## Pattern

1. **Agent does work** — Plan, implement, verify, and prepare a **review package** (summary + what changed + risks).
2. **Agent stops and asks** — Output a clear handoff: "Please review. Reply with: Approved / Request changes / Abort."
3. **Human responds** — Approve, request changes, or abort.
4. **Agent continues only if approved** — If approved, agent runs post-approval steps (e.g. release notes, tag suggestion). If "request changes," agent loops back. If "abort," agent stops.

The agent must **never** assume approval. If the human has not replied with an explicit approval phrase, treat as not approved.

## Real business examples in this repo

**[Release with approval](release-with-approval.md)** — A full workflow for customer-facing or production releases:

- Agent: plan → implement → verify → build review package.
- **Human:** Review diff and summary; reply Approved / Request changes / Abort.
- Agent (after approval only): release notes, tag suggestion; deploy only if user explicitly asks.

Invoke with: **`/release-with-approval`** then describe the release.

**[Idea to completion](idea-to-completion.md)** — Rough idea to project completion with **two HITL gates** and a **loop**: Gate 1 after the plan (approve/refine/abort); Gate 2 after each implement+verify pass (approve/request changes/abort). If the user requests changes, the agent loops (implement → verify → Gate 2) until they approve. Invoke with: **`/idea-to-completion`** then describe the rough idea.

**[Agile project lifecycle](agile-project-lifecycle.md)** — **Project-level** full agile lifecycle (Replit-style): requirements (Gate 1) → development → **unit → integration → e2e** tests → Gate 2 (try project, then Approve / Feedback / Next iteration / Complete). Loops until the user says "Complete." Invoke with: **`/agile-project-lifecycle`** then describe the rough idea.

## Where to add HITL in your own workflows

- **Before merge or push** — Agent prepares PR and summary; human approves before "merge" or "push."
- **Before deploy or tag** — As in release-with-approval: agent prepares; human approves; then agent suggests tag/release notes (or you run deploy yourself).
- **Before applying security fixes** — Agent proposes patches; human reviews and approves which to apply.
- **Before schema or config change** — Agent drafts migration or config; human approves before applying to production.

Encode the gate in the skill: "Stop and output [handoff]. Do not run the next step until the user replies with approval."
