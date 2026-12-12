// A slash command the hidden `claude` does not know.
//
// Measured live on claude 2.1.345 (2026-12-12, item 267): typing `/<name>` for a command or skill the
// CLI does not have draws "Unknown command: /<name>" in the PTY and writes NOTHING to the transcript.
// The adapter resolves a prompt only from the transcript (end-of-turn detector), so such a prompt
// waited for the 120 s turn watchdog and failed with an error that named the watchdog, not the
// command. This module watches the screen for that one line, so the prompt can fail at once.

import { screenText, type TrustPty } from "./add-dir-trust.js";

/** How much of the recent screen text is kept to match a line split across PTY chunks. */
const SCREEN_TAIL_CHARS = 4096;

/**
 * The command a prompt invokes, or undefined when the prompt is not a slash command: the text up to
 * the first whitespace after a leading `/`. `/mcp__server__prompt` and `/plugin:skill` keep their
 * separators; a bare `/` or a path such as `/tmp/x is big` is not a command.
 */
export function slashCommandName(prompt: string): string | undefined {
  const match = prompt.trimStart().match(/^\/([A-Za-z0-9][\w:.-]*)(?=\s|$)/);
  return match ? match[1] : undefined;
}

/** The marker 2.1.345 draws for this command name. */
export function unknownCommandMarker(name: string): RegExp {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`Unknown command: /${escaped}(?![\\w:.-])`);
}

/**
 * Watch the PTY for "Unknown command: /<name>" and call `onUnknown` once when it shows. The menu's
 * "No commands match" hint, drawn while the name is being typed, is not a hit: the CLI can still run
 * the text as a prompt. Dispose when the turn settles.
 */
export function watchUnknownCommand(
  pty: Pick<TrustPty, "onData">,
  name: string,
  onUnknown: () => void,
): { dispose(): void } {
  const marker = unknownCommandMarker(name);
  let tail = "";
  let fired = false;
  const sub = pty.onData((chunk) => {
    if (fired) return;
    tail = (tail + screenText(chunk)).slice(-SCREEN_TAIL_CHARS);
    if (!marker.test(tail)) return;
    fired = true;
    onUnknown();
  });
  return { dispose: () => sub.dispose() };
}

/** The message a prompt fails with when the CLI does not know its command. */
export function unknownCommandMessage(name: string): string {
  return (
    `claude does not know the command /${name}: no skill, plugin command or built-in command has ` +
    "that name in this project. Check the spelling, or that the skill or plugin is installed where " +
    "this session's claude reads it."
  );
}
