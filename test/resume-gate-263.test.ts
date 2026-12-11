// Parity round 27, item 263 — a resumed or re-spawned `claude` keeps the PreToolUse gate.
//
// Measured live on CLI 2.1.345 (hub docs/PARITY-REPORT.md §27.9): the resume argv carried no
// `--settings`, so every tool in a resumed session, and in a session re-spawned in place (mode,
// effort or agent change), ran without the fork's permission hook. The gate stayed bound to the
// new PTY but the new `claude` never read the scratch file that points its hook at the gate.
//
// node:test (build first): node --experimental-strip-types --test test/resume-gate-263.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { ClaudeAcpAgent } from "../dist/acp-agent.js";
import { buildResumeArgv } from "../dist/engine-lifecycle.js";
import type { SessionGate } from "../dist/permissions/gate-wiring.js";

const ID = "22222222-2222-4222-8222-222222222222";
const KNOBS = { correlationWaitMs: 250, correlationPollMs: 10, promptAppearMs: 50, promptPollMs: 5 };

function makeFakePty() {
  return {
    onExit: () => ({ dispose() {} }),
    onData: () => ({ dispose() {} }),
    resize: () => {},
    write: () => {},
    kill: () => {},
  } as never;
}

function makeStartEngine() {
  const calls: Array<{ sessionId?: string; resume?: boolean; settingsFile?: string }> = [];
  const startEngine = (args: { sessionId?: string; cwd: string; resume?: boolean; settingsFile?: string }) => {
    calls.push({ sessionId: args.sessionId, resume: args.resume, settingsFile: args.settingsFile });
    return {
      sessionId: args.sessionId ?? "11111111-1111-4111-8111-111111111111",
      pty: makeFakePty(),
      watcher: { stop: () => {}, notifyEndOfTurn: () => {} },
      cwd: args.cwd,
    };
  };
  return { startEngine, calls };
}

async function gatedAgent(t: Parameters<NonNullable<Parameters<typeof test>[0]>>[0]) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "resume-gate-263-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const fake = makeStartEngine();
  const client = {
    sessionUpdate: async () => {},
    requestPermission: async () => ({ outcome: { outcome: "selected", optionId: "allow" } }),
    readTextFile: async () => ({ content: "" }),
    writeTextFile: async () => ({}),
  } as never;
  const agent = new ClaudeAcpAgent(client, undefined, undefined, {
    startEngine: fake.startEngine as never,
    gate: true,
    gateOptions: { settingsDir: dir, ...KNOBS },
  });
  t.after(() => agent.dispose());
  const sessions = (agent as unknown as {
    sessions: Record<string, { gate?: SessionGate; interacted?: boolean }>;
  }).sessions;
  return { agent, fake, sessions };
}

test("263: the resume argv carries --settings into both the --resume launch and the || claude fallback", () => {
  const file = "/tmp/fork-acp-gate-settings-x.json";
  const [, cmd] = buildResumeArgv(ID, undefined, undefined, undefined, undefined, undefined, file);
  const [resumeHalf, freshHalf] = cmd.split(" || ");
  assert.ok(resumeHalf.includes(`--settings "${file}"`), `resume half lacks --settings: ${cmd}`);
  assert.ok(freshHalf.includes(`--settings "${file}"`), `fallback half lacks --settings: ${cmd}`);
});

test("263: no settings file leaves the resume argv byte-for-byte unchanged", () => {
  assert.deepEqual(buildResumeArgv(ID), ["-c", `claude --resume "${ID}" || claude`]);
});

test("263: resuming a session sets up a gate and hands its scratch settings to the spawn", async (t) => {
  const { agent, fake, sessions } = await gatedAgent(t);
  await (agent as unknown as { resumeSession: (p: unknown) => Promise<unknown> }).resumeSession({
    sessionId: ID,
    cwd: "/work/dir",
    mcpServers: [],
  });
  const gate = sessions[ID]?.gate;
  assert.ok(gate, "a resumed session must carry a gate");
  assert.equal(fake.calls[0].resume, true);
  assert.equal(fake.calls[0].settingsFile, gate.settingsPath, "the resume spawn must receive --settings");
});

test("263: an in-place re-spawn keeps handing the gate's scratch settings to the new claude", async (t) => {
  const { agent, fake, sessions } = await gatedAgent(t);
  const { sessionId } = await (agent as unknown as {
    createSession: (p: unknown) => Promise<{ sessionId: string }>;
  }).createSession({ cwd: "/work/dir", mcpServers: [] });
  sessions[sessionId].interacted = true; // a re-spawn is a resume only after the first interaction
  await (agent as unknown as {
    setSessionMode: (p: { sessionId: string; modeId: string }) => Promise<unknown>;
  }).setSessionMode({ sessionId, modeId: "dontAsk" });
  assert.ok(fake.calls.length >= 2, "dontAsk must re-spawn");
  const respawn = fake.calls[fake.calls.length - 1];
  assert.equal(respawn.resume, true);
  assert.equal(respawn.settingsFile, sessions[sessionId].gate?.settingsPath, "the re-spawn must receive --settings");
});
