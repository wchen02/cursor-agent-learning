# Agent Framework: Bugfix and Verify

Repeatable workflow for fixing a bug or test failure and confirming the fix.

## Flow

```
User provides error / failing test
        ↓
  [1] Debugger subagent → root cause, location, suggested fix
        ↓
  [2] Main agent applies fix (minimal change)
        ↓
  [3] Verifier subagent → confirm error gone, tests pass
        ↓
  Report to user
```

## How to run

- **Skill:** `/bugfix-and-verify` then paste the error or describe the failure.
- **Manual:** “Run the debugger on this error” → apply fix → “Use the verifier to confirm the fix.”

## Subagents

| Subagent  | Role                    | Config        |
|-----------|-------------------------|---------------|
| debugger  | Diagnose and suggest fix| model: inherit|
| verifier  | Confirm fix and tests   | model: fast   |

## Skill file

`.cursor/skills/bugfix-and-verify/SKILL.md`
