// Parity round 28, item 278 — the MCP sign-in question claude 2.1.349 asks during a tool call.
//
// Measured live (hub docs/PARITY-REPORT.md §28, docs/assets/parity-28-tui-2026-12-16): a loopback MCP
// server answering tools/call with 401 made the CLI draw `MCP server "probe28" needs you to sign in to
// use this tool. Sign in now?` in the hidden PTY; the tui's turn waited for the 120 s watchdog. The
// watcher answers "Not now" (Enter on the preselected first option) and names the server.
//
// node:test (build first):
//   node --experimental-strip-types --import ./test/helpers/test-setup.ts --test test/mcp-sign-in-278.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mcpSignInNotice, MCP_SIGN_IN_COOLDOWN_MS, watchMcpSignIn } from "../dist/mcp-sign-in.js";

const SIGN_IN = readFileSync(new URL("./fixtures/screens-2.1.349/mcp-sign-in.ans", import.meta.url), "utf8");

function fakePty() {
  const listeners: Array<(d: string) => void> = [];
  const written: string[] = [];
  return {
    written,
    emit: (d: string) => listeners.forEach((l) => l(d)),
    onData: (l: (d: string) => void) => {
      listeners.push(l);
      return { dispose: () => listeners.splice(listeners.indexOf(l), 1) };
    },
    write: (d: string) => written.push(d),
  };
}

test("278: the sign-in question is answered 'Not now' once, naming the server", () => {
  const pty = fakePty();
  const heard: string[] = [];
  let clock = 1000;
  const w = watchMcpSignIn(pty, (s) => heard.push(s), () => clock);
  pty.emit(SIGN_IN.slice(0, 400));
  pty.emit(SIGN_IN.slice(400));
  assert.deepEqual(pty.written, ["\r"]);
  assert.deepEqual(heard, ["probe28"]);
  // a redraw right after the answer is the same question
  pty.emit(SIGN_IN);
  assert.equal(pty.written.length, 1);
  // a later question is a new one
  clock += MCP_SIGN_IN_COOLDOWN_MS + 1;
  pty.emit(SIGN_IN);
  assert.equal(pty.written.length, 2);
  w.dispose();
  pty.emit(SIGN_IN);
  assert.equal(pty.written.length, 2, "a disposed watcher answers nothing");
});

test("278: ordinary screen text is not a sign-in question", () => {
  const pty = fakePty();
  watchMcpSignIn(pty, () => assert.fail("no question"));
  pty.emit("● Calling probe28… the server needs you to read the docs");
  assert.deepEqual(pty.written, []);
});

test("278: the notice tells the client what was answered and how to sign in", () => {
  const n = mcpSignInNotice("probe28");
  assert.match(n, /"probe28"/);
  assert.match(n, /Not now/);
  assert.match(n, /\/mcp/);
});
