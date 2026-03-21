# Exercises: Make Learning Stick

Hands-on exercises to reinforce rules, skills, subagents, AGENTS.md, hooks, and agent frameworks. Do them in order if you're new; otherwise pick by topic.

**Before you start:** Open this project in Cursor and skim [VIBE-CODING-GUIDE.md](VIBE-CODING-GUIDE.md). Use [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for paths and syntax.

**Day-by-day plan:** [LEARNING-SCHEDULE.md](LEARNING-SCHEDULE.md) — 14-day pace, 10-day intensive, optional MCP days **15–17**, optional tools/shell **18**, optional **19** (local file memory), optional full-stack **20** (`/project-vibe-master-workflow`).

**Examples index:** [examples/README.md](../examples/README.md) (all categories). **Framework runbooks:** [examples/agent-frameworks/README.md](../examples/agent-frameworks/README.md). Long-form overview: [AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md).

---

## Learning path (suggested order)

| Phase        | Topics                         | Exercises   |
|--------------|--------------------------------|-------------|
| Basics       | Rules, AGENTS                  | 1, 2, 3     |
| Skills       | Skills                         | 4, 5        |
| Agents       | Subagents                      | 6, 7        |
| Hooks        | Hooks                          | 8, 9        |
| Frameworks   | Core workflows + HITL          | 10, 11, 12  |
| Frameworks   | Research + security            | 13, 14      |
| Advanced     | MCP (optional; needs servers)  | 15, 16, 17  |
| Advanced     | Tools / shell / scripts        | 18          |
| Patterns (optional) | Local file memory (Markdown) | 19 |
| Master (optional) | Full-stack orchestration + on-disk state | 20 |

---

## 1. Rules — Apply a rule manually

**Objective:** See how a rule is applied when you @-mention it.

**Steps:**
1. Open Agent chat.
2. Type: `@typescript-patterns` (or start typing `@` and select the rule from the list).
3. Ask: "What does this rule tell you to do for error handling?"
4. The agent should describe the rule's guidance (e.g. explicit catch, rethrow with cause) without you pasting the rule.

**Verify:** The agent's answer reflects the content of `.cursor/rules/typescript-patterns.mdc`.

**Hint:** If the rule doesn't appear, check that `.cursor/rules/typescript-patterns.mdc` exists and has a `description` in the frontmatter.

---

## 2. Rules — Create a new rule

**Objective:** Create a project rule from scratch and have the agent use it.

**Steps:**
1. Create a new file `.cursor/rules/testing-conventions.mdc`.
2. Add YAML frontmatter: `description: "Testing conventions: when to write tests and how to name them"`, `globs: "**/*.test.ts,**/*.spec.ts,**/__tests__/**"`, `alwaysApply: false`.
3. Add 5–10 lines of content, e.g.: "Use descriptive test names (it('returns 404 when id is missing')). Prefer one assertion focus per test. Mock external APIs in unit tests."
4. In Agent chat, type `@testing-conventions` and ask: "Add a unit test for a function that validates email format." Check that the agent's test style matches your rule.

**Verify:** The agent follows your testing conventions when generating tests. You can open a `.test.ts` file and @-mention the rule to confirm it applies.

**Hint:** See [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for rule frontmatter. Use `globs` so the rule applies when relevant test files are in context.

---

## 3. AGENTS.md — Add a project instruction

**Objective:** Edit AGENTS.md and see the agent respect the new instruction.

**Steps:**
1. Open `AGENTS.md` in the project root.
2. Add a new bullet under "For the agent", e.g.: "When suggesting code, prefer short comments over long ones."
3. In a new Agent chat, ask: "Suggest a small helper function that parses a date string." See if the agent's comments are short.

**Verify:** The agent's behavior aligns with the instruction you added (you may need to ask a couple of times or reference "per AGENTS.md").

**Hint:** Nested AGENTS.md in subdirectories override or extend root instructions when working in that directory. This repo includes [frontend/AGENTS.md](../frontend/AGENTS.md); edit it or open [frontend/README.md](../frontend/README.md) in Agent chat with a task to see nested instructions merge with root `AGENTS.md`.

---

## 4. Skills — Invoke an existing skill

**Objective:** Run a skill via slash command and follow its workflow.

**Steps:**
1. In Agent chat, type `/deploy-checklist` (or `/code-review`).
2. If the skill has steps (e.g. run tests, build, env reminder), let the agent run or describe them. For a learning repo with no real test script, the agent may report "no test command" — that's fine.
3. Note how the agent reads the skill and executes the steps in order.

**Verify:** The agent's response follows the structure in `.cursor/skills/deploy-checklist/SKILL.md` (or the skill you chose).

**Hint:** You can also attach a skill as context with `@deploy-checklist` and then ask a related question.

---

## 5. Skills — Create a simple skill

**Objective:** Create a new skill and invoke it.

**Steps:**
1. Create a directory `.cursor/skills/commit-message/SKILL.md`.
2. Add frontmatter: `name: commit-message`, `description: "Generate a conventional commit message from the current diff. Use when the user asks for a commit message or to summarize changes."`
3. Add a short body: "1. Run git diff (or git diff --staged). 2. Summarize the changes in one line. 3. Format as type(scope): message (e.g. feat(auth): add login endpoint). 4. Optionally add a short body line."
4. In Agent chat, type `/commit-message` (after making a small change) and ask for a commit message. Or use `/create-skill` and let the agent scaffold one, then customize it.

**Verify:** The agent follows your skill steps and produces a commit message in the format you specified.

**Hint:** Keep the first skill under 30 lines. Add `reference.md` or `examples.md` later for progressive disclosure ([ADVANCED-USAGE.md](ADVANCED-USAGE.md)).

---

## 6. Subagents — Invoke a subagent explicitly

**Objective:** Call a subagent by name and use its output.

**Steps:**
1. In Agent chat, type: `/planner` and then: "Plan adding a health check endpoint that returns 200 and the app version."
2. Wait for the planner subagent to return a plan (scope, steps, dependencies). Do not ask it to implement yet.
3. Copy or reference the plan and say: "Implement step 1 of that plan." The main agent should implement based on the planner's output.

**Verify:** The planner's response is plan-only (no code). The main agent uses that plan to implement.

**Hint:** Try `/verifier` after a change ("Verify the last edit") or `/debugger` with a fake error to see different subagent behaviors.

---

## 7. Subagents — Create a custom subagent

**Objective:** Define a new subagent and invoke it.

**Steps:**
1. Create `.cursor/agents/docs-writer.md`.
2. Add frontmatter: `name: docs-writer`, `description: "Writes or improves README and doc comments. Use when the user asks for documentation or README updates."`, `model: inherit`, `readonly: false`.
3. Add a short body: "When invoked: 1. Identify the target (README, module doc, or file). 2. Write or expand docs in clear, concise language. 3. Include a short example or usage snippet if helpful. Output the doc content or edits."
4. In Agent chat, say: "Use the docs-writer subagent to add a one-paragraph README for the examples folder." Or type `/docs-writer` and the same request.

**Verify:** The docs-writer subagent (or the agent delegating to it) produces documentation-focused output. Check that the agent can discover it (description is important for auto-delegation).

**Hint:** Use `readonly: true` for subagents that should only analyze/report (e.g. a reviewer). See [ADVANCED-USAGE.md](ADVANCED-USAGE.md).

---

## 8. Hooks — See a hook run

**Objective:** Confirm that a hook script runs when the agent performs an action.

**Steps:**
1. Ensure `.cursor/hooks.json` has an `afterFileEdit` entry pointing to `.cursor/hooks/example-after-edit.sh` (or `sessionStart` to `example-session-start.sh`).
2. Make the script log something: e.g. in `example-after-edit.sh`, add `echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] afterFileEdit" >> .cursor/hooks/hook-log.txt` before `exit 0`. (This creates a custom log file for learning; the actual `audit.sh` script uses `.cursor/hooks/advanced/audit.log`.)
3. In Agent chat, ask the agent to create a small file (e.g. `exercises-temp.txt` with one line) and save it.
4. Check whether `.cursor/hooks/hook-log.txt` exists and contains a new line (or check the script's log location).

**Verify:** The log file appears or is updated after the agent edits a file (or after session start if you used that hook).

**Hint:** If the hook doesn't run, confirm the script is executable (`chmod +x .cursor/hooks/example-after-edit.sh`) and the path in `hooks.json` is correct (project hooks run from project root). See [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for hook events.

---

## 9. Hooks — Add an audit hook (advanced)

**Objective:** Register an audit hook and trigger it.

**Steps:**
1. Copy `.cursor/hooks/advanced/audit.sh` (or use it as-is). Ensure it's executable.
2. In `.cursor/hooks.json`, add an entry under `beforeShellExecution` or `afterFileEdit`: `"beforeShellExecution": [{ "command": ".cursor/hooks/advanced/audit.sh" }]` (or the path you use).
3. In Agent chat, ask the agent to run a harmless command (e.g. `ls` or `pwd`). If you used `audit.sh`, check `.cursor/hooks/advanced/audit.log` for a new line.

**Verify:** The audit log contains an entry for the hook event you configured.

**Hint:** For blocking behavior, see `block-risky-shell.sh` and exit code 2. Use a `matcher` in `hooks.json` to run the hook only for certain commands ([ADVANCED-USAGE.md](ADVANCED-USAGE.md)).

---

## 10. Frameworks — Run a full framework

**Objective:** Run one agent framework from start to finish (with minimal scope so it completes quickly).

**Steps:**
1. Choose one entry point (each has a matching write-up under [examples/agent-frameworks/](../examples/agent-frameworks/)):
   - **`/feature-development`** — plan → implement → verify ([feature-development.md](../examples/agent-frameworks/feature-development.md)).
   - **`/bugfix-and-verify`** — debug → fix → verify ([bugfix-and-verify.md](../examples/agent-frameworks/bugfix-and-verify.md)).
   - **`/idea-to-completion`** — rough idea → two HITL gates + loop ([idea-to-completion.md](../examples/agent-frameworks/idea-to-completion.md)).
2. For **feature-development:** Say "Add a small utility function that formats a date as YYYY-MM-DD" and observe the flow: the agent will plan → implement → verify automatically (no approval gates; this framework runs continuously).
3. For **idea-to-completion:** Say "I want a single file that exports a function greeting(name) that returns 'Hello, {name}'" and approve the plan at Gate 1, then approve the implementation at Gate 2.
4. For **bugfix-and-verify:** Create a tiny script with an intentional bug (e.g. off-by-one), then run `/bugfix-and-verify` and paste the error; the agent will debug → fix → verify automatically (no approval gates).

**Verify:** For frameworks with HITL gates (`/idea-to-completion`, `/release-with-approval`, `/agile-project-lifecycle`), you see explicit gates where the agent stops and waits for your reply. Frameworks without gates (`/feature-development`, `/bugfix-and-verify`) run plan → implement → verify continuously.

**Hint:** Keep the first run small (one file, one function) so you focus on the flow, not the code size. For **research** and **security** frameworks, use exercises 13–14. For **MCP** workflows, use exercises 15–17 after configuring MCP ([AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md) §8). For **shell vs MCP discovery**, use exercise **18**. For **Markdown memory across chats** (one file, decisions + open questions), use exercise **19** ([local-file-memory.md](../examples/agent-frameworks/local-file-memory.md)). For the **full combined narrative** (rules, scripts, MCP, hooks, subagents, HITL, review/deploy) with **split on-disk state** (template: `.cursor/skills/project-vibe-master-workflow/initial-state/` → `.cursor/project-vibe-master/`), use exercise **20** ([AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md) §11).

---

## 11. Frameworks — Human-in-the-loop (release with approval)

**Objective:** Run the release-with-approval workflow and respond at the human gate.

**Steps:**
1. In Agent chat, type `/release-with-approval` and describe a tiny "release" (e.g. "Release the new greeting utility" or "Prepare release for the date formatter").
2. Let the agent run: plan → implement → verify → review package. It will stop with "HUMAN REVIEW REQUIRED" and ask you to reply Approved / Request changes / Abort.
3. Reply "Request changes: add a unit test for the formatter." Let the agent implement the test and present the gate again.
4. Then reply "Approved." The agent should proceed to release notes / tag suggestion only (no deploy).

**Verify:** The agent does not run the "after approval" step (release notes) until you explicitly approve. After "Request changes," it loops back and addresses your feedback.

**Hint:** See [examples/agent-frameworks/release-with-approval.md](../examples/agent-frameworks/release-with-approval.md) and [human-in-the-loop.md](../examples/agent-frameworks/human-in-the-loop.md).

---

## 12. Frameworks — Agile lifecycle (one slice)

**Objective:** Run one iteration of the agile project lifecycle: requirements → one development cycle (unit test) → feedback gate.

**Steps:**
1. In Agent chat, type `/agile-project-lifecycle` and give a minimal idea (e.g. "A single Node script that reads a JSON file and prints the keys").
2. When the agent presents **requirements**, reply "Approved."
3. Let it plan one slice and run the development cycle (develop → unit test → verify). When it stops at **Gate 2**, try running the script if it created one.
4. Reply "Feedback: also print the number of keys." Let the agent loop (develop → unit → verify → Gate 2 again).
5. Then reply "Complete." The agent should run Phase 3 (completion checklist, handoff).

**Verify:** You see Gate 1 (requirements), then at least one full cycle with unit test and Gate 2. After "Feedback," the agent repeats the cycle. After "Complete," you get completion steps.

**Hint:** Use a trivial project (one script, one test) so the lifecycle is clear. See [agile-project-lifecycle.md](../examples/agent-frameworks/agile-project-lifecycle.md) and the skill's [reference.md](../.cursor/skills/agile-project-lifecycle/reference.md) for test pyramid and slices.

---

## 13. Frameworks — Research, then plan and implement

**Objective:** Use the research-first framework when the task is unclear or touches unfamiliar code.

**Steps:**
1. In Agent chat, type `/research-plan-implement` and ask something scoped but exploratory, e.g. "Where are Cursor rules and skills defined in this repo, and what's one small doc improvement you could make after researching?"
2. Let the agent **research** (codebase search / explore), then **plan** (planner-style breakdown), then **implement** one tiny change (e.g. a one-line doc fix) or stop after the plan if you prefer not to edit files.
3. Compare what the agent did with the written flow in [research-plan-implement.md](../examples/agent-frameworks/research-plan-implement.md).

**Verify:** You see an explicit research summary before a numbered plan; implementation (if any) follows that plan.

**Hint:** Use this when you would otherwise say "look around first, then tell me what to build." Skill: `.cursor/skills/research-plan-implement/SKILL.md`.

---

## 14. Frameworks — Security audit pass

**Objective:** Run the security-review workflow (audit + optional deep pass).

**Steps:**
1. In Agent chat, type `/security-audit` and ask for a **quick** pass on this learning repo (or on a single small path like `.cursor/`).
2. Read the structured output (dependencies, secrets, auth, inputs). Optionally say: "Use the **security-auditor** subagent on hooks or MCP examples only" for a readonly deep slice.
3. Skim [security-review.md](../examples/agent-frameworks/security-review.md) and note how it maps to the skill vs. the subagent.

**Verify:** You get a severity-style or checklist-style report without the agent claiming "production sign-off" unless you asked for that scope.

**Hint:** Skill folder `.cursor/skills/security-audit/` includes `reference.md` and `examples.md` for report shape.

---

## 15. Advanced (MCP) — Docs → plan → implement

**Objective:** Run the MCP docs workflow described in [mcp-docs-and-implement.md](../examples/agent-frameworks/mcp-docs-and-implement.md).

**Steps:**
1. **Configure MCP (once):** Follow [examples/mcp-servers/README.md](../examples/mcp-servers/README.md): `npm install` in `examples/mcp-servers/project-docs/`, copy `.cursor/mcp.json.example` to `.cursor/mcp.json`, restart Cursor if needed.
2. In Agent chat, use **`/mcp-docs-and-implement`** (or ask naturally with "use MCP for docs") and say: "Use the project-docs MCP to fetch something small from this repo's docs, then suggest a one-sentence improvement to EXERCISES.md." The agent should check the MCP tool schema first (e.g., read the tool descriptor) before calling any MCP tool—this is a key best practice. Optionally @-mention **`@mcp-patterns`** so setup and tool-schema habits stay explicit.
3. (Optional) Invoke or ask for the **mcp-docs-helper** subagent when you want delegation for doc fetch only ([mcp-docs-helper.md](../.cursor/agents/mcp-docs-helper.md)).

**Verify:** The agent checks MCP tool schema (or describes doing so) and uses MCP output before proposing changes.

**Hint:** If you have no MCP server configured, skip this exercise or use Context7/another server your team already uses; the pattern is the same.

---

## 16. Advanced (MCP) — Hooks audit pattern

**Objective:** Understand how MCP tool calls can be audited or gated via hooks.

**Steps:**
1. Read [mcp-hooks-audit.md](../examples/agent-frameworks/mcp-hooks-audit.md) and open `.cursor/hooks/examples/mcp-hooks.example.json` plus `.cursor/hooks/advanced/mcp-audit.sh`.
2. Compare the example JSON with your real `.cursor/hooks.json` (if any). **Do not overwrite** a working config without a backup; for the exercise, it is enough to describe what you would merge for `beforeMCPExecution` / `afterMCPExecution`.
3. (Optional) If you use MCP regularly, merge a safe **audit-only** snippet from the example, restart Cursor, trigger one MCP call, and check `.cursor/hooks/advanced/mcp-audit.log` if your script logs there.

**Verify:** You can explain allow vs. deny (e.g. exit code / permission) and how MCP hooks differ from shell hooks.

**Hint:** `.cursor/hooks/README.md` and `@mcp-patterns` cover MCP hook events.

---

## 17. Advanced (MCP) — Agile lifecycle + MCP

**Objective:** See the full agile lifecycle with MCP called out for discovery and development ([agile-project-lifecycle-mcp.md](../examples/agent-frameworks/agile-project-lifecycle-mcp.md)).

**Steps:**
1. Complete exercise 15 (or have another docs/API MCP server available).
2. Type **`/agile-project-lifecycle-mcp`** and give a **tiny** idea that needs external docs (e.g. "Sketch a hello-world using one API from docs fetched via MCP" — keep it read-only and small).
3. Walk through **Gate 1** (requirements) and at least one **Gate 2** cycle, or stop after requirements if time-boxing. Read `.cursor/skills/agile-project-lifecycle-mcp/SKILL.md` and [reference.md](../.cursor/skills/agile-project-lifecycle-mcp/reference.md) for how MCP plugs into each phase.

**Verify:** The agent explicitly uses MCP during discovery or development, not only at the end.

**Hint:** This is the same phase/gate structure as exercise 12, plus MCP; compare with [agile-project-lifecycle.md](../examples/agent-frameworks/agile-project-lifecycle.md).

---

## 18. Tools, shell, and script calling (optional)

**Objective:** Practice **approved shell runs**, optional **hooks** around shell, and **MCP** discovery of scripts—without conflating “MCP tool” with “run a script on your machine.”

**Steps:**
1. Read [tools-and-shell-calling.md](../examples/agent-frameworks/tools-and-shell-calling.md) and list the files under [examples/scripts/](../examples/scripts/).
2. In Agent chat, type **`/tool-script-calling`** and let the agent run `./examples/scripts/demo-info.sh` and `./examples/scripts/count-docs-md.sh` from the **repo root** (use `chmod +x` if needed).
3. **(Optional, MCP)** With **project-docs** configured ([examples/mcp-servers/README.md](../examples/mcp-servers/README.md)), ask the agent to call **`list_example_scripts`** (schema first), then compare that text to the local README.

**Verify:** You see JSON output from `demo-info.sh`, a count from `count-docs-md.sh`, and (if MCP) MCP text that matches `examples/scripts/README.md` without the server having executed those scripts.

**Hint:** Hook practice pairs with exercises **8–9**; see `.cursor/hooks/advanced/block-risky-shell.sh` and [QUICK-REFERENCE.md](QUICK-REFERENCE.md) for `beforeShellExecution`.

---

## 19. Local file memory (optional)

**Objective:** Use a **Markdown file in the repo** as agent memory so a **new chat** can pick up decisions and open questions without pasting history.

**Steps:**
1. Read [local-file-memory.md](../examples/agent-frameworks/local-file-memory.md) and skim the starter [local-file-memory-template/MEMORY.md](../examples/agent-frameworks/local-file-memory-template/MEMORY.md).
2. Create `.cursor/agent-memory/` and copy the template to `.cursor/agent-memory/MEMORY.md` (or let the agent do this when you run the skill).
3. In Agent chat, type **`/local-file-memory`** and say: "We're doing exercise 19. Record that our demo focus is 'date formatting helper' under Current focus, and add one open question: 'Which timezone should we use?'"
4. **Start a new Agent chat** (or clear context if you prefer). Without pasting the old thread, say: "Read `.cursor/agent-memory/MEMORY.md` and tell me our current focus and open questions. Then add a decision dated today: we will use UTC for the demo."
5. Open the file and confirm the agent updated **Decisions** and did not wipe other sections.

**Verify:** After step 4, the new chat correctly summarizes what was written in step 3, and **Decisions** contains your UTC line with a date.

**Hint:** For **split on-disk state** and the full orchestration skill, continue with exercise **20** ([project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md)). For a single memory log, one `MEMORY.md` is enough. Never store secrets in memory files ([local-file-memory.md](../examples/agent-frameworks/local-file-memory.md) § Safety).

---

## 20. Project vibe master workflow (optional, advanced)

**Objective:** Run the **end-to-end project-level** workflow that layers rules, safe shell scripts, optional MCP, hooks, major subagents, multiple HITL gates, and review/deploy skills—with **split on-disk state** under `.cursor/project-vibe-master/` so you can resume across chats.

**Steps:**
1. Read [project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md) and the skill `.cursor/skills/project-vibe-master-workflow/SKILL.md`.
2. Copy the template tree [`.cursor/skills/project-vibe-master-workflow/initial-state/`](../.cursor/skills/project-vibe-master-workflow/initial-state/) into **`.cursor/project-vibe-master/`** (per the skill—split files: `meta.md`, `progress.md`, `gates.md`, `slices/`, etc.). Optional generated practice files go in [`.cursor/skills/project-vibe-master-workflow/data/`](../.cursor/skills/project-vibe-master-workflow/data/).
3. In Agent chat, type **`/project-vibe-master-workflow`** with a **very small** idea (one slice, one gate cycle) so you see how the agent reads/updates state files and stops at human gates.
4. (Optional) Skim `.cursor/skills/project-vibe-master-workflow/reference.md` for the technique map.

**Verify:** The agent updates **specific** files under `.cursor/project-vibe-master/` (not one monolithic log) and follows the handoffs in [project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md).

**Hint:** **Recommended:** Complete exercise **19** (`/local-file-memory`) first—the same “persist in Markdown” idea, scaled to **many small files** and a full stack runbook. Easiest after exercises **10–12** and (if you use MCP) **15–17**; exercise **18** covers the shell/MCP script-discovery pieces this workflow can reuse.

---

## Self-check checklist

After the exercises, you should be able to:

- [ ] Apply a rule manually with `@rule-name` and create a new rule with frontmatter and globs.
- [ ] Invoke a skill with `/skill-name` and create a simple skill in `.cursor/skills/`.
- [ ] Invoke a subagent with `/agent-name` and create a custom subagent in `.cursor/agents/`.
- [ ] Edit AGENTS.md and see the agent use the new instruction.
- [ ] Confirm a hook runs (e.g. after file edit or session start) and add an audit hook.
- [ ] Run at least one full framework end-to-end (e.g. `/feature-development`, `/bugfix-and-verify`, or `/idea-to-completion`). For frameworks **with** HITL gates, respond at each gate; `/feature-development` and `/bugfix-and-verify` run continuously without approval gates (see §10 above).
- [ ] Run release-with-approval and reply Approved / Request changes at the gate.
- [ ] Run agile-project-lifecycle for one slice and use Feedback then Complete at Gate 2.
- [ ] Run `/research-plan-implement` on a small exploratory task and confirm research precedes the plan.
- [ ] Run `/security-audit` (and optionally `/security-auditor`) and map the output to [security-review.md](../examples/agent-frameworks/security-review.md).
- [ ] (Optional) Configure MCP, run `/mcp-docs-and-implement`, and skim [mcp-hooks-audit.md](../examples/agent-frameworks/mcp-hooks-audit.md) + `/agile-project-lifecycle-mcp` when you need the advanced path.
- [ ] (Optional) Run **`/tool-script-calling`** and exercise **18** to separate shell, hooks, and MCP `list_example_scripts`.
- [ ] (Optional) Run exercise **19** (`/local-file-memory` + `.cursor/agent-memory/MEMORY.md`) and confirm a **new chat** reads prior notes from the file ([local-file-memory.md](../examples/agent-frameworks/local-file-memory.md)).
- [ ] (Optional) Run exercise **20** (`/project-vibe-master-workflow` + `.cursor/project-vibe-master/`) and confirm split state + gates match [project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md).

---

## What to do next

- **Use it in a real project:** Copy the rules, skills, or agents you like into your own repo and adapt them.
- **Combine concepts:** Add a rule that references a file; add a skill that invokes a subagent; add a HITL gate to a custom skill.
- **Share:** Improve an example and open a PR, or write a short post on what you built with these patterns.

For more patterns, see [ADVANCED-USAGE.md](ADVANCED-USAGE.md) and [AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md). For the list of framework markdown files, see [examples/agent-frameworks/README.md](../examples/agent-frameworks/README.md). For techniques and fixes, see [TIPS-AND-TRICKS.md](TIPS-AND-TRICKS.md) and [TROUBLESHOOTING.md](TROUBLESHOOTING.md).
