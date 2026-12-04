---
name: codex-review
description: Run a read-only OpenAI Codex code review against local git working-tree or branch changes. Use for /codex-review or when asked for a Codex code review.
---

# Codex Review

Run a read-only Codex review through the shared built-in reviewer (`[--wait|--background] [--base <ref>] [--scope auto|working-tree|branch]`).

## Core constraint

- This skill is **review-only**.
- Do not fix issues, apply patches, or suggest that you are about to make changes.
- Return Codex's output verbatim to the user without paraphrasing or adding commentary.

## Execution mode rules

- If the user specified `--wait`, run in the foreground (`WaitMsBeforeAsync: 10000`).
- If the user specified `--background`, run in the background (`WaitMsBeforeAsync: 500`, pass `--background`).
- Otherwise, estimate the review size first:
  - Working-tree: `git status --short --untracked-files=all`, `git diff --shortstat --cached`, `git diff --shortstat`.
  - Base branch: `git diff --shortstat <base>...HEAD`.
  - Recommend waiting only when the change is clearly tiny (1–2 files). Otherwise recommend background.
  - Use `ask_question` once with two options, placing the recommended option first with `(Recommended)`:
    - `Wait for results`
    - `Run in background`

## Command

```bash
node ~/.gemini/config/plugins/codex/scripts/codex-companion.mjs review <arguments>
```

- `/codex-review` uses Codex's built-in reviewer and does not accept custom focus text. For custom focus or design challenges, use `/codex-adversarial-review`.
- When running in the background, do not poll; tell the user: "Codex review started in the background. Check `/codex-status` for progress."
