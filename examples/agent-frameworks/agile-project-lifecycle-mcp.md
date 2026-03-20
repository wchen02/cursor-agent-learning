# Agent Framework: Agile Project Lifecycle + MCP (Advanced)

**Advanced.** Same as the [agile-project-lifecycle](agile-project-lifecycle.md) workflow (requirements → develop → unit → integration → e2e → feedback loop + HITL), but **enhanced with MCP** so the agent can use live docs, API schemas, or external tools during discovery, planning, and each development cycle. Use when the project depends on external APIs or libraries and you want up-to-date references without pasting docs manually.

## Business context

Use when:
- The rough idea involves **external APIs or libraries** (e.g. Stripe, React, Prisma) and you want the agent to **fetch current docs/schemas via MCP** instead of relying only on local or stale docs.
- You want the **full agile lifecycle** (requirements gate → slices → unit/integration/e2e → feedback loop) **plus** MCP-driven research and implementation.
- You optionally want to **audit or gate MCP usage** (e.g. log MCP calls per iteration, or block certain tools until human approval); see [mcp-hooks-audit.md](mcp-hooks-audit.md).

## Flow (with MCP touchpoints)

The phases match the base [agile-project-lifecycle](agile-project-lifecycle.md); MCP is used at the points below.

```
User: rough idea (e.g. "A small app using Stripe Checkout and a React UI")
        ↓
  [Phase 0] Discovery & requirements
  - Research: explore codebase + MCP (fetch library/API docs or schema)
  - Clarify idea using retrieved docs; write requirements (outcomes, acceptance criteria, out of scope)
        ↓
  ═══ GATE 1: HUMAN REVIEW (REQUIREMENTS) ═══
  (unchanged)
        ↓
  [Phase 1] Iteration planning
  - Planner: slices; optionally use MCP to refine scope (e.g. "what Stripe endpoints exist?")
        ↓
  ┌─────────────────────────────────────────────────────────────────────────────┐
  │  [Phase 2] DEVELOPMENT CYCLE (loop)                                          │
  │  - Develop: use MCP to look up docs/schema as needed (APIs, components)     │
  │  - Unit → Integration → E2E → Verifier (verifier can use MCP for compliance)│
  │  - GATE 2: HUMAN REVIEW (unchanged)                                          │
  └─────────────────────────────────────────────────────────────────────────────┘
        ↓
  [Phase 3] Completion (unchanged)
```

## Where MCP is used

| Phase / step        | MCP usage |
|---------------------|-----------|
| **Phase 0 — Discovery** | Call MCP tools or fetch resources to get **current docs or API schema** for the idea (e.g. Context7 for React, Stripe MCP for payments). Use this to clarify scope and write accurate requirements. |
| **Phase 1 — Planning**  | Optional: planner (or main agent) uses MCP to answer “what endpoints/capabilities exist?” so slices are well-scoped. |
| **Phase 2 — Develop**   | During implementation, **call MCP** whenever the agent needs up-to-date API or library details (signatures, options, examples). Prefer checking tool schema before each MCP call. |
| **Phase 2 — Verify**    | Optional: verifier can use MCP to check implementation against current docs (e.g. “does this match the official API?”). |
| **Optional — Hooks**    | Use **beforeMCPExecution** / **afterMCPExecution** to audit MCP usage per iteration or gate sensitive tools; see [mcp-hooks-audit.md](mcp-hooks-audit.md). |

## How to run

- **Skill:** **`/agile-project-lifecycle-mcp`** — dedicated MCP skill: [.cursor/skills/agile-project-lifecycle-mcp/SKILL.md](../../.cursor/skills/agile-project-lifecycle-mcp/SKILL.md). Then describe the idea (e.g.
  - “Use the agile lifecycle to build a small Stripe Checkout flow and a React UI; use MCP (Context7 / Stripe) for up-to-date docs.”
  - “Agile lifecycle for a task API that uses [external API]; fetch the API schema via MCP during discovery and development.”
- **Rule:** `@mcp-patterns` — [.cursor/rules/mcp-patterns.mdc](../../.cursor/rules/mcp-patterns.mdc). **Agent (optional):** mcp-docs-helper — [.cursor/agents/mcp-docs-helper.md](../../.cursor/agents/mcp-docs-helper.md). **Hooks:** [.cursor/hooks/examples/mcp-hooks.example.json](../../.cursor/hooks/examples/mcp-hooks.example.json), [.cursor/hooks/README.md](../../.cursor/hooks/README.md).

## MCP best practices in this flow

1. **Check tool schema first** — Before calling an MCP tool, read the tool descriptor (e.g. `mcps/<server>/tools/<tool>.json`) so parameters and required fields are correct.
2. **Discovery once, detail as needed** — In Phase 0, fetch high-level docs/schema enough to write requirements; in Phase 2, fetch finer-grained details per slice.
3. **Subagents and MCP** — explore, planner, and verifier inherit MCP; they can call the same servers when their step needs live docs or data.
4. **Hooks for compliance** — If you need an audit trail or to block certain MCP tools (e.g. until Gate 2 approval), add hooks as in [mcp-hooks-audit.md](mcp-hooks-audit.md).

## Skill, rule, and reference

- **Dedicated MCP skill:** `.cursor/skills/agile-project-lifecycle-mcp/SKILL.md` — invoke **`/agile-project-lifecycle-mcp`**. Same phases and gates as the base skill, with MCP baked in for Phase 0, 1, and 2.
- **MCP rule:** `.cursor/rules/mcp-patterns.mdc` — when to use MCP, server setup, check-tool-schema, hooks.
- **Reference:** `.cursor/skills/agile-project-lifecycle-mcp/reference.md` (test pyramid, slices; same as base).


## Server setup in this repo

A working MCP server (**project-docs**) and config are in [examples/mcp-servers/README.md](../mcp-servers/README.md) and [.cursor/mcp.json.example](../../.cursor/mcp.json.example). Set it up to use MCP during the agile lifecycle (e.g. “Use project-docs for docs”).

## See also

- [agile-project-lifecycle.md](agile-project-lifecycle.md) — Base workflow without MCP
- [mcp-docs-and-implement.md](mcp-docs-and-implement.md) — MCP → plan → implement (simpler, no full lifecycle)
- [mcp-hooks-audit.md](mcp-hooks-audit.md) — Audit or gate MCP tool use
- [examples/mcp-servers/README.md](mcp-servers/README.md) — MCP server setup
- [docs/TIPS-AND-TRICKS.md](../../docs/TIPS-AND-TRICKS.md) — MCP and hooks
- [docs/AGENT-FRAMEWORK-EXAMPLES.md](../../docs/AGENT-FRAMEWORK-EXAMPLES.md)
