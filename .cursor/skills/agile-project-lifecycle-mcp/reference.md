# Agile Project Lifecycle — Reference

Use this when the agent needs definitions for test levels and lifecycle steps. (Same as base [agile-project-lifecycle](../agile-project-lifecycle/reference.md); MCP variant uses this for test pyramid and slices.)

## Test pyramid (unit → integration → e2e)

| Level | Purpose | Scope | When to run |
|-------|---------|--------|--------------|
| **Unit** | Test one unit (function, class, module) in isolation. No real DB, network, or file I/O (use mocks/stubs). | Fast, many tests. | Every development cycle; on save or in CI. |
| **Integration** | Test how components work together: API + DB, service + queue, auth + route. May use test DB or test doubles. | Medium count, slower than unit. | After implementing a slice that touches boundaries (API, DB, external calls). |
| **E2E** | Test the full user journey in a real or near-real environment (browser, real app, real API). | Few tests, slow, brittle. | After user-facing or critical-path work; or provide a manual test checklist instead. |

- **Unit:** e.g. Jest, pytest, Vitest. Run: `npm test`, `pytest`, etc.
- **Integration:** e.g. same runner with integration suite, or separate `npm run test:integration`. Use test containers or in-memory DB when possible.
- **E2E:** e.g. Playwright, Cypress, or manual checklist (steps for human to run and verify).

If the project has no integration or e2e harness yet, the agent should: add minimal setup if quick, or document "Manual integration/e2e steps" and run unit + build + run only.

## Slices (incremental deliverables)

A **slice** is a small, shippable increment that adds value and keeps the project runnable. Examples:

- Slice 1: Core API + schema + unit tests.
- Slice 2: One user flow (e.g. "list items") + integration test for API + unit for handlers.
- Slice 3: UI for that flow + e2e or manual checklist.
- Slice 4: Next feature, and so on.

The planner should suggest slices that match the stack (e.g. API-first vs UI-first) and the approved requirements.

## Requirements format

- **User-facing outcomes:** What the user or caller can do (e.g. "User can filter the list by date").
- **Acceptance criteria:** Testable conditions (e.g. "Filter returns only items in selected date range").
- **Out of scope:** Explicit exclusions so the agent doesn’t expand scope.
- **Technical constraints:** Stack, env, performance (e.g. "Must run in Node 20", "No external API calls in unit tests").

## Build and run

Every iteration should end with a **runnable** project: build succeeds and the app starts (or tests run). The agent should run the project’s build/run commands (e.g. `npm run build`, `npm start`, `python -m app`) and report success or failure so the human can try it and give feedback.
