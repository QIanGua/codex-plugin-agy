---
name: codex-adversarial-review
description: Run a steerable OpenAI Codex adversarial review that challenges implementation choices, tradeoffs, assumptions, and failure modes. Use for /codex-adversarial-review.
---

# Codex Adversarial Review

Run a steerable challenge review through Codex (`[--wait|--background] [--base <ref>] [--scope auto|working-tree|branch] [focus ...]`).

## Core constraint

- This skill is **review-only**.
- Do not fix issues, apply patches, or weaken the user's focus text.
- Return Codex's output verbatim to the user.

## Execution mode rules

- If the user specified `--wait`, run in the foreground (`WaitMsBeforeAsync: 10000`).
- If the user specified `--background`, run in the background (`WaitMsBeforeAsync: 500`, pass `--background`).
- Otherwise, estimate the diff size (`git status --short --untracked-files=all`, `git diff --shortstat`) and use `ask_question` once with `Wait for results` and `Run in background` (putting the recommended option first with `(Recommended)`).

## Command

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs adversarial-review <arguments>
```

- Preserve all flags and focus text exactly.
- When running in the background, do not poll; tell the user: "Codex adversarial review started in the background. Check `/codex-status` for progress."
