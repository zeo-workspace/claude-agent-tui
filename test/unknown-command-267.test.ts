// Item 267 — a slash command the hidden claude does not know fails the prompt at once.
//
// Measured live on claude 2.1.345 (2026-12-12): `/<name>` for a command the CLI lacks draws
// "Unknown command: /<name>" in the PTY and writes nothing to the transcript, so the prompt waited for
// the 120 s turn watchdog. The screen line is now watched for, and the prompt fails with a message
// that names the command.
//
// node:test (build first): node --experimental-strip-types --import ./test/helpers/test-setup.ts \
//   --test test/unknown-command-267.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { ClaudeAcpAgent } from "../dist/acp-agent.js";
import {
  slashCommandName,
  unknownCommandMarker,
  watchUnknownCommand,
} from "../dist/unknown-command.js";

const SID = "sess-267";
// The CLI's redraw, as captured: cursor moves and colour codes around the line.
const UNKNOWN_SCREEN = (name: string) =>
  `\x1b[2K\x1b[1G\x1b[38;5;246m∷ Unknown command: /${name}\x1b[39m\r\n\x1b[2K← for agents`;

/** A PTY that answers the submitted `\r` with the given screen text. */
function screenPty(answer: (typed: string) => string | undefined) {
  const listeners: Array<(d: string) => void> = [];
  let typed = "";
  return {
    write(d: string) {
      typed += d;
      if (d !== "\r") return;
      const screen = answer(typed);
      if (screen) setTimeout(() => listeners.forEach((l) => l(screen)), 5);
    },
    onData(l: (d: string) => void) {
      listeners.push(l);
      return { dispose: () => listeners.splice(listeners.indexOf(l), 1) };
    },
    onExit: () => ({ dispose() {} }),
    kill: () => {},
    resize: () => {},
    listenerCount: () => listeners.length,
  };
}

function agentWith(pty: ReturnType<typeof screenPty>) {
  const client = { sessionUpdate: async () => {} } as never;
  const agent = new ClaudeAcpAgent(client, undefined, undefined, {}) as unknown as {
    sessions: Record<string, unknown>;
    prompt: (p: unknown) => Promise<{ stopReason: string }>;
    dispose: () => void;
  };
  agent.sessions[SID] = {
    pty,
    emitted: new Set(),
    cancelled: false,
    cwd: "/tmp/x",
    toolUseCache: {},
    guardChecked: false,
    settingsManager: { dispose() {} },
    watcher: undefined,
  };
  return agent;
}

const within = <T>(p: Promise<T>, ms: number) =>
  Promise.race([
    p,
    new Promise<never>((_, rej) => setTimeout(() => rej(new Error(`still pending after ${ms} ms`)), ms)),
  ]);

test("267: slashCommandName reads the command and ignores non-commands", () => {
  assert.equal(slashCommandName("/probe-253"), "probe-253");
  assert.equal(slashCommandName("  /review the diff"), "review");
  assert.equal(slashCommandName("/plugin:skill arg"), "plugin:skill");
  assert.equal(slashCommandName("/mcp__srv__prompt"), "mcp__srv__prompt");
  assert.equal(slashCommandName("/"), undefined);
  assert.equal(slashCommandName("/tmp/x is big"), undefined);
  assert.equal(slashCommandName("run /probe"), undefined);
});

test("267: the marker matches the CLI's line for that name only", () => {
  const marker = unknownCommandMarker("probe-253");
  assert.ok(marker.test("∷ Unknown command: /probe-253"));
  assert.ok(!marker.test("∷ Unknown command: /probe-2530"), "a longer name is another command");
  assert.ok(!marker.test('No commands match "/probe-253"'), "the menu hint is not a hit");
  assert.ok(unknownCommandMarker("a.b").test("Unknown command: /a.b"));
  assert.ok(!unknownCommandMarker("a.b").test("Unknown command: /aXb"), "the name is escaped");
});

test("267: the watcher fires once, across chunks, and stops after dispose", () => {
  const listeners: Array<(d: string) => void> = [];
  const pty = { onData: (l: (d: string) => void) => (listeners.push(l), { dispose: () => listeners.pop() }) };
  let hits = 0;
  const w = watchUnknownCommand(pty, "nope", () => hits++);
  listeners[0]("\x1b[1G∷ Unknown comm");
  listeners[0]("and: /nope\x1b[39m");
  listeners[0]("Unknown command: /nope");
  assert.equal(hits, 1);
  w.dispose();
  assert.equal(listeners.length, 0);
});

test("267: an unknown slash command fails the prompt at once, naming the command", async (t) => {
  const pty = screenPty((typed) => (typed.includes("/nope-267") ? UNKNOWN_SCREEN("nope-267") : undefined));
  const agent = agentWith(pty);
  t.after(() => agent.dispose());
  await assert.rejects(
    within(agent.prompt({ sessionId: SID, prompt: [{ type: "text", text: "/nope-267" }] }), 2000),
    /claude does not know the command \/nope-267/,
  );
  assert.equal(pty.listenerCount(), 0, "the screen watcher is disposed with the turn");
});

test("267: a known slash command keeps waiting for the transcript", async (t) => {
  const pty = screenPty(() => 'No commands match "/known"');
  const agent = agentWith(pty);
  t.after(() => agent.dispose());
  const p = agent.prompt({ sessionId: SID, prompt: [{ type: "text", text: "/known" }] });
  let settled = false;
  void p.then(
    () => (settled = true),
    () => (settled = true),
  );
  await new Promise((r) => setTimeout(r, 400));
  assert.equal(settled, false, "only the Unknown command line ends the turn");
  const session = agent.sessions[SID] as { turnDetector: { observe: (m: unknown) => void } };
  session.turnDetector.observe({ type: "assistant", uuid: "a1", message: { stop_reason: "end_turn" } });
  assert.deepEqual(await within(p, 2000), { stopReason: "end_turn" });
});
