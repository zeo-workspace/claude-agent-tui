// First-run state of the Claude config dir the hidden `claude` uses.
//
// Measured live on claude 2.1.345 (2026-12-11, hub docs/PARITY-REPORT.md §27): since Zeo 0.41.0 each
// project runs its agents with `CLAUDE_CONFIG_DIR` at its own Claude folder (patches 0237-0240). The
// SDK-driven adapter never shows the CLI's first-run screens, so such a folder can be used for weeks
// and still never have completed onboarding. Spawned interactively, the CLI then opens on the theme
// picker ("Let's get started. Choose the text style…"), then the folder-trust check ("Quick safety
// check: Is this a project you created or one you trust?"). Both render in the PTY nobody sees: the
// first prompt lands inside the picker and the turn hangs until the user stops it.
//
// The operator's decision (2026-12-11): the theme and onboarding flags are cosmetic, so the adapter
// sets them before the spawn; folder trust guards against a hostile project's hooks and settings, so
// the adapter never answers it — it fails the prompt with a message that says how to answer it.

import { promises as fsPromises } from "node:fs";
import { homedir as osHomedir } from "node:os";
import { dirname, join } from "node:path";
import { MAIN_SCREEN_MARKERS, screenText, type TrustPty } from "./add-dir-trust.js";

/** Folder-trust check, any capitalisation (2.1.345 ships both "Quick safety check" forms). */
export const FOLDER_TRUST_MARKER = /quick safety check/i;
/** Onboarding screens, seen only when the seed below could not be written. */
export const ONBOARDING_MARKERS = ["Choose the text style", "Let's get started"];
/** Theme written when the config has none; the CLI's own picker defaults to its auto choice. */
export const SEEDED_THEME = "dark";

/**
 * The account dialog `claude --resume` opens for a conversation another account started (CLI 2.1.339+;
 * measured on 2.1.349, item 278): "This session belongs to another account", then "Exit Claude Code",
 * "Change login" and "Copy to <login> and continue". Its first option is preselected, so the Enter that
 * submits a prompt picked "Exit Claude Code": claude exited 0, `|| claude` did not run, and the prompt
 * waited for the 120 s watchdog. The adapter never answers it. Since item 247 every spawn sets
 * CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1 (engine-pty.ts), so claude continues under the current login
 * and this marker is the fallback for a CLI that ignores the variable, or an operator who set it to 0.
 */
export const ACCOUNT_DIALOG_MARKER = /this session belongs to another account/i;

/** What is blocking the CLI's first screen, if anything. */
export type FirstRunBlock = "folder-trust" | "onboarding" | "account";

/**
 * The CLI's global config file: `<CLAUDE_CONFIG_DIR>/.claude.json` when the variable is set, else
 * `~/.claude.json` — beside `~/.claude`, not inside it.
 */
export function claudeGlobalConfigPath(
  env: NodeJS.ProcessEnv = process.env,
  home: string = osHomedir(),
): string {
  const configured = env.CLAUDE_CONFIG_DIR;
  return configured ? join(configured, ".claude.json") : join(home, ".claude.json");
}

/** The file operations {@link seedOnboarding} needs; injectable for tests. */
export interface SeedFs {
  readFile(path: string, encoding: "utf8"): Promise<string>;
  writeFile(path: string, data: string, options: { mode: number }): Promise<void>;
  rename(from: string, to: string): Promise<void>;
  mkdir(path: string, options: { recursive: true; mode: number }): Promise<unknown>;
}

/**
 * Mark onboarding done in the CLI's global config when it is not, so the theme picker never opens
 * in the hidden PTY. Writes only the two missing keys, keeps everything else, and replaces the file
 * atomically. Never clobbers a file it cannot parse, and never throws: the worst case is the screen
 * this exists to avoid, which {@link FirstRunWatcher} then reports.
 */
export async function seedOnboarding(
  configPath: string,
  fs: SeedFs = fsPromises,
): Promise<"seeded" | "already" | "skipped"> {
  let doc: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(await fs.readFile(configPath, "utf8"));
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return "skipped";
    doc = parsed as Record<string, unknown>;
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code !== "ENOENT") return "skipped";
  }
  if (doc.hasCompletedOnboarding === true && typeof doc.theme === "string") return "already";
  const next = { ...doc, hasCompletedOnboarding: true, theme: doc.theme ?? SEEDED_THEME };
  const temp = `${configPath}.tui-${process.pid}-${Date.now()}`;
  try {
    await fs.mkdir(dirname(configPath), { recursive: true, mode: 0o700 });
    await fs.writeFile(temp, JSON.stringify(next, null, 2), { mode: 0o600 });
    await fs.rename(temp, configPath);
    return "seeded";
  } catch {
    return "skipped";
  }
}

/**
 * Watches one claude PTY from spawn for a first-run screen. `blocking()` names it; `settled()`
 * resolves once one shows, the main screen shows, or `settleMs` passes. The tap is removed as soon
 * as the main screen shows with nothing blocking.
 */
export class FirstRunWatcher {
  private buffer = "";
  private block: FirstRunBlock | undefined;
  private mainScreen = false;
  private subscription: { dispose(): void } | undefined;
  private wake: (() => void) | undefined;

  constructor(pty: Pick<TrustPty, "onData">) {
    this.subscription = pty.onData((data) => this.feed(data));
  }

  private feed(data: string): void {
    this.buffer = (this.buffer + screenText(data)).slice(-8192);
    if (FOLDER_TRUST_MARKER.test(this.buffer)) this.block = "folder-trust";
    else if (ACCOUNT_DIALOG_MARKER.test(this.buffer)) this.block = "account";
    else if (ONBOARDING_MARKERS.some((m) => this.buffer.includes(m))) this.block = "onboarding";
    else if (MAIN_SCREEN_MARKERS.some((m) => this.buffer.includes(m))) {
      this.mainScreen = true;
      this.dispose();
    }
    if (this.block || this.mainScreen) this.wake?.();
  }

  /** The first-run screen in front of the main screen, if one is open. */
  blocking(): FirstRunBlock | undefined {
    return this.block;
  }

  /** Whether claude reached its main screen with nothing blocking. */
  done(): boolean {
    return this.mainScreen;
  }

  /** Resolves once a first-run screen or the main screen showed, or `settleMs` passed. */
  settled(settleMs: number, schedule: (fn: () => void, ms: number) => void): Promise<void> {
    if (this.block || this.mainScreen) return Promise.resolve();
    return new Promise((resolve) => {
      let finished = false;
      const finish = (): void => {
        if (finished) return;
        finished = true;
        this.wake = undefined;
        resolve();
      };
      this.wake = finish;
      schedule(finish, settleMs);
    });
  }

  dispose(): void {
    this.subscription?.dispose();
    this.subscription = undefined;
  }
}

/** The message a prompt fails with while a first-run screen blocks the hidden CLI. */
export function firstRunMessage(
  block: FirstRunBlock,
  cwd: string,
  configDir: string | undefined,
  sessionId?: string,
): string {
  if (block === "account") {
    return (
      "Claude Code is asking which account to continue this conversation under (another account " +
      "started it), in a terminal this adapter does not show, so the prompt was not sent. Resume it " +
      `once in a terminal: cd ${JSON.stringify(cwd)} && ` +
      `${configDir ? `CLAUDE_CONFIG_DIR=${JSON.stringify(configDir)} ` : ""}claude --resume ${sessionId ?? "<session id>"}` +
      " — or start a new thread. The adapter sets CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1 so Claude Code " +
      "continues under the current login without asking; this Claude Code did not honour it (an older " +
      "version, or the variable set to 0 in the agent's environment)."
    );
  }
  const what =
    block === "folder-trust"
      ? "is asking whether you trust this folder"
      : "is on its first-run setup screen";
  return (
    `Claude Code ${what}, in a terminal this adapter does not show, so the prompt was not sent. ` +
    `Answer it once in a terminal: cd ${JSON.stringify(cwd)} && ` +
    `${configDir ? `CLAUDE_CONFIG_DIR=${JSON.stringify(configDir)} ` : ""}claude — then start a ` +
    `new thread.`
  );
}
