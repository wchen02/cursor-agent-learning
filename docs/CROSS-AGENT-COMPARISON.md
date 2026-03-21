# Cross-Agent Comparison: Cursor vs Other LLM Coding Agents

This doc compares how **project instructions**, **rules**, **skills**, **subagents**, and **hooks** work across Cursor and other coding agents (Claude Code, Windsurf, GitHub Copilot, etc.), and how setup differs so you can reuse or port configs.

---

## 1. What’s universal: AGENTS.md

**AGENTS.md** is an open, tool-agnostic format for guiding AI coding agents. Put it in the **project root** (or in subdirectories for nested instructions). Many agents read it automatically.

| Agent / product      | Reads AGENTS.md | Notes |
|----------------------|-----------------|--------|
| **Cursor**           | ✅              | Root and nested subdirs; merged with more specific winning |
| **Claude Code**      | ✅              | See [codingagents.md](https://codingagents.md/formats/agents-md/); also uses CLAUDE.md |
| **GitHub Copilot**   | ✅              | Project-level instructions |
| **Windsurf**         | ✅              | Alongside .windsurfrules |
| **OpenAI Codex**     | ✅              | — |
| **Gemini CLI**       | ✅              | — |
| **Devin**            | ✅              | — |
| **Cline**            | ✅              | — |
| **Others**           | ✅ (many)       | See [agents.md](https://agents.md/) / [codingagents.md](https://codingagents.md/) |

- **Format:** Plain Markdown, no required schema. Typical sections: build/test commands, code style, architecture, conventions.
- **Recommendation:** Use **AGENTS.md as your cross-tool base**. Add tool-specific files (e.g. Cursor rules, CLAUDE.md) when you need that tool’s extra features.

---

## 2. Feature matrix (high level)

| Feature | Cursor | Claude Code | Windsurf | GitHub Copilot |
|--------|--------|-------------|----------|----------------|
| **Project instructions (single file)** | AGENTS.md ✅ | CLAUDE.md ✅, AGENTS.md ✅ | .windsurfrules ✅, AGENTS.md ✅ | .github/copilot-instructions.md, AGENTS.md ✅ |
| **Modular / path-scoped rules** | .cursor/rules/*.mdc ✅ | .claude/rules/*.md ✅ | — (single file) | — |
| **Skills / on-demand workflows** | .cursor/skills/ ✅ | .claude/skills/ or similar | — | — |
| **Subagents / task delegation** | .cursor/agents/ ✅ (built-in + custom) | Custom agents / tools | Varies | — |
| **Hooks (pre/post agent actions)** | .cursor/hooks.json ✅ | Claude Code hooks (if supported) | — | — |
| **Nested instructions** | AGENTS.md per dir ✅ | CLAUDE.md per dir ✅ | — | — |

Details and paths are below.

---

## 3. Cursor (this repo’s reference)

| Concept | Location | Format |
|--------|----------|--------|
| Project instructions | `AGENTS.md` (root or subdirs) | Markdown |
| Rules (modular, path-scoped) | `.cursor/rules/*.mdc` or `*.md` | Markdown + YAML frontmatter (`description`, `globs`, `alwaysApply`) |
| Skills (on-demand workflows) | `.cursor/skills/<name>/SKILL.md` | Markdown + YAML frontmatter (`name`, `description`) |
| Subagents | `.cursor/agents/<name>.md` | Markdown + YAML frontmatter (`name`, `description`, `model`, `readonly`, etc.) |
| Hooks | `.cursor/hooks.json` + `.cursor/hooks/*.sh` (or scripts) | JSON config; scripts read JSON stdin, write JSON stdout |
| User-level (global) | User rules in Settings; `~/.cursor/agents/`, `~/.cursor/skills/`, `~/.cursor/hooks.json` | Same formats |

- **Rules:** Applied by type: Always / Intelligently (by description) / When file matches globs / Manually (@-mention).
- **Skills:** Invoked with `/skill-name` or `@skill-name`.
- **Subagents:** Invoked with `/agent-name` or by delegation; can run in parallel or be resumed.
- **Hooks:** Events like `afterFileEdit`, `beforeShellExecution`, `sessionStart`; exit 2 = block. Support prompt-based (`"type": "prompt"`) policies.

---

## 4. Claude Code

| Concept | Location | Format |
|--------|----------|--------|
| Project instructions | `CLAUDE.md` (root) — primary. `AGENTS.md` also supported. | Markdown |
| Directory overrides | `./src/CLAUDE.md`, etc. | Markdown |
| Global (user) instructions | `~/.claude/CLAUDE.md` | Markdown |
| Modular rules | `.claude/rules/*.md` | Markdown; path-specific via frontmatter (see Claude Code docs) |
| Settings / permissions | `.claude/settings.json` | JSON |
| Local overrides (gitignored) | `CLAUDE.local.md` | Markdown |
| Agents / tools | MCP servers, custom tools | Tool config |

- **CLAUDE.md** is read automatically every conversation; often kept under ~300 lines. Common sections: project overview, commands, architecture, conventions, hard rules.
- **Subagents / delegation:** Claude Code has its own agent/tool model; not the same as Cursor’s `.cursor/agents/`. Check current Claude Code docs for “subagents” or “agents.”
- **Hooks:** If supported, config may live under `.claude/`; Cursor can load some Claude Code hook config (see Cursor “Third-party hooks” docs).

**Setup difference:** Prefer **CLAUDE.md** at root for Claude Code; use **AGENTS.md** as well if you want one file that works in Cursor/Copilot/etc. Use `.claude/rules/` for modular, path-scoped rules instead of Cursor’s `.cursor/rules/`.

---

## 5. Windsurf (Codeium)

| Concept | Location | Format |
|--------|----------|--------|
| Project rules | `.windsurfrules` (project root) | Plain text / Markdown |
| Global rules | Settings → Cascade → Custom Instructions (e.g. `global_rules.md`) | — |
| Project instructions (cross-tool) | `AGENTS.md` (if supported) | Markdown |

- **.windsurfrules:** Single file at project root; applied to chat and inline (Cascade). **Limit:** often ~6,000 characters. No built-in modular rules or path-scoped files.
- **No native “skills” or “subagents”** in the same sense as Cursor; no hooks in this doc’s sense.
- **Cross-tool:** Same *content* is often reused across `.cursorrules`, `CLAUDE.md`, `.github/copilot-instructions.md`, and `.windsurfrules` — copy/paste and trim to fit character limit.

**Setup difference:** One file (`.windsurfrules`) only; keep it short. For more structure, maintain a longer doc elsewhere and paste a summary into `.windsurfrules`, or rely on AGENTS.md if Windsurf reads it.

---

## 6. GitHub Copilot

| Concept | Location | Format |
|--------|----------|--------|
| Repo-level instructions | `.github/copilot-instructions.md` (root) | Markdown |
| Project instructions (cross-tool) | `AGENTS.md` (root) | Markdown |

- **.github/copilot-instructions.md:** Used by Copilot for that repo; one file per repo.
- **AGENTS.md:** Supported for project-level agent instructions (cross-tool).
- No Cursor-style modular rules, skills, subagents, or hooks in the same form.

**Setup difference:** Use **AGENTS.md** for cross-tool; add **.github/copilot-instructions.md** for Copilot-specific guidance if needed.

---

## 7. Other agents (short)

- **Gemini CLI, Devin, Cline, etc.:** Many read **AGENTS.md** at project root. Check each tool’s docs for extra config (e.g. tool-specific files, MCP).
- **OpenAI Codex, Amp, AdaL CLI, Factory.ai, Roo Code:** Listed as reading AGENTS.md on [codingagents.md](https://codingagents.md/formats/agents-md/); specifics vary by product.

---

## 8. Setup differences summary

| Item | Cursor | Claude Code | Windsurf | Copilot |
|------|--------|-------------|----------|---------|
| **Main project file** | AGENTS.md (optional; .cursor/rules do a lot) | CLAUDE.md (primary), AGENTS.md | .windsurfrules, AGENTS.md | AGENTS.md, .github/copilot-instructions.md |
| **Where rules live** | .cursor/rules/*.mdc | .claude/rules/*.md | (inside .windsurfrules) | (inside copilot-instructions or AGENTS.md) |
| **Path-scoped rules** | ✅ globs in .mdc | ✅ (see Claude docs) | ❌ | ❌ |
| **Skills / workflows** | .cursor/skills/<name>/SKILL.md | Varies / .claude | ❌ | ❌ |
| **Subagents** | .cursor/agents/<name>.md | Different model (tools/agents) | ❌ | ❌ |
| **Hooks** | .cursor/hooks.json + scripts | If supported, often .claude | ❌ | ❌ |
| **User/global config** | ~/.cursor/ (rules in Settings) | ~/.claude/CLAUDE.md | Settings → Cascade | Account/org settings |
| **Nested instructions** | AGENTS.md per directory | CLAUDE.md per directory | — | — |

---

## 9. Porting from Cursor to other agents

- **AGENTS.md:** Use the same file everywhere. If you only have Cursor rules, summarize the most important “always apply” and “project context” bits into AGENTS.md so other tools get the same baseline.
- **Cursor rules → Claude Code:** Move content into **CLAUDE.md** (concise) or into **.claude/rules/*.md** with path targeting. One Cursor rule ≈ one .claude rule file or one section in CLAUDE.md.
- **Cursor rules → Windsurf:** Condense into **.windsurfrules** (≤ ~6k chars). Prefer: project context, code style, testing, forbidden patterns. Drop the least critical rules or keep them in AGENTS.md.
- **Cursor rules → Copilot:** Put key conventions and context into **AGENTS.md** or **.github/copilot-instructions.md**.
- **Skills:** No direct equivalent in Windsurf/Copilot. Encode the workflow as a short “how to” section in AGENTS.md or CLAUDE.md (e.g. “When doing X: 1. … 2. …”) so the agent can follow it when the user asks.
- **Subagents:** Cursor-specific. On other tools, use the tool’s own “agent” or “tool” features (e.g. Claude Code tools/MCP) for delegation; you can’t copy .cursor/agents/ verbatim.
- **Hooks:** Cursor-specific. Other agents don’t offer the same hook system; use CI/CD or local scripts for gating/audit if needed.

---

## 10. Recommendation

1. **Use AGENTS.md** in the project root (and in key subdirs if you use nested instructions) so every supported agent gets the same baseline. Keep it concise and convention-oriented.
2. **Use tool-specific config for power features:**  
   - **Cursor:** .cursor/rules, .cursor/skills, .cursor/agents, .cursor/hooks when you need modular rules, workflows, subagents, and lifecycle hooks.  
   - **Claude Code:** CLAUDE.md + .claude/rules (and .claude/settings.json) for path-scoped rules and behavior.  
   - **Windsurf:** .windsurfrules for a single, short rule set.  
   - **Copilot:** .github/copilot-instructions.md for repo-specific Copilot behavior.
3. **Share one “source of truth”** (e.g. a CONTRIBUTING.md or internal doc) that describes conventions and workflows; then derive AGENTS.md and each tool’s file from that so they stay in sync.

---

## 11. References

- [AGENTS.md / codingagents.md](https://codingagents.md/formats/agents-md/) — Format and supported agents  
- [Official Cursor documentation (index in this repo)](CURSOR-OFFICIAL-DOCS.md) — Hub, changelog, rules, skills, subagents, hooks, MCP  
- [Cursor documentation hub](https://cursor.com/docs/)  
- [Cursor Rules](https://cursor.com/docs/rules) — Rules and AGENTS.md  
- [Cursor Skills](https://cursor.com/docs/skills) · [Skills in chat](https://cursor.com/docs/agent/chat/commands)  
- [Cursor Subagents](https://cursor.com/docs/agent/subagents) — Cursor subagents  
- [Cursor Hooks](https://cursor.com/docs/hooks) — Cursor hooks  
- [MCP](https://cursor.com/docs/context/mcp)  
- Claude Code: CLAUDE.md and .claude/rules (see [Anthropic / Claude Code docs](https://docs.anthropic.com) or community guides)  
- Windsurf: [Windsurf docs](https://docs.codeium.com/windsurf) — .windsurfrules and Cascade  
- GitHub: [Copilot custom instructions](https://docs.github.com/en/copilot/customizing-copilot/adding-instructions-for-github-copilot) — .github/copilot-instructions.md  

This repo is built around **Cursor**. The patterns (rules, skills, subagents, HITL, hooks) are implemented for Cursor; the same *ideas* (project instructions, modular rules, workflows, human gates) can be approximated on other agents using the mappings above.
