---
name: codex-result
description: Show the stored final output from a finished OpenAI Codex review or rescue job. Use for /codex-result.
---

# Codex Result

Fetch the final output of a finished Codex job (`[job-id]`).

## Procedure

Run:

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs result <arguments>
```

Present the stored result verbatim without summarizing or modifying it.
