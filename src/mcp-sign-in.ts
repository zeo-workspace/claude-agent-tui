// The MCP sign-in question claude asks in the middle of a tool call.
//
// Measured live on claude 2.1.349 (2026-12-16, hub docs/PARITY-REPORT.md §28, item 278): when an MCP
// server answers a tool call with 401, the CLI stops the turn on a question drawn only in the PTY —
// `MCP server "<name>" needs you to sign in to use this tool. Sign in now?`, options "1. Not now"
// (preselected; "The tool call fails. You can sign in later with /mcp"), "2. Sign in with browser",
// "3. Type something else". Nobody sees that PTY, so the turn waited for the 120 s watchdog and failed.
//
// The adapter answers "Not now": the tool call fails, the model is told, and the turn goes on. It
// never picks the browser sign-in for the user — that opens a page and stores a credential, which is
// the user's decision to make in a terminal (`claude`, then `/mcp`).

import { screenText, type TrustPty } from "./add-dir-trust.js";

/** The question, with the server name captured. */
export const MCP_SIGN_IN_MARKER = /MCP server "([^"]+)" needs you to sign in to use this tool/;

/** Enter on the preselected first option, "Not now". */
export const MCP_SIGN_IN_NOT_NOW = "\r";

/** A redraw of a question already answered is not a second question. */
export const MCP_SIGN_IN_COOLDOWN_MS = 1500;

const SCREEN_TAIL_CHARS = 4096;

/**
 * Watch the PTY for the sign-in question; on each one, answer "Not now" and call `onAnswered` with the
 * server's name. Dispose when the turn settles.
 */
export function watchMcpSignIn(
  pty: Pick<TrustPty, "onData" | "write">,
  onAnswered: (server: string) => void,
  now: () => number = Date.now,
): { dispose(): void } {
  let tail = "";
  let quietUntil = 0;
  const sub = pty.onData((chunk) => {
    tail = (tail + screenText(chunk)).slice(-SCREEN_TAIL_CHARS);
    const match = MCP_SIGN_IN_MARKER.exec(tail);
    if (!match) return;
    tail = "";
    if (now() < quietUntil) return;
    quietUntil = now() + MCP_SIGN_IN_COOLDOWN_MS;
    pty.write(MCP_SIGN_IN_NOT_NOW);
    onAnswered(match[1]);
  });
  return { dispose: () => sub.dispose() };
}

/** What the client is told after the adapter answered "Not now" for `server`. */
export function mcpSignInNotice(server: string): string {
  return (
    `\n\nMCP server "${server}" asked to sign in during a tool call. Claude Code runs in a terminal ` +
    'this adapter does not show, so it answered "Not now" and the tool call failed. Sign in once in ' +
    "a terminal (run `claude` in this project, then `/mcp`) and try again.\n\n"
  );
}
