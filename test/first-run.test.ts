// First-run screens in the hidden claude (measured live on claude 2.1.345, 2026-12-11): a Zeo
// project's own Claude folder that only the SDK adapter had used opened on the theme picker, and the
// first prompt hung there. The adapter seeds onboarding before the spawn and, on the folder-trust
// check, fails the prompt with instructions instead of answering it (operator's decision).
// node:test (build first):
//   node --experimental-strip-types --import ./test/helpers/test-setup.ts --test test/first-run.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { ClaudeAcpAgent } from "../dist/acp-agent.js";
import {
  FirstRunWatcher,
  SEEDED_THEME,
  claudeGlobalConfigPath,
  firstRunMessage,
  seedOnboarding,
} from "../dist/first-run.js";

// Screens as claude 2.1.345 draws them (live captures, 2026-12-11).
const THEME_PICKER =
  "\x1b[2J Welcome to Claude Code v2.1.345\x1b[3;2H Let's get started.\x1b[5;2H Choose the text style that looks best with your terminal";
const FOLDER_TRUST =
  "\x1b[2J\x1b[3;2H Quick safety check: Is this a project you created or one you trust?";
const MAIN_SCREEN = "\x1b[30;1H ⏵⏵ auto mode on (shift+tab to cycle)";

function makeFakePty() {
  const listeners: Array<(d: string) => void> = [];
  const written: string[] = [];
  return {
    written,
    emit: (d: string) => listeners.forEach((l) => l(d)),
    onExit: () => ({ dispose() {} }),
    onData: (l: (d: string) => void) => {
      listeners.push(l);
      return { dispose() {} };
    },
    resize: () => {},
    write: (d: string) => written.push(d),
    kill: () => {},
  };
}

async function tmpConfig(t: { after: (fn: () => Promise<void>) => void }): Promise<string> {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "first-run-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  return path.join(dir, ".claude.json");
}

test("the global config sits in CLAUDE_CONFIG_DIR, else beside ~/.claude", () => {
  assert.equal(claudeGlobalConfigPath({ CLAUDE_CONFIG_DIR: "/p/claude" }, "/h"), "/p/claude/.claude.json");
  assert.equal(claudeGlobalConfigPath({}, "/h"), "/h/.claude.json");
});

test("seed: a config without onboarding gains the two keys and keeps the rest", async (t) => {
  const file = await tmpConfig(t);
  await fs.writeFile(file, JSON.stringify({ projects: { "/w": { x: 1 } }, numStartups: 3 }));
  assert.equal(await seedOnboarding(file), "seeded");
  const doc = JSON.parse(await fs.readFile(file, "utf8"));
  assert.equal(doc.hasCompletedOnboarding, true);
  assert.equal(doc.theme, SEEDED_THEME);
  assert.deepEqual(doc.projects, { "/w": { x: 1 } }, "folder trust is never written");
  assert.equal(doc.numStartups, 3);
  assert.equal((await fs.stat(file)).mode & 0o777, 0o600);
});

test("seed: an absent config is created; a chosen theme is kept; a done one is left alone", async (t) => {
  const file = await tmpConfig(t);
  assert.equal(await seedOnboarding(file), "seeded");
  assert.equal(JSON.parse(await fs.readFile(file, "utf8")).hasCompletedOnboarding, true);
  await fs.writeFile(file, JSON.stringify({ theme: "light" }));
  await seedOnboarding(file);
  assert.equal(JSON.parse(await fs.readFile(file, "utf8")).theme, "light");
  const before = await fs.readFile(file, "utf8");
  assert.equal(await seedOnboarding(file), "already");
  assert.equal(await fs.readFile(file, "utf8"), before);
});

test("seed: an unparseable config is never clobbered", async (t) => {
  const file = await tmpConfig(t);
  await fs.writeFile(file, "{ not json");
  assert.equal(await seedOnboarding(file), "skipped");
  assert.equal(await fs.readFile(file, "utf8"), "{ not json");
});

test("watcher: names the screen in front of the main one", () => {
  for (const [screen, block] of [
    [THEME_PICKER, "onboarding"],
    [FOLDER_TRUST, "folder-trust"],
    [FOLDER_TRUST.replace("Quick", "quick"), "folder-trust"],
  ] as const) {
    const pty = makeFakePty();
    const w = new FirstRunWatcher(pty);
    pty.emit(screen);
    assert.equal(w.blocking(), block);
    assert.equal(w.done(), false);
  }
  const pty = makeFakePty();
  const w = new FirstRunWatcher(pty);
  pty.emit(MAIN_SCREEN);
  assert.equal(w.blocking(), undefined);
  assert.equal(w.done(), true);
});

test("message: says how to answer, with CLAUDE_CONFIG_DIR only when it is set", () => {
  const withDir = firstRunMessage("folder-trust", "/w", "/p/claude");
  assert.match(withDir, /trust this folder/);
  assert.match(withDir, /cd "\/w" && CLAUDE_CONFIG_DIR="\/p\/claude" claude/);
  assert.doesNotMatch(firstRunMessage("onboarding", "/w", undefined), /CLAUDE_CONFIG_DIR/);
});

async function agentWith(t: { after: (fn: () => void) => void }) {
  const pty = makeFakePty();
  const seeds: number[] = [];
  const client = {
    sessionUpdate: async () => {},
    requestPermission: async () => ({ outcome: { outcome: "cancelled" } }),
    readTextFile: async () => ({ content: "" }),
    writeTextFile: async () => ({}),
  } as never;
  const agent = new ClaudeAcpAgent(client, undefined, undefined, {
    seedFirstRun: async () => seeds.push(1),
    startEngine: (args: { sessionId?: string; cwd: string; onSpawn?: (p: unknown) => void }) => {
      args.onSpawn?.(pty);
      return {
        sessionId: args.sessionId ?? "33333333-3333-4333-8333-333333333333",
        pty,
        watcher: { stop: () => {}, notifyEndOfTurn: () => {} },
        cwd: args.cwd,
      };
    },
  } as never);
  t.after(() => agent.dispose());
  const a = agent as unknown as {
    createSession: (p: unknown) => Promise<{ sessionId: string }>;
    sessions: Record<string, { firstRun?: unknown }>;
    checkFirstRun: (s: unknown) => Promise<void>;
  };
  const { sessionId } = await a.createSession({ cwd: process.cwd(), mcpServers: [] });
  return { a, pty, seeds, record: a.sessions[sessionId] };
}

test("agent: onboarding is seeded before the spawn", async (t) => {
  const s = await agentWith(t);
  assert.deepEqual(s.seeds, [1]);
});

test("agent: the folder-trust check fails the prompt with instructions, typing nothing", async (t) => {
  const s = await agentWith(t);
  s.pty.emit(FOLDER_TRUST);
  await assert.rejects(s.a.checkFirstRun(s.record), /trust this folder/);
  assert.deepEqual(s.pty.written, [], "the adapter never answers folder trust");
});

test("agent: the main screen lets the prompt through and drops the watcher", async (t) => {
  const s = await agentWith(t);
  s.pty.emit(MAIN_SCREEN);
  await s.a.checkFirstRun(s.record);
  assert.equal(s.record.firstRun, undefined);
});
