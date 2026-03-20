# Agent Framework: Security Review

Repeatable workflow for auditing code for security issues and optional deep review.

## Flow

```
User asks for security audit / review
        ↓
  [1] Security-audit skill → dependencies, secrets, auth, inputs, report
        ↓
  [2] (Optional) Security-auditor subagent on sensitive areas
        ↓
  Report with severity (Critical / High / Medium / Low)
```

## How to run

- **Audit only:** `/security-audit` (full or quick check).
- **Deep review:** “Use the security-auditor subagent on the auth/payment module.”

## Subagents

| Subagent         | Role              | Config   |
|------------------|-------------------|----------|
| security-auditor | Report only, no edits | readonly |

## Skill

`.cursor/skills/security-audit/` (SKILL.md + reference.md + examples.md)
