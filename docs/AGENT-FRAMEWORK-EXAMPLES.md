# Agent Framework Examples

An **agent framework** here means a **repeatable workflow** that combines rules, skills, and subagents in a fixed order. You invoke one entry point (e.g. a skill or a short prompt), and the agent runs the full pipeline.

These examples live in this repo so you can run them and adapt them to your projects.

**Browse by category (paths):** [examples/README.md](../examples/README.md) lists every example folder; [examples/agent-frameworks/README.md](../examples/agent-frameworks/README.md) groups framework markdown by **core delivery**, **human gates & lifecycle**, **context on disk**, and **MCP / hooks / shell**.

| Theme | Sections in *this* doc |
|-------|-------------------------|
| Core delivery (feature, bugfix, research, security) | §1–4 |
| Human gates & product lifecycle | §5–7 |
| MCP-involved (docs, hooks, agile + MCP) | §8 |
| Shell vs hooks vs MCP tools | §9 |
| Local Markdown memory | §10 |
| Full stack + split state (project vibe master) | §11 |

---

## 1. Feature development framework

**Goal:** Implement a new feature with a clear plan and verification.

**Flow:**

1. **Plan** — Invoke the **planner** subagent with the feature description. It returns scope, numbered steps, dependencies, and notes. No code yet.
2. **Implement** — You or the main agent implements the steps (one by one or in batches). Use project rules (e.g. `@general-conventions`, `@api-conventions`) so style stays consistent.
3. **Verify** — Invoke the **verifier** subagent to confirm the implementation matches the plan, tests pass, and nothing obvious is broken.

**How to run:**

- Use the skill: **`/feature-development`** then describe the feature. The agent will run planner → implement → verifier.
- Or do it manually: “Use the planner to break down [feature]. Then implement the steps. Finally use the verifier to confirm.”

**Subagents used:** `planner` (readonly), `verifier`  
**Skills:** `feature-development` (`.cursor/skills/feature-development/SKILL.md`)  
**Written workflow:** [examples/agent-frameworks/feature-development.md](../examples/agent-frameworks/feature-development.md)

---

## 2. Bugfix and verify framework

**Goal:** Fix a bug or test failure and confirm the fix.

**Flow:**

1. **Debug** — Invoke the **debugger** subagent with the error message, stack trace, or failing test. It returns root cause, location, and a minimal fix suggestion.
2. **Fix** — Apply the fix (main agent or you). Prefer the minimal change the debugger suggested; expand only if needed.
3. **Verify** — Invoke the **verifier** subagent to confirm the fix works (e.g. re-run the failing test, check related behavior).

**How to run:**

- Use the skill: **`/bugfix-and-verify`** and paste the error or describe the failure. The agent will run debugger → fix → verifier.
- Or: “Run the debugger on this error” then “Use the verifier to confirm the fix.”

**Subagents used:** `debugger`, `verifier`  
**Skills:** `bugfix-and-verify` (`.cursor/skills/bugfix-and-verify/SKILL.md`)  
**Written workflow:** [examples/agent-frameworks/bugfix-and-verify.md](../examples/agent-frameworks/bugfix-and-verify.md)

---

## 3. Security review framework

**Goal:** Review code for security issues and produce a structured report.

**Flow:**

1. **Audit** — Run the **security-audit** skill (full or quick). It checks dependencies, secrets, auth, and inputs, and follows the format in the skill’s reference/examples.
2. **Deep review (optional)** — For sensitive areas (auth, payments, PII), invoke the **security-auditor** subagent. It is readonly and only reports; no code changes.

**How to run:**

- **`/security-audit`** for the audit workflow.
- “Use the security-auditor subagent on the auth module” for a focused, readonly security pass.

**Subagents used:** `security-auditor` (readonly)  
**Skills:** `security-audit` (`.cursor/skills/security-audit/SKILL.md`)  
**Written workflow:** [examples/agent-frameworks/security-review.md](../examples/agent-frameworks/security-review.md)

---

## 4. Research → plan → implement framework

**Goal:** When the task is unclear or large, research first, then plan, then implement.

**Flow:**

1. **Research** — Use the main agent (or built-in **explore** subagent) to search the codebase and docs. Answer: What exists? What’s the current pattern? What’s missing?
2. **Plan** — Invoke the **planner** subagent with the research summary and the user’s goal. Get scope, steps, dependencies, notes.
3. **Implement** — Execute the plan step by step, following project rules. Optionally run **verifier** after implementation.

**How to run:**

- Use the skill: **`/research-plan-implement`** then describe the unclear or large task. The agent will run research → plan → implement (and optionally verify).
- Or: “Research how we handle auth in this repo, then use the planner to plan adding OAuth, then implement the first two steps.”

**Subagents used:** explore (built-in), `planner`, optionally `verifier`  
**Skills:** `research-plan-implement` (`.cursor/skills/research-plan-implement/SKILL.md`)  
**Written workflow:** [examples/agent-frameworks/research-plan-implement.md](../examples/agent-frameworks/research-plan-implement.md)

---

## 5. Real business use case: Release with human approval (human-in-the-loop)

**Goal:** Prepare a **customer-facing or production release** with a **mandatory human review** before any final steps (release notes, tag, deploy). The agent does plan → implement → verify → review package, then **stops** and waits for explicit human approval; it proceeds only after the user approves.

**Flow:**

1. **Plan** — **planner** subagent: scope, steps, breaking changes, rollout notes.
2. **Implement** — Code, tests, docs; no merge, tag, or deploy.
3. **Verify** — **verifier** subagent; optionally **security-auditor** if the change touches auth/payments/PII.
4. **Review package** — Agent produces a summary for the human: what changed, breaking changes, risk notes, how to review. Then it outputs an **explicit handoff**: “Please review. Reply with: Approved / Request changes / Abort.” **Stop. Do not run step 5 until the user replies.**
5. **After human approval only** — If the user replied with approval (e.g. “Approved” or “Looks good”), generate release notes and suggest tag/version; do not deploy unless the user explicitly asks. If they said “Request changes,” loop back to implement/verify. If “Abort,” stop.

**How to run:**

- **Skill:** **`/release-with-approval`** then describe the release (e.g. “Release the new billing API” or “Ship feature X”). The agent runs steps 1–4 and stops at the human gate. Reply “Approved” to continue to step 5.

**Subagents used:** `planner`, `verifier`, optionally `security-auditor` (readonly)  
**Skills:** `release-with-approval` (`.cursor/skills/release-with-approval/SKILL.md`)  
**Written workflow:** [examples/agent-frameworks/release-with-approval.md](../examples/agent-frameworks/release-with-approval.md)  
**HITL pattern:** [examples/agent-frameworks/human-in-the-loop.md](../examples/agent-frameworks/human-in-the-loop.md)

---

## 6. Rough idea to project completion (loop + human-in-the-loop)

**Goal:** Take a **rough or vague idea** all the way to **project completion** (shippable outcome) using **loops** and **two human-in-the-loop gates**: one after the plan, one after each implementation pass. The agent can loop (implement → verify → human review) until the human approves.

**Flow:**

1. **Clarify** — Research the codebase (explore subagent or main agent). Summarize what "done" looks like; optionally ask 1–2 clarifying questions and incorporate answers.
2. **Plan** — **planner** subagent: scope, steps, dependencies. Present the plan. **Gate 1:** Output handoff: "Approve plan / Refine / Abort." **Stop.** If user says "Refine," re-plan and show Gate 1 again. If "Approved," continue.
3. **Implement → Verify → Gate 2 (loop)** — Implement the plan (code, tests, docs). Run **verifier** subagent. Build review package for human. **Gate 2:** Output handoff: "Approved / Request changes / Abort." **Stop.** If "Request changes," apply feedback and repeat: implement → verify → Gate 2. Loop until user says "Approved" or "Abort."
4. **Completion (after approval only)** — Run only after user approved at Gate 2. Produce completion checklist, release notes/changelog draft, and handoff (what the human does next: deploy, tag, PR). Do not deploy unless the user explicitly asks.

**How to run:**

- **Skill:** **`/idea-to-completion`** then describe the rough idea (e.g. "Add a dashboard for API errors in the last 7 days"). The agent clarifies → plans → stops at Gate 1. You approve or refine the plan. It implements → verifies → stops at Gate 2. You approve or request changes; if you request changes, it loops until you approve. After approval it runs completion.

**Subagents used:** explore (built-in), `planner`, `verifier`  
**Skills:** `idea-to-completion` (`.cursor/skills/idea-to-completion/SKILL.md`)  
**Written workflow:** [examples/agent-frameworks/idea-to-completion.md](../examples/agent-frameworks/idea-to-completion.md)

---

## 7. Agile project lifecycle (Replit-style, full loop + HITL)

**Goal:** Take a **rough idea** to a **working project** at **project level** using a full **agile development lifecycle**: **requirements** (with human approval) → **development** → **unit tests** → **integration tests** → **e2e or manual test** → **feedback loop** with human-in-the-loop until completion. Replit-style: iterative, runnable every cycle; human tries the project and replies Approve / Feedback / Next iteration / Complete.

**Flow:**

1. **Phase 0: Discovery and requirements** — Research (explore), clarify idea, write requirements (user-facing outcomes, acceptance criteria, out of scope). **Gate 1:** "Approve requirements / Refine / Abort." **Stop.** If "Refine," re-output requirements and Gate 1 again. If "Approved," continue.
2. **Phase 1: Iteration planning** — **planner** subagent: break into slices (e.g. Slice 1 API+unit, Slice 2 integration, Slice 3 e2e). Pick current slice.
3. **Phase 2: Development cycle (loop)** — For current slice: **Develop** (code, runnable) → **Unit tests** (write + run, fix until pass) → **Integration tests** (write + run if applicable) → **E2E or manual checklist** (write + run or give steps) → **Verifier** + build/run. **Gate 2:** Present iteration summary; "Approve / Next iteration / Feedback: ... / Complete / Abort." **Stop.** If "Feedback," apply and re-run develop → unit → integration → e2e → verify → Gate 2. If "Approved" or "Next iteration," go to next slice or Phase 3. If "Complete," go to Phase 3.
4. **Phase 3: Completion** — Run only after "Complete" or final approval. Completion checklist, release notes draft, handoff. Do not deploy unless the user asks.

**How to run:**

- **Skill:** **`/agile-project-lifecycle`** then describe the rough idea (e.g. "A small task API with list/add/delete and a simple UI"). Agent: requirements → Gate 1 → plan slices → development cycle (unit → integration → e2e) → Gate 2. You try the project and reply; if you say "Feedback: ..." it loops the cycle until you approve or complete. After "Complete" it runs Phase 3.

**Subagents used:** explore (built-in), `planner`, `verifier`  
**Skills:** `agile-project-lifecycle` (`.cursor/skills/agile-project-lifecycle/SKILL.md`)  
**Reference (test pyramid, slices):** `.cursor/skills/agile-project-lifecycle/reference.md`  
**Written workflow:** [examples/agent-frameworks/agile-project-lifecycle.md](../examples/agent-frameworks/agile-project-lifecycle.md)

---

## 8. Advanced: MCP-involved frameworks

These frameworks use **MCP** (Model Context Protocol) so the agent can call external tools or read resources (e.g. live docs, API schemas). Configure MCP servers in Cursor settings; see [TIPS-AND-TRICKS.md](TIPS-AND-TRICKS.md) and Cursor’s MCP docs.

**Example in this repo:** A working stdio MCP server (**project-docs**) and config live in [examples/mcp-servers/](../examples/mcp-servers/) and [.cursor/mcp.json.example](../.cursor/mcp.json.example). Copy the example to `.cursor/mcp.json`, run `npm install` in `examples/mcp-servers/project-docs/`, then restart Cursor to use it with the workflows below.

### 8a. MCP docs lookup → Plan → Implement

**Goal:** Implement a feature using **up-to-date docs or live data** fetched via MCP (e.g. Context7, Stripe, internal API schema). The agent uses MCP tools/resources first, then plans and implements.

**Flow:**

1. **MCP** — Agent calls MCP tools or fetches resources to get current docs/schema (e.g. library docs, API reference).
2. **Plan (optional)** — **planner** subagent can refine scope using the fetched info.
3. **Implement** — Code following the retrieved docs; call MCP again if more detail is needed.
4. **Verify (optional)** — **verifier** subagent to confirm implementation.

**How to run:**

- Use the skill: **`/mcp-docs-and-implement`** then describe the feature and library/API (e.g. “Add checkout using Stripe; use MCP for docs”).
- Or: “Use the docs MCP (Context7) to look up [library] for [task], then implement [feature].”

**Skills:** `mcp-docs-and-implement` (`.cursor/skills/mcp-docs-and-implement/SKILL.md`)  
**Rule:** `@mcp-patterns` (`.cursor/rules/mcp-patterns.mdc`) — server setup, check-tool-schema, hooks.  
**Agent (optional):** `mcp-docs-helper` (`.cursor/agents/mcp-docs-helper.md`) — fetch and summarize docs via MCP.  
**Hooks:** `.cursor/hooks/examples/mcp-hooks.example.json`, `.cursor/hooks/advanced/mcp-audit.sh` — see `.cursor/hooks/README.md`.  
**Written workflow:** [examples/agent-frameworks/mcp-docs-and-implement.md](../examples/agent-frameworks/mcp-docs-and-implement.md)

### 8b. MCP hooks: audit and gate tool use

**Goal:** **Audit** or **restrict** which MCP tools run using **beforeMCPExecution** / **afterMCPExecution** hooks. Use for compliance, security, or to gate MCP usage in release workflows.

**Flow:**

- **beforeMCPExecution** — Script or prompt-based hook receives server, tool name, params; can allow or deny (exit 2 to block).
- **afterMCPExecution** — Optional audit logging after each MCP call.

Combine with release-with-approval or security-review so MCP usage is logged or restricted until human approval.

**Dedicated MCP hooks:** Script `.cursor/hooks/advanced/mcp-audit.sh` and config `.cursor/hooks/examples/mcp-hooks.example.json` (copy into `hooks.json`). **Rule:** `@mcp-patterns` (`.cursor/rules/mcp-patterns.mdc`). See [.cursor/hooks/README.md](../.cursor/hooks/README.md) (MCP hooks section) and [.cursor/hooks/advanced/README.md](../.cursor/hooks/advanced/README.md).

**Written workflow:** [examples/agent-frameworks/mcp-hooks-audit.md](../examples/agent-frameworks/mcp-hooks-audit.md)

### 8c. Agile project lifecycle + MCP (advanced)

**Goal:** Run the **full agile-project-lifecycle** workflow (requirements → develop → unit → integration → e2e → feedback loop + HITL) with **MCP** used for live docs, API schemas, or external tools during discovery, planning, and each development cycle. Use when the project depends on external APIs or libraries and you want up-to-date references without pasting docs.

**Flow:**

1. **Phase 0 (Discovery & requirements)** — Research codebase **and** use MCP to fetch current docs or API schema for the idea. Clarify and write requirements using retrieved info. **Gate 1** (approve requirements) unchanged.
2. **Phase 1 (Iteration planning)** — Planner produces slices; optionally use MCP to refine scope (e.g. “what endpoints exist?”).
3. **Phase 2 (Development cycle)** — **Develop:** call MCP whenever the agent needs up-to-date API/library details. Unit → integration → e2e → verifier (verifier can use MCP for docs compliance). **Gate 2** (iteration feedback) unchanged. Loop until "Complete" or final approval.
4. **Phase 3 (Completion)** — Unchanged. Optionally use **beforeMCPExecution** / **afterMCPExecution** hooks to audit or gate MCP usage; see 8b.

**How to run:**

- **Skill:** **`/agile-project-lifecycle-mcp`** (`.cursor/skills/agile-project-lifecycle-mcp/SKILL.md`) then describe the idea. **Rule:** `@mcp-patterns`. **Agent (optional):** `mcp-docs-helper`. **Hooks:** see `.cursor/hooks/README.md` (MCP section), e.g. “Use the agile lifecycle to build a Stripe Checkout flow and React UI; use MCP (Context7 / Stripe) for up-to-date docs.”

**Subagents used:** explore, planner, verifier (same as base agile lifecycle); optional **mcp-docs-helper** for delegated doc fetch; all can use MCP when their step needs live docs/data.  
**Skills:** `agile-project-lifecycle-mcp` (`.cursor/skills/agile-project-lifecycle-mcp/SKILL.md`) — same phases and gates as `agile-project-lifecycle`, with MCP during discovery, planning, and development.  
**Written workflow:** [examples/agent-frameworks/agile-project-lifecycle-mcp.md](../examples/agent-frameworks/agile-project-lifecycle-mcp.md)

---

## 9. Tools, shell, and script calling (learning)

**Goal:** See how **shell commands**, **hook scripts** around shell, and **MCP tools** differ—using safe repo scripts and optional MCP discovery.

**Flow:**

1. **Shell** — Agent runs `./examples/scripts/demo-info.sh` and `./examples/scripts/count-docs-md.sh` from repo root (read-only demos).
2. **Hooks (optional)** — `beforeShellExecution` / `afterShellExecution` with `.cursor/hooks/advanced/audit.sh` or `block-risky-shell.sh` (see [QUICK-REFERENCE.md](QUICK-REFERENCE.md)).
3. **MCP (optional)** — **project-docs** tool `list_example_scripts` returns [examples/scripts/README.md](../examples/scripts/README.md) without executing scripts on the server. Check tool schema before calling.

**How to run:**

- **Skill:** **`/tool-script-calling`** (`.cursor/skills/tool-script-calling/SKILL.md`).
- **Doc:** [examples/agent-frameworks/tools-and-shell-calling.md](../examples/agent-frameworks/tools-and-shell-calling.md).

**MCP:** `list_example_scripts` on **project-docs** ([examples/mcp-servers/README.md](../examples/mcp-servers/README.md)). **Rule:** `@mcp-patterns` when combining with other MCP workflows.

---

## 10. Local file memory (Markdown in the repo)

**Goal:** Persist **session-spanning context**—decisions, open questions, constraints—in a **normal Markdown file** the agent reads at the start of work and updates after substantive changes. Complements **rules** (stable conventions) and **chat history** (ephemeral). Learn this **before** the full project vibe master workflow (**section 11** below — [EXERCISES.md](EXERCISES.md) exercise **20**): same “persist in Markdown” idea at **one-file** scale.

**Flow:**

1. **Path** — e.g. `.cursor/agent-memory/MEMORY.md` (create from [local-file-memory-template/MEMORY.md](../examples/agent-frameworks/local-file-memory-template/MEMORY.md) if needed).
2. **Read** — Agent loads **Current focus**, **Decisions**, **Open questions**, **Do not forget** before continuing.
3. **Work** — User task proceeds using that context.
4. **Write** — Agent appends dated decisions, checks off questions, refreshes focus—without storing secrets.

**How to run:**

- **Skill:** **`/local-file-memory`** (`.cursor/skills/local-file-memory/SKILL.md`) then describe the task or “resume from memory.”
- Or manually: “Read `.cursor/agent-memory/MEMORY.md` first, then …” and “Update the memory file with what we decided.”

**When to use vs project vibe master:** One file or a few files = **lightweight** (this section; [EXERCISES.md](EXERCISES.md) exercise **19**). Split state under `.cursor/project-vibe-master/` + **`/project-vibe-master-workflow`** = full orchestration — see **section 11** below and exercise **20** in [EXERCISES.md](EXERCISES.md).

**Skills:** `local-file-memory` (`.cursor/skills/local-file-memory/SKILL.md`)  
**Written workflow:** [examples/agent-frameworks/local-file-memory.md](../examples/agent-frameworks/local-file-memory.md)  
**Template:** [examples/agent-frameworks/local-file-memory-template/](../examples/agent-frameworks/local-file-memory-template/)

---

## 11. Advanced: Project vibe master workflow (full stack)

**Goal:** Run one **idealized project-level** narrative that **layers every technique** this repo teaches: **rules** (conventions, MCP, HITL, optional TypeScript/API rules), **safe shell scripts** and optional **project-docs** MCP discovery, **hooks** (shell + MCP audit/gate when enabled), **all major subagents** (explore, planner, debugger, verifier, security-auditor, mcp-docs-helper), **three human-in-the-loop gates** (requirements, iteration, release handoff), plus **`/security-audit`**, **`/code-review`**, and **`/deploy-checklist`** where appropriate.

**Recommended first:** [local-file-memory.md](../examples/agent-frameworks/local-file-memory.md) (exercise **19**) — one-file persisted memory; this workflow scales the same idea to **split state** plus a full stack runbook (exercise **20**).

**On-disk progress (resume):** The skill uses **`.cursor/project-vibe-master/`** — copy the template tree [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../.cursor/skills/project-vibe-master-workflow/initial-state/) (split files: `meta.md`, `progress.md`, `gates.md`, `slices/`, etc.) so every run **reads** in order and **updates only the files that changed**. Rerun **`/project-vibe-master-workflow`** in a new chat to pick up where you left off. Optional **generated** practice artifacts go in [`.cursor/skills/project-vibe-master-workflow/data/`](../.cursor/skills/project-vibe-master-workflow/data/). [project-vibe-master-state.template.md](../examples/agent-frameworks/project-vibe-master-state.template.md) is a short pointer for older links.

**Flow (high level):**

1. **Phase 0 — Pre-flight** — Apply `@general-conventions`, `@mcp-patterns` (if MCP), `@human-in-the-loop` at gates; optionally run `./examples/scripts/demo-info.sh` and `./examples/scripts/count-docs-md.sh`; optional MCP (`list_example_scripts`, doc fetch); acknowledge hooks if the user enabled them (see `.cursor/hooks/README.md`).
2. **Phase 1 — Discovery & requirements** — **explore** + MCP for external docs/APIs; optional **`/security-audit`** or **security-auditor** subagent; write requirements. **Gate 1:** Approve requirements / Refine / Abort. **Stop.**
3. **Phase 2 — Plan slices** — **planner**; optional MCP for scope. Present current slice.
4. **Phase 3 — Per-slice loop** — Develop (MCP as needed) → unit → integration → e2e/manual; on failure **debugger** → fix (mini **`/bugfix-and-verify`**); **verifier**; optional MCP compliance check. **Gate 2:** Approve / Next slice / Feedback / Complete / Abort. **Stop.** Repeat until Complete or final approval.
5. **Phase 4 — Quality & ship prep** — **`/code-review`**; **security-auditor** if auth/payments/PII; **`/deploy-checklist`**.
6. **Phase 5 — Release handoff** — Same pattern as **`/release-with-approval`**: review package; **Gate 3:** Approved / Request changes / Abort; no tag/deploy unless the user explicitly asks after approval.

**How to run:**

- **Skill:** **`/project-vibe-master-workflow`** (`.cursor/skills/project-vibe-master-workflow/SKILL.md`) then describe the project (e.g. “Greenfield task API + React UI with Stripe; use MCP for docs; I have MCP audit hooks on”).
- **Technique map:** `.cursor/skills/project-vibe-master-workflow/reference.md`
- **Written workflow:** [examples/agent-frameworks/project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md)
- **State template (in skill):** [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../.cursor/skills/project-vibe-master-workflow/initial-state/) — optional generated data: [`.cursor/skills/project-vibe-master-workflow/data/`](../.cursor/skills/project-vibe-master-workflow/data/) — pointer doc: [project-vibe-master-state.template.md](../examples/agent-frameworks/project-vibe-master-state.template.md)

**Subagents used:** explore, planner, debugger, verifier, optional security-auditor, optional mcp-docs-helper  
**Skills invoked by reference:** `security-audit`, `code-review`, `deploy-checklist`; conceptually aligns with `agile-project-lifecycle-mcp`, `release-with-approval`, `tool-script-calling`, `bugfix-and-verify`  
**Rules:** `@general-conventions`, `@mcp-patterns`, `@human-in-the-loop`, optional `@typescript-patterns`, `@api-conventions`  
**Hooks (optional):** `.cursor/hooks/examples/mcp-hooks.example.json`, `.cursor/hooks/advanced/mcp-audit.sh`, shell audit scripts — see `.cursor/hooks/README.md`

---

## Summary table

| Framework              | Entry point              | Subagents used              | Use when                          |
|------------------------|--------------------------|-----------------------------|-----------------------------------|
| Feature development    | `/feature-development` | planner, verifier           | New feature with clear outcome    |
| Bugfix and verify      | `/bugfix-and-verify` | debugger, verifier          | Bug or failing test               |
| Security review        | **`/security-audit`** (optional **`/security-auditor`** subagent) | security-auditor | Audit or security pass            |
| Research → plan → implement | `/research-plan-implement` | explore, planner, verifier | Unclear or large task             |
| **Release with approval (HITL)** | **`/release-with-approval`** | planner, verifier, optional security-auditor | Customer-facing or production release; human must approve before final steps |
| **Idea to completion (loop + HITL)** | **`/idea-to-completion`** | explore, planner, verifier | Rough idea → plan gate → implement-verify loop until human approves → completion |
| **Agile project lifecycle (Replit-style)** | **`/agile-project-lifecycle`** | explore, planner, verifier | Requirements gate → dev → unit → integration → e2e → feedback loop + HITL until complete |
| **MCP docs → plan → implement** | `/mcp-docs-and-implement` | planner, verifier (optional) | Fetch docs/data via MCP → plan → implement (advanced) |
| **MCP hooks (audit/gate)** | hooks.json + script/prompt | — | Audit or block MCP tool calls; combine with release/security (advanced) |
| **Agile lifecycle + MCP (advanced)** | `/agile-project-lifecycle-mcp` | explore, planner, verifier, optional mcp-docs-helper | Full agile lifecycle with MCP for live docs/APIs in discovery and dev (advanced) |
| **Tools / shell / scripts (learning)** | **`/tool-script-calling`** | — | Shell demos, hook scripts, MCP `list_example_scripts` (project-docs) |
| **Local file memory** | **`/local-file-memory`** | — | **One (or few) Markdown files** for decisions / open questions across chats; learn before project vibe master |
| **Project vibe master (full stack)** | **`/project-vibe-master-workflow`** | explore, planner, debugger, verifier, optional security-auditor, optional mcp-docs-helper | Full stack + **split on-disk state** (template in skill `initial-state/` → `.cursor/project-vibe-master/`; optional practice artifacts in skill `data/`) |

---

## Customizing frameworks

- **Add or remove steps** — Edit the skill’s SKILL.md or the workflow markdown in `examples/agent-frameworks/`.
- **Add rules** — @-mention rules inside the workflow (e.g. `@api-conventions` when implementing API steps).
- **Add subagents** — Create new agents in `.cursor/agents/` and reference them in the skill (e.g. “Then invoke the code-reviewer subagent”).
- **Chain skills** — A skill can say “After step 3, run the code-review skill” so one command runs multiple workflows.

- **Human-in-the-loop (HITL)** — Add a step where the agent stops and waits for explicit human approval before proceeding. See [human-in-the-loop](../examples/agent-frameworks/human-in-the-loop.md), [release-with-approval](../examples/agent-frameworks/release-with-approval.md), [idea-to-completion](../examples/agent-frameworks/idea-to-completion.md) (loop + two gates), and [agile-project-lifecycle](../examples/agent-frameworks/agile-project-lifecycle.md) (full agile lifecycle + feedback loop).

- **MCP (advanced)** — Dedicated **skill** `/agile-project-lifecycle-mcp`, **skill** `/mcp-docs-and-implement`, **rule** `@mcp-patterns` (`.cursor/rules/mcp-patterns.mdc`), **agent** `mcp-docs-helper`, and **hooks** (`.cursor/hooks/examples/mcp-hooks.example.json`, `.cursor/hooks/advanced/mcp-audit.sh`). See [mcp-docs-and-implement](../examples/agent-frameworks/mcp-docs-and-implement.md), [mcp-hooks-audit](../examples/agent-frameworks/mcp-hooks-audit.md), and [agile-project-lifecycle-mcp](../examples/agent-frameworks/agile-project-lifecycle-mcp.md).

- **Tools / shell / script calling (learning)** — **Skill** `/tool-script-calling`, safe scripts under [examples/scripts/](../examples/scripts/), write-up [tools-and-shell-calling.md](../examples/agent-frameworks/tools-and-shell-calling.md). Optional **project-docs** MCP tool `list_example_scripts`.

- **Local file memory** — **Skill** `/local-file-memory` (`.cursor/skills/local-file-memory/SKILL.md`), **write-up** [local-file-memory.md](../examples/agent-frameworks/local-file-memory.md), **template** [local-file-memory-template/](../examples/agent-frameworks/local-file-memory-template/). Read/update a Markdown memory file across Agent chats (lightweight persistence). Do **[EXERCISES.md](EXERCISES.md) §19** (or run `/local-file-memory`) before **§20** / project vibe master.

- **Project vibe master (full stack)** — **Skill** `/project-vibe-master-workflow` (`.cursor/skills/project-vibe-master-workflow/SKILL.md`), **reference** `reference.md`, **write-up** [project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md), **state template** [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../.cursor/skills/project-vibe-master-workflow/initial-state/), **generated data dir** [`.cursor/skills/project-vibe-master-workflow/data/`](../.cursor/skills/project-vibe-master-workflow/data/). Orchestrates rules, scripts, MCP, hooks, subagents, HITL, and review/deploy skills; **persists progress** under `.cursor/project-vibe-master/` (split Markdown files) for rerun/resume (advanced).

See [ADVANCED-USAGE.md](ADVANCED-USAGE.md) for orchestrator patterns, [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for paths and syntax, and [VERIFICATION.md](VERIFICATION.md) to confirm frameworks behave as expected.
