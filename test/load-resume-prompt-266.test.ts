// Item 266 — a prompt into a loaded or resumed session reaches a live `claude` and ends on its own turn.
//
// Measured live on 2026-12-12 (tui 0.17.14, CLI 2.1.345, an ACP stdio probe playing Zeo):
//   A. `session/load` is replay-only (story 027) and Zed prefers it over `session/resume` to reopen a
//      thread, so the first prompt in a reopened thread was typed into a no-op PTY and failed on the
//      120 s turn watchdog.
//   B. after `session/resume`, a prompt sent before the first pump read the transcript fed the PREVIOUS
//      turn's terminal `end_turn` to the new turn's detector, so the prompt resolved at once while the
//      model was still working (its first tool call was then denied without asking).
//
// node:test (build first): node --experimental-strip-types --import ./test/helpers/test-setup.ts \
//   --test test/load-resume-prompt-266.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { ClaudeAcpAgent } from "../dist/acp-agent.js";

const ID = "66666666-6666-4666-8666-666666666666";
const CWD = "/work/dir";
const KNOBS = { correlationWaitMs: 250, correlationPollMs: 10, promptAppearMs: 50, promptPollMs: 5 };

const user = (uuid: string, text: string) => ({
  type: "user",
  uuid,
  session_id: ID,
  parent_tool_use_id: null,
  message: { role: "user", content: text },
});
const assistant = (uuid: string, text: string) => ({
  type: "assistant",
  uuid,
  session_id: ID,
  parent_tool_use_id: null,
  message: { role: "assistant", content: [{ type: "text", text }], stop_reason: "end_turn" },
});

function recordingPty(name: string) {
  const writes: string[] = [];
  return {
    name,
    writes,
    write: (d: string) => void writes.push(d),
    onData: () => ({ dispose() {} }),
    onExit: () => ({ dispose() {} }),
    resize: () => {},
    kill: () => {},
  };
}

type Call = {
  sessionId?: string;
  resume?: boolean;
  replayOnly?: boolean;
  settingsFile?: string;
  permissionMode?: string;
  pty: ReturnType<typeof recordingPty>;
};

async function harness(t: Parameters<NonNullable<Parameters<typeof test>[0]>>[0], gate: boolean) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "load-resume-266-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const messages: unknown[] = [user("u1", "um?"), assistant("a1", "um")];
  const calls: Call[] = [];
  const startEngine = (args: Omit<Call, "pty"> & { cwd: string }) => {
    const pty = recordingPty(`pty-${calls.length}`);
    calls.push({
      sessionId: args.sessionId,
      resume: args.resume,
      replayOnly: args.replayOnly,
      settingsFile: args.settingsFile,
      permissionMode: args.permissionMode,
      pty,
    });
    return {
      sessionId: args.sessionId ?? ID,
      pty,
      watcher: args.replayOnly ? undefined : { stop: () => {}, notifyEndOfTurn: () => {} },
      cwd: args.cwd,
    };
  };
  const updates: Array<{ update: { sessionUpdate: string } }> = [];
  const client = {
    sessionUpdate: async (u: never) => void updates.push(u),
    requestPermission: async () => ({ outcome: { outcome: "selected", optionId: "allow" } }),
    readTextFile: async () => ({ content: "" }),
    writeTextFile: async () => ({}),
  } as never;
  const agent = new ClaudeAcpAgent(client, undefined, undefined, {
    startEngine: startEngine as never,
    getMessages: (async () => messages) as never,
    gate,
    gateOptions: { settingsDir: dir, ...KNOBS },
  });
  t.after(() => agent.dispose());
  const a = agent as unknown as {
    loadSession: (p: unknown) => Promise<unknown>;
    resumeSession: (p: unknown) => Promise<unknown>;
    setSessionMode: (p: unknown) => Promise<unknown>;
    prompt: (p: unknown) => Promise<{ stopReason: string }>;
    pumpUpdates: (id: string) => Promise<void>;
    sessions: Record<string, { gate?: { settingsPath: string } }>;
  };
  const count = (kind: string) => updates.filter((u) => u.update?.sessionUpdate === kind).length;
  return { a, calls, messages, count };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function track<T>(p: Promise<T>) {
  const state = { settled: false };
  void p.then(
    () => (state.settled = true),
    () => (state.settled = true),
  );
  return state;
}

async function waitFor(cond: () => boolean, label: string) {
  for (let i = 0; i < 100 && !cond(); i++) await sleep(10);
  assert.ok(cond(), label);
}

test("266 B: after session/resume the previous turn's end_turn does not end the new prompt", async (t) => {
  const { a, messages } = await harness(t, false);
  await a.resumeSession({ sessionId: ID, cwd: CWD, mcpServers: [] });

  const p = a.prompt({ sessionId: ID, prompt: [{ type: "text", text: "dois?" }] });
  const state = track(p);
  // The watcher's first signal lands during the turn, before the model wrote anything new.
  await sleep(150);
  await a.pumpUpdates(ID);
  await sleep(400);
  assert.equal(state.settled, false, "the old turn's end_turn must not resolve the new prompt");

  messages.push(user("u2", "dois?"), assistant("a2", "dois"));
  await a.pumpUpdates(ID);
  assert.deepEqual(await p, { stopReason: "end_turn" });
});

test("266 A: the first prompt in a loaded session resumes a live claude and types into it", async (t) => {
  const { a, calls, messages, count } = await harness(t, true);
  await a.loadSession({ sessionId: ID, cwd: CWD, mcpServers: [] });
  assert.equal(calls.length, 1, "load stays replay-only until a prompt arrives");
  assert.equal(calls[0].replayOnly, true);
  const replayed = count("agent_message_chunk");
  assert.ok(replayed >= 1, "load replays the history");

  const p = a.prompt({ sessionId: ID, prompt: [{ type: "text", text: "dois?" }] });
  const state = track(p);
  await waitFor(() => calls.length === 2, "the prompt must start a live claude");
  const live = calls[1];
  assert.equal(live.resume, true, "the live claude resumes the loaded transcript");
  assert.equal(live.sessionId, ID);
  assert.ok(!live.replayOnly);
  const gate = a.sessions[ID]?.gate;
  assert.ok(gate, "the promoted session carries a permission gate");
  assert.equal(live.settingsFile, gate.settingsPath, "the resumed claude reads the gate's settings");

  await waitFor(() => live.pty.writes.join("").includes("dois?"), "the prompt is typed into the live PTY");
  assert.deepEqual(calls[0].pty.writes, [], "nothing is typed into the replay-only PTY");

  await a.pumpUpdates(ID);
  await sleep(400);
  assert.equal(state.settled, false, "the replayed turn's end_turn must not resolve the new prompt");
  assert.equal(count("agent_message_chunk"), replayed, "the replayed history is not emitted twice");

  messages.push(user("u2", "dois?"), assistant("a2", "dois"));
  await a.pumpUpdates(ID);
  assert.deepEqual(await p, { stopReason: "end_turn" });
});

test("266 A: a mode chosen on a loaded session before the first prompt reaches the resumed claude", async (t) => {
  const { a, calls, messages } = await harness(t, false);
  await a.loadSession({ sessionId: ID, cwd: CWD, mcpServers: [] });
  await a.setSessionMode({ sessionId: ID, modeId: "dontAsk" });
  assert.equal(calls.length, 1, "a mode change on a loaded session spawns nothing by itself");

  const p = a.prompt({ sessionId: ID, prompt: [{ type: "text", text: "dois?" }] });
  await waitFor(() => calls.length === 2, "the prompt must start a live claude");
  assert.equal(calls[1].resume, true);
  assert.equal(calls[1].permissionMode, "dontAsk", "the chosen mode is carried into the resume");

  messages.push(user("u2", "dois?"), assistant("a2", "dois"));
  await sleep(150);
  await a.pumpUpdates(ID);
  assert.deepEqual(await p, { stopReason: "end_turn" });
});
