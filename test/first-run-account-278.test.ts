// Parity round 28, item 278 — two first-run screens of claude 2.1.349, from the live probe's PTY bytes
// (hub docs/PARITY-REPORT.md §28, docs/assets/parity-28-tui-2026-12-16):
//   - `claude --resume` of a conversation another account started opens "This session belongs to another
//     account" with "Exit Claude Code" preselected. The prompt's Enter picked it, claude exited 0 and the
//     prompt waited for the 120 s watchdog. It now fails at once, and nothing is typed into the dialog.
//   - a session in the `default` mode draws "⏸ manual mode on" with no "shift+tab to cycle" hint, so the
//     main screen was never recognised and every first prompt waited the whole 8 s settle.
//
// node:test (build first):
//   node --experimental-strip-types --import ./test/helpers/test-setup.ts --test test/first-run-account-278.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FirstRunWatcher, firstRunMessage } from "../dist/first-run.js";
import { AddDirTrustWatcher } from "../dist/add-dir-trust.js";

const screen = (name: string) =>
  readFileSync(new URL(`./fixtures/screens-2.1.349/${name}`, import.meta.url), "utf8");

function fakePty() {
  const listeners: Array<(d: string) => void> = [];
  const written: string[] = [];
  return {
    written,
    emit: (d: string) => listeners.forEach((l) => l(d)),
    onData: (l: (d: string) => void) => {
      listeners.push(l);
      return { dispose() {} };
    },
    write: (d: string) => written.push(d),
  };
}

test("278: the resume account dialog blocks the first prompt", () => {
  const pty = fakePty();
  const w = new FirstRunWatcher(pty);
  pty.emit(screen("resume-account-dialog.ans"));
  assert.equal(w.blocking(), "account");
  assert.equal(w.done(), false);
  assert.deepEqual(pty.written, [], "the adapter never answers the dialog");
});

test("278: the account message names the session and both ways out, and decides neither", () => {
  const m = firstRunMessage("account", "/w", "/p/claude", "abc-123");
  assert.match(m, /another account/);
  assert.match(m, /claude --resume abc-123/);
  assert.match(m, /CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1/);
  assert.match(m, /CLAUDE_CONFIG_DIR="\/p\/claude"/);
});

test("278: a default-mode session's '⏸ manual mode on' footer is the main screen", () => {
  const pty = fakePty();
  const w = new FirstRunWatcher(pty);
  pty.emit(screen("resume-manual-footer.ans"));
  assert.equal(w.blocking(), undefined);
  assert.equal(w.done(), true);
});

test("278: the --add-dir watcher also stops waiting on a manual-mode main screen", async () => {
  const pty = fakePty();
  const w = new AddDirTrustWatcher(pty, ["/var/tmp/extra"], "/home/user");
  pty.emit(screen("shift-tab-1.ans"));
  let fired = false;
  await w.settled(60_000, (fn) => {
    fired = true;
    fn();
  });
  assert.equal(fired, false, "settled at once, without the settle timer");
});
