// Parity round 28, item 278 — the mode the hidden claude is in comes from its footer.
//
// Measured live on CLI 2.1.349 (hub docs/PARITY-REPORT.md §28, docs/assets/parity-28-tui-2026-12-16):
// Shift+Tab writes no `permission-mode` transcript record any more (the record arrives with the next
// prompt), so set_config_option(mode: acceptEdits) on a CLI that started in auto failed with "did not
// reach" after one Shift+Tab, and the panel showed `default` while the CLI was in auto. The fixtures are
// the PTY bytes of that probe: the startup footer, then the screen after each of five Shift+Tabs.
//
// node:test (build first):
//   node --experimental-strip-types --import ./test/helpers/test-setup.ts --test test/mode-footer-278.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ClaudeAcpAgent } from "../dist/acp-agent.js";
import { lastFooterMode, ModeFooterWatcher } from "../dist/mode-footer.js";
import { screenText } from "../dist/add-dir-trust.js";

const screen = (name: string) =>
  readFileSync(new URL(`./fixtures/screens-2.1.349/${name}`, import.meta.url), "utf8");

const SHIFT_TAB = "\x1b[Z";

test("278: the footer of each 2.1.349 screen names its mode", () => {
  assert.equal(lastFooterMode(screenText(screen("startup-auto.ans"))), "auto");
  const cycle = [1, 2, 3, 4, 5].map((n) => lastFooterMode(screenText(screen(`shift-tab-${n}.ans`))));
  assert.deepEqual(cycle, ["default", "acceptEdits", "plan", "auto", "default"]);
});

test("278: text that quotes a footer without its glyph is not a footer", () => {
  assert.equal(lastFooterMode("Claude said: turn auto mode on in /config"), undefined);
});

test("278: the watcher follows the footer across chunks and counts moves, not redraws", () => {
  let listener: (d: string) => void = () => {};
  const pty = { onData: (l: (d: string) => void) => ((listener = l), { dispose() {} }) };
  const w = new ModeFooterWatcher(pty);
  const heard: string[] = [];
  const startup = screen("startup-auto.ans");
  // split the startup screen in two chunks to cross a chunk boundary
  listener(startup.slice(0, 500));
  listener(startup.slice(500));
  w.listen((m) => heard.push(m));
  assert.equal(w.mode(), "auto");
  listener(startup); // a redraw of the same footer
  assert.equal(w.changes(), 1);
  listener(screen("shift-tab-1.ans"));
  listener(screen("shift-tab-2.ans"));
  assert.equal(w.mode(), "acceptEdits");
  assert.equal(w.changes(), 3);
  assert.deepEqual(heard, ["auto", "default", "acceptEdits"]);
});

/** A fake claude like 2.1.349: it draws its footer, moves one step per Shift+Tab, writes no record. */
function makeAgent(start: string) {
  const NEXT: Record<string, string> = { auto: "default", default: "acceptEdits", acceptEdits: "plan", plan: "auto" };
  const FOOTER: Record<string, string> = {
    auto: screen("shift-tab-4.ans"),
    default: screen("shift-tab-1.ans"),
    acceptEdits: screen("shift-tab-2.ans"),
    plan: screen("shift-tab-3.ans"),
  };
  let mode = start;
  const listeners: Array<(d: string) => void> = [];
  const writes: string[] = [];
  const updates: string[] = [];
  const pty = {
    onExit: () => ({ dispose() {} }),
    onData: (l: (d: string) => void) => {
      listeners.push(l);
      return { dispose: () => listeners.splice(listeners.indexOf(l), 1) };
    },
    resize: () => {},
    write: (s: string) => {
      writes.push(s);
      if (s === SHIFT_TAB) {
        mode = NEXT[mode];
        for (const l of [...listeners]) l(FOOTER[mode]);
      }
    },
    kill: () => {},
  };
  const client = {
    sessionUpdate: async (n: { update: { sessionUpdate: string; currentModeId?: string } }) => {
      if (n.update.sessionUpdate === "current_mode_update") updates.push(n.update.currentModeId ?? "");
    },
    requestPermission: async () => ({ outcome: { outcome: "cancelled" } }),
    readTextFile: async () => ({ content: "" }),
    writeTextFile: async () => ({}),
  } as never;
  const startEngine = (args: { sessionId?: string; cwd: string; onSpawn?: (p: unknown) => void }) => {
    args.onSpawn?.(pty);
    if (start === "auto") for (const l of [...listeners]) l(screen("startup-auto.ans"));
    return {
      sessionId: args.sessionId ?? "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      pty,
      watcher: { stop() {}, notifyEndOfTurn() {} },
      cwd: args.cwd,
    };
  };
  const agent = new ClaudeAcpAgent(client, undefined, undefined, {
    startEngine: startEngine as never,
    // The SDK reader returns no permission-mode record (getSessionMessages keeps user/assistant only).
    getMessages: async () => [] as never,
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
  const s = sessions[r.sessionId];
  if (!s.modes.availableModes.some((m) => m.id === "auto")) {
    s.modes.availableModes = [...s.modes.availableModes, { id: "auto" }];
  }
  return { id: r.sessionId, s };
}

const setOption = (agent: ClaudeAcpAgent, sessionId: string, value: string) =>
  (agent as unknown as {
    setSessionConfigOption: (p: { sessionId: string; configId: string; value: string }) => Promise<unknown>;
  }).setSessionConfigOption({ sessionId, configId: "mode", value });

test("278: a CLI that started in auto is reported to the client as auto", async (t) => {
  const f = makeAgent("auto");
  t.after(() => f.agent.dispose());
  const { s } = await session(f.agent);
  await new Promise((r) => setImmediate(r));
  assert.equal(s.modes.currentModeId, "auto");
  assert.ok(f.updates.includes("auto"), `updates=${JSON.stringify(f.updates)}`);
});

test("278: from auto, acceptEdits is reached through the footer with no transcript record", async (t) => {
  const f = makeAgent("auto");
  t.after(() => f.agent.dispose());
  const { id, s } = await session(f.agent);
  await setOption(f.agent, id, "acceptEdits");
  assert.equal(f.mode(), "acceptEdits", `writes=${JSON.stringify(f.writes)}`);
  assert.equal(f.writes.filter((w) => w === SHIFT_TAB).length, 2);
  assert.equal(s.modes.currentModeId, "acceptEdits");
  // The drive's intermediate step (default) is not reported as a move the user made.
  assert.ok(!f.updates.slice(1).includes("default"), `updates=${JSON.stringify(f.updates)}`);
});
