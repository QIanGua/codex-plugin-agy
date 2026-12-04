---
name: codex-status
description: Show active and recent OpenAI Codex jobs for this repository, including stop-time review gate status. Use for /codex-status.
---

# Codex Status

Show active and recent Codex jobs (`[job-id] [--wait] [--timeout-ms <ms>] [--all]`).

## Procedure

Run:

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs status <arguments>
```

- If no `job-id` was passed: render the output as a single compact Markdown table preserving job ID, kind, status, phase, elapsed/duration, summary, and follow-up commands.
- If a `job-id` was passed: present the full command output verbatim without summarizing.
