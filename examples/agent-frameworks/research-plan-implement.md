# Agent Framework: Research → Plan → Implement

Workflow for unclear or large tasks: research the codebase first, then plan, then implement.

## Flow

```
User describes goal (vague or large)
        ↓
  [1] Research — main agent or explore subagent searches codebase/docs
        ↓
  [2] Planner subagent → scope, steps, dependencies (using research)
        ↓
  [3] Main agent implements steps
        ↓
  [4] (Optional) Verifier subagent
        ↓
  Report to user
```

## How to run

- “Research how we handle [X] in this repo, then use the planner to plan [Y], then implement the first two steps.”
- “Explore the codebase for the reporting module, then plan changes for [requirement], then implement.”

## Subagents

| Subagent  | Role                    | When to use        |
|-----------|-------------------------|--------------------|
| explore   | Codebase search (built-in) | Research phase  |
| planner   | Produce plan only       | After research     |
| verifier  | Confirm implementation  | After implement     |

## No dedicated skill

This framework is invoked by natural language; you can add a skill that says “1. Research [user goal], 2. Invoke planner with summary, 3. Implement plan, 4. Optionally invoke verifier” if you want a single entry point.
