# CoverOps for Claude Code

Ask Claude Code about your cloud costs: which resources waste money, what to fix first
(with the exact command, Terraform and rollback), and what each team spends, in rupees.
It reads only. Nothing in your cloud or in CoverOps changes.

## Install

```
/plugin marketplace add Cover-Ops/claude-plugin
/plugin install coverops@coverops
```

Then run `/mcp`, choose **coverops → Authenticate** and approve on the CoverOps page.
No plugin? One command does the same:

```
claude mcp add --transport http coverops https://api.coverops.dev/mcp
```

## Use

- "What can I fix today?"
- "Which team wastes the most this month?"
- "Why did the bill go up?"
- The ready-made prompts: `/mcp__coverops__engineer-today`, `team-review`, `finance-month`, `leadership-brief`.

Your sign-in acts as you, with your CoverOps role. Every plan includes it; the free
plan answers findings and savings questions (100 calls a day per organisation).

Setup for Claude.ai, ChatGPT, Cursor and VS Code: https://platform.coverops.dev/help/ai-tools

## MCP Registry

`server.json` is this server's entry in the official MCP Registry
(`dev.coverops/coverops`, remote only). Publish with `mcp-publisher publish` after
proving the coverops.dev domain (`mcp-publisher login dns`).

## License

MIT
