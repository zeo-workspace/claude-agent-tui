// Parity round 27, item 262 — the mode driver starts from the mode Claude Code is really in.
//
// Measured live on CLI 2.1.345 (hub docs/PARITY-REPORT.md §27.9): on that account the CLI starts in
// `auto` (hook payload and transcript `permission-mode: auto`) while the adapter believed `default`.
// set_config_option(mode: acceptEdits) sent one Shift+Tab (auto → default), the closed loop saw the
// mode it already believed, gave up, and the call still succeeded with the CLI in `default`.
//
// node:test (build first): node --experimental-strip-types --test test/mode-start-auto-262.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { ClaudeAcpAgent } from "../dist/acp-agent.js";

const SHIFT_TAB = "\x1b[Z";
// The CLI's Shift+Tab cycle with auto mode available (default → acceptEdits → plan → auto → default).
const NEXT: Record<string, string> = { default: "acceptEdits", acceptEdits: "plan", plan: "auto", auto: "default" };

function modeRecord(mode: string, n: number) {
  return {
    uuid: `pm-${n}`,
    type: "permission-mode",
    sessionId: "sess",
    parentUuid: null,
    isSidechain: false,
    permissionMode: mode,
    message: { role: "system", content: [] },
  };
}

/** A fake claude whose transcript starts at `start` and moves one step per Shift+Tab. */
function makeAgent(start: string) {
  const records = [modeRecord(start, 0)];
  let mode = start;
  const writes: string[] = [];
  const updates: string[] = [];
  const pty = {
    onExit: () => ({ dispose() {} }),
    onData: () => ({ dispose() {} }),
    resize: () => {},
    write: (s: string) => {
      writes.push(s);
      if (s === SHIFT_TAB) {
        mode = NEXT[mode];
        records.push(modeRecord(mode, records.length));
      }
    },
    kill: () => {},
  } as never;
  const client = {
    sessionUpdate: async (n: { update: { sessionUpdate: string; currentModeId?: string } }) => {
      if (n.update.sessionUpdate === "current_mode_update") updates.push(n.update.currentModeId ?? "");
    },
    requestPermission: async () => ({ outcome: { outcome: "cancelled" } }),
    readTextFile: async () => ({ content: "" }),
    writeTextFile: async () => ({}),
  } as never;
  const startEngine = (args: { sessionId?: string; cwd: string }) => ({
    sessionId: args.sessionId ?? "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    pty,
    watcher: { stop() {}, notifyEndOfTurn() {} },
    cwd: args.cwd,
  });
  const agent = new ClaudeAcpAgent(client, undefined, undefined, {
    startEngine: startEngine as never,
    getMessages: async () => [...records] as never,
  });
  return { agent, writes, updates, mode: () => mode };
}

async function session(agent: ClaudeAcpAgent) {
  const r = await (agent as unknown as {
    createSession: (p: unknown) => Promise<{ sessionId: string }>;
  }).createSession({ cwd: "/work", mcpServers: [] });
  const sessions = (agent as unknown as {
    sessions: Record<string, { modes: { currentModeId: string; availableModes: Array<{ id: string }> } }>;
  }).sessions;
  return { id: r.sessionId, s: sessions[r.sessionId] };
}

const setOption = (agent: ClaudeAcpAgent, sessionId: string, value: string) =>
  (agent as unknown as {
    setSessionConfigOption: (p: { sessionId: string; configId: string; value: string }) => Promise<unknown>;
  }).setSessionConfigOption({ sessionId, configId: "mode", value });

test("262: a CLI that started in auto is driven to acceptEdits, not left in default", async (t) => {
  const f = makeAgent("auto");
  t.after(() => f.agent.dispose());
  const { id, s } = await session(f.agent);
  if (!s.modes.availableModes.some((m) => m.id === "auto")) {
    s.modes.availableModes = [...s.modes.availableModes, { id: "auto" }];
  }
  await setOption(f.agent, id, "acceptEdits");
  assert.equal(f.mode(), "acceptEdits", `the CLI must end in acceptEdits, writes=${JSON.stringify(f.writes)}`);
  assert.equal(s.modes.currentModeId, "acceptEdits");
});

test("262: a drive that never reaches the target fails instead of reporting success", async (t) => {
  const f = makeAgent("default");
  t.after(() => f.agent.dispose());
  const { id, s } = await session(f.agent);
  // A CLI that ignores Shift+Tab: the transcript never moves.
  (f.agent as unknown as { getMessages: unknown }).getMessages = async () => [modeRecord("default", 0)];
  await assert.rejects(setOption(f.agent, id, "acceptEdits"), /did not reach/);
  assert.equal(s.modes.currentModeId, "default", "the believed mode stays the real one");
  assert.equal(f.updates.at(-1), "default", "the panel is told the mode the CLI is really in");
});
