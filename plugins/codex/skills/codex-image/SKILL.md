---
name: codex-image
description: Generate an image using OpenAI Codex's native built-in image generation tool (ChatGPT / gpt-image). Use for /codex-image or when asked to generate an image with Codex.
---

# Codex Image

Generate an image directly through local OpenAI Codex (`codex app-server` native `imageGeneration` tool).

## Core constraint

- Always invoke `codex-companion.mjs image` via `run_command`.
- **Never** substitute Antigravity's own `generate_image` tool when the user asked for Codex image generation.

## Procedure

1. Run:

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs image --json [--out <path>] [--model <model>] [--effort <level>] "<prompt>"
```

- Use `WaitMsBeforeAsync: 10000` with `NotificationTimeoutSeconds: 120` (image generation typically takes 20–60 seconds).
- Omit `--model` and `--effort` by default so Codex inherits `~/.codex/config.toml`.
- Pass `--out <path>` when the user specifies a destination file path.

2. Inspect the JSON output (`outputPath`, `savedPath`, `revisedPrompt`, `rawOutput`).
3. If `outputPath` (or `savedPath`) exists, call `read_file` on that image path to visually verify the generated result before replying.
4. Present the clickable `file://` link to the generated image along with Codex's summary (`rawOutput`) and any policy/style note Codex reported.
