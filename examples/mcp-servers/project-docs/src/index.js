#!/usr/bin/env node
/**
 * Project-docs MCP server: exposes repo docs and a simple schema for the agent-framework.
 * Run from repo root so process.cwd() is the project root (Cursor starts MCP with cwd = project root).
 * Log to stderr only; stdout is used for JSON-RPC.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const PROJECT_ROOT = process.cwd();
const DOCS_DIR = join(PROJECT_ROOT, "docs");
const SCRIPTS_README = join(PROJECT_ROOT, "examples", "scripts", "README.md");

// Map topic (lowercase, no extension) to doc filename in docs/
const DOC_TOPICS = {
  "quick-reference": "QUICK-REFERENCE.md",
  "agent-framework-examples": "AGENT-FRAMEWORK-EXAMPLES.md",
  "vibe-coding-guide": "VIBE-CODING-GUIDE.md",
  "tips-and-tricks": "TIPS-AND-TRICKS.md",
  "advanced-usage": "ADVANCED-USAGE.md",
  "troubleshooting": "TROUBLESHOOTING.md",
  "readme": "README.md",
};

const server = new McpServer({
  name: "project-docs",
  version: "1.0.0",
});

server.tool(
  "get_docs",
  "Fetch project documentation by topic. Use when the agent needs current docs for rules, skills, hooks, or framework examples.",
  {
    topic: z
      .string()
      .describe(
        "Topic key: one of quick-reference, agent-framework-examples, vibe-coding-guide, tips-and-tricks, advanced-usage, troubleshooting, readme"
      ),
  },
  async ({ topic }) => {
    const key = topic.toLowerCase().trim();
    const filename = DOC_TOPICS[key];
    if (!filename) {
      const available = Object.keys(DOC_TOPICS).join(", ");
      return {
        content: [
          {
            type: "text",
            text: `Unknown topic "${topic}". Available topics: ${available}. Use one of these for get_docs.`,
          },
        ],
      };
    }
    const filePath = join(DOCS_DIR, filename);
    if (!existsSync(filePath)) {
      return {
        content: [
          {
            type: "text",
            text: `Doc file not found: ${filePath}. (Server cwd: ${PROJECT_ROOT})`,
          },
        ],
      };
    }
    try {
      const text = readFileSync(filePath, "utf-8");
      return {
        content: [
          {
            type: "text",
            text: `# ${filename}\n\n${text}`,
          },
        ],
      };
    } catch (err) {
      console.error("get_docs error:", err);
      return {
        content: [
          {
            type: "text",
            text: `Error reading ${filename}: ${err.message}`,
          },
        ],
      };
    }
  }
);

server.tool(
  "list_doc_topics",
  "List available documentation topics that can be passed to get_docs.",
  {},
  async () => {
    const list = Object.entries(DOC_TOPICS)
      .map(([key, file]) => `${key} → ${file}`)
      .join("\n");
    return {
      content: [
        {
          type: "text",
          text: `Available topics:\n${list}\n\nUse get_docs with topic set to one of the keys (e.g. quick-reference).`,
        },
      ],
    };
  }
);

server.tool(
  "list_example_scripts",
  "Return the examples/scripts README: safe shell demos (demo-info.sh, count-docs-md.sh) and how they relate to hooks and /tool-script-calling. Read-only; does not execute scripts.",
  {},
  async () => {
    if (!existsSync(SCRIPTS_README)) {
      return {
        content: [
          {
            type: "text",
            text: `File not found: ${SCRIPTS_README}. (Server cwd: ${PROJECT_ROOT})`,
          },
        ],
      };
    }
    try {
      const text = readFileSync(SCRIPTS_README, "utf-8");
      return {
        content: [
          {
            type: "text",
            text: `# examples/scripts/README.md\n\n${text}`,
          },
        ],
      };
    } catch (err) {
      console.error("list_example_scripts error:", err);
      return {
        content: [
          {
            type: "text",
            text: `Error reading scripts README: ${err.message}`,
          },
        ],
      };
    }
  }
);

// Resource: project schema (agent frameworks and entry points)
server.resource(
  "project-schema",
  "project:///schema",
  async (_uri, _extra) => {
    const schema = `
# Agent Framework Project Schema

## Paths (project root = ${PROJECT_ROOT})
- Rules: .cursor/rules/
- Skills: .cursor/skills/<name>/SKILL.md
- Agents: .cursor/agents/<name>.md
- Hooks: .cursor/hooks.json, .cursor/hooks/
- Docs: docs/

## Framework entry points (skills)
- /feature-development — Plan → implement → verify
- /bugfix-and-verify — Debug → fix → verify
- /security-audit — Security audit
- /research-plan-implement — Research → plan → implement
- /release-with-approval — Release with human approval
- /idea-to-completion — Rough idea to completion (HITL)
- /agile-project-lifecycle — Full agile lifecycle
- /agile-project-lifecycle-mcp — Agile lifecycle + MCP (docs/schema in discovery and dev)
- /mcp-docs-and-implement — MCP docs → plan → implement
- /tool-script-calling — Shell demo scripts, optional hooks, optional MCP list_example_scripts
`;
    return {
      contents: [
        {
          uri: "project:///schema",
          mimeType: "text/markdown",
          text: schema.trim(),
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("project-docs MCP server running on stdio (cwd: %s)", PROJECT_ROOT);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
