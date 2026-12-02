// Zeo 0.41.0 starts a project's Claude agent with CLAUDE_CONFIG_DIR at the project's own folder:
// the adapter must read transcripts (and user agents, commands, plugins) where the CLI writes them.
// (run `npm run build` first — behavioral imports resolve against ../dist).
import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { claudeConfigDir } from "../dist/claude-config-dir.js";
import { transcriptGlob } from "../dist/jsonl.js";

test("claudeConfigDir is CLAUDE_CONFIG_DIR when it is set", () => {
  assert.equal(
    claudeConfigDir({ CLAUDE_CONFIG_DIR: "/data/projects/app-1/claude" }, "/home/u"),
    "/data/projects/app-1/claude",
  );
});

test("claudeConfigDir falls back to ~/.claude when it is unset or empty", () => {
  assert.equal(claudeConfigDir({}, "/home/u"), join("/home/u", ".claude"));
  assert.equal(claudeConfigDir({ CLAUDE_CONFIG_DIR: "" }, "/home/u"), join("/home/u", ".claude"));
});

test("a session's transcript is looked for under CLAUDE_CONFIG_DIR", () => {
  const saved = process.env.CLAUDE_CONFIG_DIR;
  process.env.CLAUDE_CONFIG_DIR = "/data/projects/app-1/claude";
  try {
    assert.equal(transcriptGlob("s1"), "/data/projects/app-1/claude/projects/**/s1.jsonl");
  } finally {
    if (saved === undefined) delete process.env.CLAUDE_CONFIG_DIR;
    else process.env.CLAUDE_CONFIG_DIR = saved;
  }
});
