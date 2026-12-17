// The permission mode the hidden `claude` shows in its footer.
//
// Measured live on claude 2.1.349 (2026-12-16, hub docs/PARITY-REPORT.md §28, item 278): Shift+Tab
// writes NO `permission-mode` transcript record any more; the record arrives with the next prompt.
// The adapter's mode loop waited 2 s for a record that never came, so every mode the client chose
// failed with "Claude Code did not reach permission mode …" while the CLI had moved one step. The
// SDK reader it used (`getSessionMessages`) never returns `permission-mode` records either, so the
// transcript was not a live source in production at all. The footer is: each Shift+Tab redraws it.
//
// Footers drawn by 2.1.349 (test/fixtures/screens-2.1.349): `⏸ manual mode on` (the `default`
// mode, with no "shift+tab to cycle" hint), `⏵⏵ accept edits on`, `⏸ plan mode on`,
// `⏵⏵ auto mode on`. The glyph is required, so a reply that quotes "auto mode on" is not a footer.

import { screenText, type TrustPty } from "./add-dir-trust.js";

/** Footer label → ACP mode id, as 2.1.349 draws them. */
const FOOTER_LABELS: Readonly<Record<string, string>> = {
  "manual mode": "default",
  "accept edits": "acceptEdits",
  "plan mode": "plan",
  "auto mode": "auto",
};

const FOOTER_PATTERN = /(?:⏸|⏵⏵)\s?(manual mode|accept edits|plan mode|auto mode) on\b/g;

/** How much recent screen text is kept, so a footer split across PTY chunks still matches. */
const FOOTER_TAIL_CHARS = 2048;

/** The mode named by the LAST footer in `text` (already passed through {@link screenText}). */
export function lastFooterMode(text: string): string | undefined {
  let mode: string | undefined;
  for (const match of text.matchAll(FOOTER_PATTERN)) mode = FOOTER_LABELS[match[1]];
  return mode;
}

/**
 * Follows one claude PTY's footer from spawn. `mode()` is the mode the footer last showed;
 * `changes()` counts how many times it moved, so a caller can tell a fresh footer from a redraw of
 * the one it already saw. A listener set with `listen` hears every move, and the current mode at once:
 * the footer is usually drawn before the session record that listens exists.
 */
export class ModeFooterWatcher {
  private tail = "";
  private shown: string | undefined;
  private moves = 0;
  private subscription: { dispose(): void } | undefined;
  private listener: ((mode: string) => void) | undefined;

  constructor(pty: Pick<TrustPty, "onData">) {
    // A test double without onData has no screen: the watcher then never reports a mode.
    if (typeof pty.onData === "function") this.subscription = pty.onData((data) => this.feed(data));
  }

  /** Hear every footer move; called at once with the current mode when one was already shown. */
  listen(listener: (mode: string) => void): void {
    this.listener = listener;
    if (this.shown !== undefined) listener(this.shown);
  }

  private feed(data: string): void {
    this.tail = (this.tail + screenText(data)).slice(-FOOTER_TAIL_CHARS);
    const mode = lastFooterMode(this.tail);
    if (mode === undefined || mode === this.shown) return;
    this.shown = mode;
    this.moves += 1;
    // Keep only text after the footer just read, so the next move is matched in new output alone.
    this.tail = "";
    this.listener?.(mode);
  }

  /** The mode the footer last showed, or undefined before the first footer. */
  mode(): string | undefined {
    return this.shown;
  }

  /** How many times the footer moved since spawn. */
  changes(): number {
    return this.moves;
  }

  dispose(): void {
    this.listener = undefined;
    this.subscription?.dispose();
    this.subscription = undefined;
  }
}
