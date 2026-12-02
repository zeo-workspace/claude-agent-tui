/**
 * The Claude config dir the `claude` CLI this adapter drives reads its user-level state from:
 * `CLAUDE_CONFIG_DIR` when it is set and not empty, else `<home>/.claude` -- the same rule as
 * Claude Code's own and `acp-agent.ts`'s `CLAUDE_CONFIG_DIR`.
 *
 * Zeo 0.41.0 starts a project's Claude agent with `CLAUDE_CONFIG_DIR` at the project's own Claude
 * folder (Zeo patches 0237-0240), and the spawned `claude` inherits it. Every user-level path this
 * adapter reads -- transcripts, custom agents, user commands and skills, plugins -- must follow the
 * same dir, or the adapter looks in `~/.claude` while the CLI writes elsewhere: a resume finds no
 * transcript, the Agent menu lists the wrong agents. This adapter still never SETS the variable
 * (engine-pty.ts: it relocates auth); it only reads what it was started with.
 *
 * @param env  the environment to read (default: `process.env`).
 * @param home the user's home dir (default: `os.homedir()`), for the fallback.
 */
import { homedir as osHomedir } from "node:os";
import { join } from "node:path";

export function claudeConfigDir(
  env: NodeJS.ProcessEnv = process.env,
  home: string = osHomedir(),
): string {
  const configured = env.CLAUDE_CONFIG_DIR;
  return configured ? configured : join(home, ".claude");
}
