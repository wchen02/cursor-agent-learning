# Verification Guide

How to verify that rules, skills, subagents, hooks, and frameworks are working as designed in this learning project.

**Quick start:** Run the [Quick Smoke Tests](#quick-smoke-tests) below to verify basic functionality. Then use the [Component-Specific Tests](#component-specific-tests) for deeper verification.

**Where examples live:** [examples/README.md](../examples/README.md) (templates, scripts, MCP server, framework docs).

---

## Quick Smoke Tests

Run these in a new Agent chat to verify core functionality:

### 1. Rules (30 seconds)
- Type: `@typescript-patterns` and ask "What does this rule say about error handling?"
- **Expected:** Agent describes error handling guidance from `.cursor/rules/typescript-patterns.mdc` without you pasting it.
- **If it fails:** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Rules.

### 2. Skills (30 seconds)
- Type: `/deploy-checklist` (or `/code-review`)
- **Expected:** Agent follows the skill's steps (may report "no test command" for this learning repo — that's fine).
- **If it fails:** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Skills.

### 3. Subagents (1 minute)
- Type: `/planner` and then "Plan adding a health check endpoint that returns 200 and app version."
- **Expected:** Planner returns a plan (scope, steps, dependencies) with **no code implementation**.
- **If it fails:** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Subagents.

### 4. AGENTS.md (1 minute)
- Edit `AGENTS.md` and add: "When suggesting code, prefer short comments over long ones."
- In a new chat, ask: "Suggest a helper function that parses a date string."
- **Expected:** Agent's comments are short (per your instruction).
- **If it fails:** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § AGENTS.md.

### 5. Hooks (2 minutes)
- Ensure `.cursor/hooks.json` has `afterFileEdit` pointing to `.cursor/hooks/example-after-edit.sh`.
- Make the script log: `echo "[$(date)] afterFileEdit" >> .cursor/hooks/hook-log.txt` before `exit 0`.
- Ask agent to create a small file (e.g. `test-verify.txt`).
- **Expected:** `.cursor/hooks/hook-log.txt` exists and has a new entry.
- **If it fails:** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Hooks.

---

## Component-Specific Tests

### Rules Verification

#### Test 1: Manual @-mention
1. Type `@typescript-patterns` in Agent chat.
2. Ask: "What does this rule tell you to do for error handling?"
3. **Verify:** Agent's answer matches `.cursor/rules/typescript-patterns.mdc` content.

#### Test 2: Create and apply a new rule
1. Create `.cursor/rules/testing-conventions.mdc` with:
   ```yaml
   ---
   description: "Testing conventions: when to write tests and how to name them"
   globs: "**/*.test.ts,**/*.spec.ts"
   alwaysApply: false
   ---
   Use descriptive test names. Prefer one assertion per test.
   ```
2. Type `@testing-conventions` and ask: "Add a unit test for email validation."
3. **Verify:** Agent follows your testing conventions.

#### Test 3: Glob-based auto-apply
1. Create a test file `test-example.test.ts`.
2. Open it and ask: "What testing conventions should I follow?"
3. **Verify:** Agent references your `testing-conventions` rule (if globs match).

**Reference:** [EXERCISES.md](EXERCISES.md) § 1–2, [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Rules.

---

### Skills Verification

#### Test 1: Invoke existing skill
1. Type `/deploy-checklist` in Agent chat.
2. **Verify:** Agent follows steps from `.cursor/skills/deploy-checklist/SKILL.md`.

#### Test 2: Create and invoke a new skill
1. Create `.cursor/skills/commit-message/SKILL.md`:
   ```yaml
   ---
   name: commit-message
   description: "Generate a conventional commit message from the current diff."
   ---
   1. Run git diff (or git diff --staged).
   2. Summarize changes in one line.
   3. Format as type(scope): message.
   ```
2. Make a small change, then type `/commit-message`.
3. **Verify:** Agent follows your skill steps and produces a commit message.

**Reference:** [EXERCISES.md](EXERCISES.md) § 4–5, [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Skills.

---

### Subagents Verification

#### Test 1: Invoke planner
1. Type `/planner` and then: "Plan adding a health check endpoint."
2. **Verify:** Planner returns a plan (no code). Main agent can use it to implement.

#### Test 2: Invoke verifier
1. Make a small code change.
2. Type `/verifier` and ask: "Verify the last edit."
3. **Verify:** Verifier confirms the change works or reports issues.

#### Test 3: Create custom subagent
1. Create `.cursor/agents/docs-writer.md`:
   ```yaml
   ---
   name: docs-writer
   description: "Writes or improves README and doc comments."
   model: inherit
   readonly: false
   ---
   When invoked: 1. Identify target. 2. Write clear docs. 3. Include examples.
   ```
2. Type `/docs-writer` and ask: "Add a README for the examples folder."
3. **Verify:** Agent produces documentation-focused output.

**Reference:** [EXERCISES.md](EXERCISES.md) § 6–7, [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Subagents.

---

### Hooks Verification

#### Test 1: afterFileEdit hook
1. Ensure `.cursor/hooks.json` has:
   ```json
   {
     "afterFileEdit": [
       { "command": ".cursor/hooks/example-after-edit.sh" }
     ]
   }
   ```
2. Make script log: `echo "[$(date)] afterFileEdit: $1" >> .cursor/hooks/hook-log.txt`
3. Ask agent to create/edit a file.
4. **Verify:** `.cursor/hooks/hook-log.txt` has a new entry.

#### Test 2: beforeShellExecution audit hook
1. Copy `.cursor/hooks/advanced/audit.sh` (or create one that logs).
2. Add to `.cursor/hooks.json`:
   ```json
   {
     "beforeShellExecution": [
       { "command": ".cursor/hooks/advanced/audit.sh" }
     ]
   }
   ```
3. Ask agent to run `ls` or `pwd`.
4. **Verify:** Audit log contains an entry.

**Reference:** [EXERCISES.md](EXERCISES.md) § 8–9, [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Hooks.

---

### Framework Verification

#### Test 1: Feature Development
1. Type `/feature-development` and say: "Add a utility function that formats a date as YYYY-MM-DD."
2. **Verify:**
   - Agent runs **planner** (plan only, no code), then **implements** from the plan, then **verifier** — in one flow unless you asked for “plan only” (see `.cursor/skills/feature-development/SKILL.md`). This skill has **no** human approval gates (unlike `/idea-to-completion`, `/release-with-approval`, or `/agile-project-lifecycle`).
   - Verifier confirms the outcome or reports gaps.

**Reference:** [EXERCISES.md](EXERCISES.md) § 10, [examples/agent-frameworks/feature-development.md](../examples/agent-frameworks/feature-development.md).

#### Test 2: Bugfix and Verify
1. Create a script with an intentional bug (e.g. off-by-one error).
2. Type `/bugfix-and-verify` and paste the error.
3. **Verify:**
   - Debugger identifies root cause.
   - Fix is applied.
   - Verifier confirms fix works.

**Reference:** [EXERCISES.md](EXERCISES.md) § 10, [examples/agent-frameworks/bugfix-and-verify.md](../examples/agent-frameworks/bugfix-and-verify.md).

#### Test 3: Release with Approval (HITL)
1. Type `/release-with-approval` and describe a tiny "release."
2. **Verify:**
   - Agent stops at "HUMAN REVIEW REQUIRED."
   - Reply "Request changes: add a unit test."
   - Agent loops back and addresses feedback.
   - Reply "Approved" → agent proceeds to release notes.

**Reference:** [EXERCISES.md](EXERCISES.md) § 11, [examples/agent-frameworks/release-with-approval.md](../examples/agent-frameworks/release-with-approval.md).

#### Test 4: Agile Project Lifecycle
1. Type `/agile-project-lifecycle` and say: "A single Node script that reads a JSON file and prints the keys."
2. **Verify:**
   - Gate 1: Requirements approval.
   - Development cycle: develop → unit test → verify.
   - Gate 2: Iteration feedback.
   - Reply "Feedback: also print number of keys" → agent loops.
   - Reply "Complete" → Phase 3 (completion).

**Reference:** [EXERCISES.md](EXERCISES.md) § 12, [examples/agent-frameworks/agile-project-lifecycle.md](../examples/agent-frameworks/agile-project-lifecycle.md).

#### Test 5: Research Plan Implement
1. Type `/research-plan-implement` and ask: "Where are Cursor rules defined in this repo, and what's one small doc improvement?"
2. **Verify:**
   - Explicit research summary appears first.
   - Numbered plan follows research.
   - Implementation (if any) follows the plan.

**Reference:** [EXERCISES.md](EXERCISES.md) § 13, [examples/agent-frameworks/research-plan-implement.md](../examples/agent-frameworks/research-plan-implement.md).

#### Test 6: Security Audit
1. Type `/security-audit` and ask for a quick pass on `.cursor/`.
2. **Verify:** Structured report (dependencies, secrets, auth, inputs) without claiming "production sign-off."

**Reference:** [EXERCISES.md](EXERCISES.md) § 14, [examples/agent-frameworks/security-review.md](../examples/agent-frameworks/security-review.md).

#### Test 7: Local file memory (optional)

1. Copy [examples/agent-frameworks/local-file-memory-template/MEMORY.md](../examples/agent-frameworks/local-file-memory-template/MEMORY.md) to `.cursor/agent-memory/MEMORY.md` (create the folder if needed).
2. Type `/local-file-memory` and ask the agent to set **Current focus** to a short test string and add one **Open question**.
3. Start a **new** Agent chat; ask: "Read `.cursor/agent-memory/MEMORY.md` and quote Current focus."
4. **Verify:** The new chat returns your test string without you pasting the prior conversation.

**Reference:** [EXERCISES.md](EXERCISES.md) § 19, [examples/agent-frameworks/local-file-memory.md](../examples/agent-frameworks/local-file-memory.md).

#### Test 8: Project vibe master workflow (optional)

1. Copy **`.cursor/skills/project-vibe-master-workflow/initial-state/`** to **`.cursor/project-vibe-master/`** (same layout: `meta.md`, `progress.md`, `gates.md`, `slices/`, …).
2. Type **`/project-vibe-master-workflow`** with a **tiny** scope (e.g. “Exercise 20 smoke test: one slice, stop at Gate 1”).
3. **Verify:** The agent reads state in **`.cursor/project-vibe-master/`**, updates the narrowest file(s), and stops at a human gate as described in [project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md). (Optional) Confirm practice exports can go under **`.cursor/skills/project-vibe-master-workflow/data/`** without touching `initial-state/`.

**Reference:** [EXERCISES.md](EXERCISES.md) § 20, [examples/agent-frameworks/project-vibe-master-workflow.md](../examples/agent-frameworks/project-vibe-master-workflow.md).

---

## Full Exercise Verification

Use the **Self-check checklist** in [EXERCISES.md](EXERCISES.md) § "Self-check checklist" to verify you can:

- [ ] Apply a rule manually with `@rule-name` and create a new rule.
- [ ] Invoke a skill with `/skill-name` and create a simple skill.
- [ ] Invoke a subagent with `/agent-name` and create a custom subagent.
- [ ] Edit AGENTS.md and see the agent use the new instruction.
- [ ] Confirm a hook runs and add an audit hook.
- [ ] Run at least one full framework end-to-end; for workflows with HITL gates (`/idea-to-completion`, `/release-with-approval`, `/agile-project-lifecycle`, etc.), respond at each gate as prompted.
- [ ] Run release-with-approval and reply at the gate.
- [ ] Run agile-project-lifecycle for one slice and use Feedback/Complete at Gate 2.
- [ ] Run `/research-plan-implement` and confirm research precedes plan.
- [ ] Run `/security-audit` and map output to security-review.md.

**Optional (MCP):**
- [ ] Configure MCP, run `/mcp-docs-and-implement`.
- [ ] Run `/tool-script-calling` and exercise 18.
- [ ] Run exercise 19 (`/local-file-memory`) and confirm a new chat reads `.cursor/agent-memory/MEMORY.md`.
- [ ] Run exercise 20 (`/project-vibe-master-workflow` + state under `.cursor/project-vibe-master/` from skill `initial-state/`).

---

## Troubleshooting Quick Reference

If verification fails, check:

1. **Rules not applying?** → [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Rules
2. **Skills not appearing?** → [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Skills
3. **Subagents not invoked?** → [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Subagents
4. **Hooks not running?** → [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § Hooks
5. **AGENTS.md ignored?** → [TROUBLESHOOTING.md](TROUBLESHOOTING.md) § AGENTS.md

**Common fixes:**
- Start a **new Agent chat** after changing `.cursor/` files.
- Check file paths (project hooks run from project root).
- Ensure scripts are executable (`chmod +x`).
- Verify JSON syntax in `hooks.json`.

---

## Verification Checklist Template

Copy this for systematic testing:

```
Date: ___________

Rules:
[ ] Manual @-mention works
[ ] New rule created and applies
[ ] Glob-based auto-apply works

Skills:
[ ] Existing skill invokes correctly
[ ] New skill created and works

Subagents:
[ ] Planner returns plan (no code)
[ ] Verifier confirms changes
[ ] Custom subagent works

Hooks:
[ ] afterFileEdit logs correctly
[ ] beforeShellExecution audit works

Frameworks:
[ ] Feature development (plan → implement → verify)
[ ] Bugfix and verify (debug → fix → verify)
[ ] Release with approval (HITL gate)
[ ] Agile lifecycle (gates + feedback loop)
[ ] Research plan implement (research first)
[ ] Security audit (structured report)
[ ] (Optional) Local file memory (`/local-file-memory`, exercise 19)
[ ] (Optional) Project vibe master (`/project-vibe-master-workflow`, exercise 20)

AGENTS.md:
[ ] Edit AGENTS.md → agent behavior changes
```

---

## Next Steps

After verification:

1. **Use in a real project:** Copy rules, skills, or agents you like.
2. **Combine concepts:** Add a rule that references a file; add a skill that invokes a subagent.
3. **Share:** Improve examples and open a PR.

For more patterns, see:
- [ADVANCED-USAGE.md](ADVANCED-USAGE.md) — Progressive disclosure, readonly subagents
- [AGENT-FRAMEWORK-EXAMPLES.md](AGENT-FRAMEWORK-EXAMPLES.md) — Framework overview
- [TIPS-AND-TRICKS.md](TIPS-AND-TRICKS.md) — Context, @-mentions, precedence
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) — Common issues and fixes
