import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN_DIR = path.join(ROOT_DIR, "plugins", "codex");

function readPluginFile(...segments) {
  return fs.readFileSync(path.join(PLUGIN_DIR, ...segments), "utf8");
}

test("plugin.json is a valid Antigravity manifest with required fields", () => {
  const manifest = JSON.parse(readPluginFile("plugin.json"));
  assert.equal(manifest.name, "codex");
  assert.equal(typeof manifest.description, "string");
  assert.ok(manifest.description.length > 0);
  assert.ok(Array.isArray(manifest.suggestedPrompts));
  assert.equal(manifest.suggestedPrompts.length, 3);
});

test("hooks.json uses Antigravity named-hook format with SessionStart and Stop", () => {
  const hooks = JSON.parse(readPluginFile("hooks.json"));
  assert.ok(hooks["codex-companion"]);
  assert.ok(Array.isArray(hooks["codex-companion"].SessionStart));
  assert.ok(Array.isArray(hooks["codex-companion"].Stop));
  assert.match(hooks["codex-companion"].SessionStart[0].command, /session-lifecycle-hook\.mjs SessionStart/);
  assert.match(hooks["codex-companion"].Stop[0].command, /stop-review-gate-hook\.mjs/);
});

test("codex-review skill stays review-only and supports foreground and background execution", () => {
  const source = readPluginFile("skills", "codex-review", "SKILL.md");
  assert.match(source, /name: codex-review/);
  assert.match(source, /review-only/i);
  assert.match(source, /ask_question/);
  assert.match(source, /codex-companion\.mjs review/);
});

test("codex-adversarial-review skill stays review-only and supports custom focus text", () => {
  const source = readPluginFile("skills", "codex-adversarial-review", "SKILL.md");
  assert.match(source, /name: codex-adversarial-review/);
  assert.match(source, /review-only/i);
  assert.match(source, /ask_question/);
  assert.match(source, /codex-companion\.mjs adversarial-review/);
});

test("codex-rescue skill and subagent forward tasks to codex-companion.mjs task", () => {
  const skill = readPluginFile("skills", "codex-rescue", "SKILL.md");
  const agent = readPluginFile("agents", "codex-rescue.md");
  assert.match(skill, /name: codex-rescue/);
  assert.match(skill, /run_command/);
  assert.match(skill, /codex-companion\.mjs task/);
  assert.match(agent, /name: codex-rescue/);
  assert.match(agent, /codex-companion\.mjs task/);
});

test("status, result, cancel, setup, and transfer skills are present and point to codex-companion.mjs", () => {
  for (const [skillName, subcommand] of [
    ["codex-status", "status"],
    ["codex-result", "result"],
    ["codex-cancel", "cancel"],
    ["codex-setup", "setup"],
    ["codex-transfer", "transfer"],
    ["codex-image", "image"]
  ]) {
    const source = readPluginFile("skills", skillName, "SKILL.md");
    assert.match(source, new RegExp(`name: ${skillName}`));
    assert.match(source, new RegExp(`codex-companion\\.mjs ${subcommand}`));
  }
});

test("README documents Antigravity install and all /codex-* skills", () => {
  const readme = fs.readFileSync(path.join(ROOT_DIR, "README.md"), "utf8");
  for (const cmd of [
    "/codex-setup",
    "/codex-review",
    "/codex-adversarial-review",
    "/codex-rescue",
    "/codex-status",
    "/codex-result",
    "/codex-cancel",
    "/codex-transfer",
    "/codex-image"
  ]) {
    assert.ok(readme.includes(cmd), `README should document ${cmd}`);
  }
});
