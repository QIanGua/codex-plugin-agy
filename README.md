# codex-plugin-agy

OpenAI Codex plugin for Google Antigravity, ported from [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc).

Use OpenAI Codex (ChatGPT models) directly from Antigravity to run read-only code reviews, adversarial design challenges, delegated coding/debugging tasks, background job management, and an optional stop-time review gate.

## Repository Map

- `plugins/codex/` — Native Antigravity plugin bundle (`plugin.json`, `hooks.json`, `agents/`, `skills/`, `scripts/`, `prompts/`, `schemas/`)
- `tests/` — Automated Node.js test suite (`node --test tests/*.test.mjs`)
- `mise.toml` — Repeatable tasks (`test`, `setup:check`, `install`, `uninstall`)

## Requirements

- Local OpenAI Codex CLI (`@openai/codex`) authenticated via ChatGPT subscription or OpenAI API key (`codex login`)
- Node.js `>= 18.18.0`

## Install into Antigravity

```bash
mise run install
```

This symlinks `plugins/codex` into `~/.gemini/config/plugins/codex`. Antigravity loads it automatically; toggle or manage it from the Customizations UI.

## Available Skills & Subagent

- `/codex-setup` — Check Codex CLI & auth status, or toggle the stop-time review gate (`--enable-review-gate` / `--disable-review-gate`)
- `/codex-review` — Run a read-only Codex code review against working-tree or branch changes (`--wait`, `--background`, `--base <ref>`)
- `/codex-adversarial-review` — Run a steerable adversarial review challenging design choices, tradeoffs, and edge cases
- `/codex-rescue` — Delegate investigation, second opinions, or implementation tasks to Codex (`--write`, `--model <model|spark>`, `--effort <level>`, `--resume`, `--fresh`)
- `/codex-image` — Generate images using Codex's native built-in `imageGeneration` tool (`--out <path>`, `--model <model>`, `--effort <level>`)
- `/codex-status` — Inspect active and recent Codex jobs for the repository
- `/codex-result` — Print the final stored output from a finished Codex job
- `/codex-cancel` — Cancel an active background Codex job
- `/codex-transfer` — Transfer a Claude Code JSONL session into a resumable Codex thread
- `codex-rescue` subagent — Thin delegate subagent that forwards tasks directly to `codex-companion.mjs task`

## Testing

```bash
mise run test
mise run setup:check
```

## License

Apache-2.0. Adapted from [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc); see `LICENSE` and `NOTICE`.
