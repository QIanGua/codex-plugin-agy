---
name: codex-rescue
description: Delegate investigation, root-cause debugging, second opinions, or explicit fix tasks to OpenAI Codex / ChatGPT models via the codex-rescue subagent. Use for /codex-rescue or when asked to delegate work to Codex.
---

# Codex Rescue

Delegate a coding, debugging, or analysis task to OpenAI Codex (`[--background|--wait] [--resume|--fresh] [--write] [--model <model|spark>] [--effort <none|minimal|low|medium|high|xhigh>] <prompt>`).

## Procedure

1. Prefer invoking the `codex-rescue` subagent via `invoke_subagent` (`TypeName: "codex-rescue"`, `Role: "Codex Rescue Delegate"`), forwarding the user's raw request and flags verbatim.
2. Alternatively, if invoking directly from the main thread, run:

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs task <arguments>
```

- Pass `--write` only when the user explicitly wants Codex to edit files; otherwise keep it read-only.
- Pass `--model <model>` only when requested (`spark` maps to `gpt-5.3-codex-spark`).
- Pass `--effort <level>` only when requested.
- Pass `--resume-last` when continuing the previous Codex thread; `--fresh` for a new thread.
- Return Codex's output cleanly without duplicating its work.
