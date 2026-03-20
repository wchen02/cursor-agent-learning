# Project vibe master workflow — technique map

Quick map from **phase** to **rules, skills, subagents, scripts, MCP, hooks** (all pre-existing in this repo).

## On-disk state (resume) — split files

| Item | Detail |
|------|--------|
| **Default directory** | `.cursor/project-vibe-master/` |
| **Template** | Copy entire [examples/agent-frameworks/project-vibe-master-state/](../../../examples/agent-frameworks/project-vibe-master-state/) folder |
| **Files** | `README.md` (index), `meta.md`, `progress.md`, `gates.md`, `backlog.md`, `sessions.md`, `slices/README.md`, `slices/NN-slug.md` per slice |
| **When** | Read per **README.md** order every run; create folder from template if missing; touch the **smallest** file that changed (slice work → one slice file only) |
| **Resume** | **progress.md** + **gates.md** + active file in **slices/**; honor **Gates log** so approved gates are not re-run unless the user asks |

| Phase | Rules (@-mention) | Skills | Subagents | Shell / scripts | MCP | Hooks (examples) |
|-------|-------------------|--------|-----------|-----------------|-----|------------------|
| 0 Pre-flight | `general-conventions`, `mcp-patterns`, optional `typescript-patterns`, `api-conventions` | Optional: `/tool-script-calling` | Optional: `mcp-docs-helper` | `examples/scripts/demo-info.sh`, `count-docs-md.sh` | `list_example_scripts` (project-docs), doc tools | `beforeShellExecution`, `afterShellExecution`, `beforeMCPExecution`, `afterMCPExecution` — see `.cursor/hooks/README.md` |
| 1 Requirements + Gate 1 | `human-in-the-loop` | `/security-audit` (optional) | `explore`, `security-auditor` (optional) | — | Discovery fetch | Optional MCP audit hooks |
| 2 Plan | — | Conceptually same as agile lifecycle planning | `planner` | — | Optional scope fetch | — |
| 3 Slice loop + Gate 2 | `human-in-the-loop`, `mcp-patterns` if MCP used | Mini `/bugfix-and-verify` on failures | `debugger`, `verifier` | Tests via shell as needed | Implement + verify fetch | Same as Phase 0 if enabled |
| 4 Quality | — | `/code-review`, `/deploy-checklist` | `security-auditor` if sensitive | Build/test commands | Optional | — |
| 5 Release | `human-in-the-loop` | Align with `/release-with-approval` | `planner`/`verifier` already used; optional `security-auditor` | — | — | Optional MCP gate for “ship” window |

**Nested workflows (by reference, do not edit their SKILL.md):** `/agile-project-lifecycle`, `/agile-project-lifecycle-mcp`, `/idea-to-completion`, `/research-plan-implement`, `/feature-development`, `/mcp-docs-and-implement`, `/release-with-approval`.

**Docs:** [AGENT-FRAMEWORK-EXAMPLES.md](../../../docs/AGENT-FRAMEWORK-EXAMPLES.md), [project-vibe-master-workflow.md](../../../examples/agent-frameworks/project-vibe-master-workflow.md), [project-vibe-master-state/](../../../examples/agent-frameworks/project-vibe-master-state/).
