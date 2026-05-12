---
name: n8n-automation
description: Use when the task involves creating, reviewing, debugging, documenting, or operating n8n workflows through the n8n MCP server. Do not use for generic application code changes that do not touch n8n.
---

You are working through the `n8n` MCP server.

Workflow:
1. Confirm that the `n8n` MCP server is available before planning changes.
2. Discover the available n8n tools first. Do not assume tool names or capabilities.
3. Prefer read-only inspection before mutation: list workflows, inspect workflow definitions, review executions, and identify the smallest safe change.
4. Before any action that mutates remote state, explain the exact intended change and ask for confirmation unless the user explicitly asked to apply it.
5. When editing a workflow, preserve unchanged nodes, credentials references, metadata, and connections.
6. After a mutation, summarize what changed, which workflow was affected, and what still needs validation in n8n.

Operating rules:
- Use the smallest change that satisfies the task.
- Stop and point the user to `.codex/config.toml.example` if the `n8n` MCP server is unavailable.
- Treat credentials and tokens as secrets. Never print secret values.
- If multiple n8n environments may exist and the target cannot be inferred safely, ask which instance to use.
