---
name: codex-transfer
description: Transfer a Claude Code JSONL session into a resumable OpenAI Codex thread. Use for /codex-transfer.
---

# Codex Transfer

Transfer a session JSONL file into a resumable Codex thread (`[--source <path-to-jsonl>]`).

## Procedure

Run:

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs transfer <arguments>
```

Present the command output verbatim, preserving the Codex session ID and the `codex resume <session-id>` command.
