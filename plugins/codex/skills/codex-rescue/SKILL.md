---
name: codex-rescue
description: Delegate investigation, root-cause debugging, second opinions, or explicit fix tasks to OpenAI Codex / ChatGPT models through the local Codex runtime. Use for /codex-rescue or when asked to delegate work to Codex.
---

# Codex Rescue

Delegate a coding, debugging, or analysis task to OpenAI Codex (`[--background|--wait] [--resume|--fresh] [--write] [--model <model|spark>] [--effort <none|minimal|low|medium|high|xhigh>] <prompt>`).

## Procedure

Run the Codex companion script directly via `run_command` (do NOT delegate to a read-only subagent that lacks shell access, and NEVER silently fall back to Antigravity's own tools instead of calling Codex):

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs task <arguments>
```

- Use `WaitMsBeforeAsync: 10000` for foreground runs (`--wait` or small bounded tasks).
- Use `--background` with `WaitMsBeforeAsync: 500` for complex or long-running tasks.
- Pass `--write` only when the user explicitly wants Codex to edit files; otherwise keep it read-only.
- Pass `--model <model>` only when requested (`spark` maps to `gpt-5.3-codex-spark`). Leave unset to inherit `~/.codex/config.toml`.
- Pass `--effort <level>` only when requested. Leave unset to inherit `~/.codex/config.toml`.
- Pass `--resume-last` when continuing the previous Codex thread; `--fresh` for a new thread.
- Return Codex's output verbatim without duplicating its work. If Codex cannot perform a non-coding request (such as raster image generation), report Codex's actual response honestly instead of substituting another tool.
