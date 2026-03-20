# Agent Framework: Feature Development

Repeatable workflow for implementing a new feature with plan and verification.

## Flow

```
User describes feature
        ↓
  [1] Planner subagent → scope, steps, dependencies, notes
        ↓
  [2] Main agent implements steps (using project rules)
        ↓
  [3] Verifier subagent → confirm implementation and tests
        ↓
  Report to user
```

## How to run

- **Skill:** `/feature-development` then describe the feature.
- **Manual:** “Use the planner to break down [feature]. Then implement the steps. Then use the verifier to confirm.”

## Subagents

| Subagent  | Role                    | Config        |
|-----------|-------------------------|---------------|
| planner   | Produce plan only       | readonly      |
| verifier  | Confirm implementation  | model: fast   |

## Rules to use during implementation

- `@general-conventions` — project context and style
- `@typescript-patterns` or `@api-conventions` when editing TS/API code

## Skill file

`.cursor/skills/feature-development/SKILL.md`
