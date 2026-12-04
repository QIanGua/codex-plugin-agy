---
name: codex-setup
description: Check whether the local OpenAI Codex CLI is installed and authenticated, and optionally enable or disable the stop-time Codex review gate. Use for /codex-setup.
---

# Codex Setup

Check whether the local Codex CLI is ready and optionally toggle the stop-time review gate (`--enable-review-gate` or `--disable-review-gate`).

## Procedure

1. Run:

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs setup --json <arguments>
```

2. If the result says Codex is unavailable and `npm` is available:
   - Use `ask_question` once to ask whether to install Codex now:
     - `Install Codex (Recommended)`
     - `Skip for now`
   - If the user chooses install, run `npm install -g @openai/codex` and re-run `setup --json`.
3. If Codex is already installed or `npm` is unavailable, do not ask about installation.
4. Present the final setup output clearly. If Codex is installed but not logged in yet, remind the user to run `codex login` in their terminal.
