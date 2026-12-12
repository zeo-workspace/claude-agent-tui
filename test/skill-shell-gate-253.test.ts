// Parity round 27, item 253 — a shell command embedded in a skill goes through the gate.
//
// Measured live on CLI 2.1.345 (hub docs/PARITY-REPORT.md §27.9): when an allow rule, or the skill's
// own `allowed-tools`, lets a skill's inline shell command run, only `PreSkillShellCommand` fires —
// never `PreToolUse` — and its tool_use_id (`<uuid>:inner:preamble-0`) names no transcript line. The
// gate listened to `PreToolUse` only, so that command ran with nobody asked.
// node:test (build first): node --experimental-strip-types --import ./test/helpers/test-setup.ts \
//   --test test/skill-shell-gate-253.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { request as httpRequest } from "node:http";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { setupSessionGate } from "../dist/permissions/gate-wiring.js";
import { parsePayload } from "../dist/permissions/hook-server.js";
import { allowDecision, denyDecision } from "../dist/permissions/deny.js";
import {
  ALLOW_OPTION_ID,
  DENY_OPTION_ID,
  type RequestPermissionParams,
} from "../dist/permissions/request-permission.js";
import {
  FORK_HOOK_MARKER_PATH,
  GATED_HOOK_EVENTS,
  buildHookEntry,
  mergeHook,
} from "../dist/gate/settings-writer.js";

const SKILL_ID = "8f0c2a4e-1b7d-4c55-9a3e-2f6d8e1c0b9a:inner:preamble-0";

function skillPayload(permissionMode = "default"): string {
  return JSON.stringify({
    session_id: "tui-side-session-id",
    transcript_path: "/tmp/x.jsonl",
    cwd: "/tmp",
    permission_mode: permissionMode,
    hook_event_name: "PreSkillShellCommand",
    tool_name: "Bash",
    tool_input: { command: "git log --oneline -5" },
    tool_use_id: SKILL_ID,
    command_name: "release-notes",
    invoked_by: "claude",
  });
}

function post(port: number, token: string, body: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const req = httpRequest(
      {
        host: "127.0.0.1",
        port,
        path: `${FORK_HOOK_MARKER_PATH}/${token}`,
        method: "POST",
        headers: { "content-type": "application/json" },
      },
      (res) => {
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (data += c));
        res.on("end", () => resolve(JSON.parse(data)));
      },
    );
    req.on("error", reject);
    req.end(body);
  });
}

async function withGate(
  answer: string,
  run: (gate: any, calls: RequestPermissionParams[]) => Promise<void>,
): Promise<void> {
  const calls: RequestPermissionParams[] = [];
  const client = {
    requestPermission: async (params: RequestPermissionParams) => {
      calls.push(params);
      return { outcome: { outcome: "selected", optionId: answer } };
    },
    createElicitation: async () => ({ action: "cancel" }),
  } as never;
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "gate-253-"));
  const gate = await setupSessionGate({
    client,
    onWarn: () => {},
    settingsDir: dir,
    // A correlation wait this long would fail the test's timeout if the skill path still used it.
    correlationWaitMs: 60_000,
    promptAppearMs: 20,
    promptPollMs: 5,
    injectTimeoutMs: 50,
    closeTimeoutMs: 1000,
  } as never);
  try {
    gate.bindSession("acp-session-253");
    await run(gate, calls);
  } finally {
    await gate.teardown();
    await fs.rm(dir, { recursive: true, force: true });
  }
}

test("253: parsePayload keeps the event and the skill name", () => {
  const call = parsePayload(skillPayload());
  assert.equal(call?.hookEventName, "PreSkillShellCommand");
  assert.equal(call?.commandName, "release-notes");
  assert.equal(call?.toolUseId, SKILL_ID);
  assert.equal(parsePayload(JSON.stringify({ tool_name: "Bash", tool_use_id: "t" }))?.hookEventName, "PreToolUse");
});

test("253: decision bodies name the event they answer", () => {
  const call = { toolName: "Bash", toolUseId: SKILL_ID, hookEventName: "PreSkillShellCommand" as const };
  assert.equal(allowDecision(call).hookSpecificOutput.hookEventName, "PreSkillShellCommand");
  assert.equal(denyDecision(call).hookSpecificOutput.hookEventName, "PreSkillShellCommand");
  assert.equal(denyDecision({ toolName: "Bash", toolUseId: "t" }).hookSpecificOutput.hookEventName, "PreToolUse");
});

test("253: the fork group is written under both events, user groups kept", () => {
  const group = buildHookEntry(4321, { token: "tok" });
  const user = { matcher: "Bash", hooks: [{ type: "command", command: "true" }] };
  const merged = mergeHook({ hooks: { PreSkillShellCommand: [user] } }, group) as any;
  assert.deepEqual([...GATED_HOOK_EVENTS], ["PreToolUse", "PreSkillShellCommand"]);
  assert.equal(merged.hooks.PreToolUse.length, 1);
  assert.deepEqual(merged.hooks.PreSkillShellCommand[0], user);
  assert.equal(merged.hooks.PreSkillShellCommand.length, 2);
  const fresh = mergeHook(null, group) as any;
  assert.equal(fresh.hooks.PreSkillShellCommand.length, 1);
});

test("253: the scratch settings carry the PreSkillShellCommand hook", async () => {
  await withGate(ALLOW_OPTION_ID, async (gate) => {
    const settings = JSON.parse(await fs.readFile(gate.settingsPath, "utf8"));
    const url = settings.hooks.PreSkillShellCommand[0].hooks[0].url as string;
    assert.ok(url.endsWith(`${FORK_HOOK_MARKER_PATH}/${gate.token}`));
    assert.equal(settings.hooks.PreSkillShellCommand[0].hooks[0].onFailure, "block");
  });
});

test("253: a skill's shell command asks the client, names the skill, and is allowed on allow", async () => {
  await withGate(ALLOW_OPTION_ID, async (gate, calls) => {
    const res = await post(gate.port, gate.token, skillPayload());
    assert.equal(res.hookSpecificOutput.hookEventName, "PreSkillShellCommand");
    assert.equal(res.hookSpecificOutput.permissionDecision, "allow");
    assert.equal(calls.length, 1);
    assert.equal(calls[0].sessionId, "acp-session-253");
    assert.equal(calls[0].toolCall.toolCallId, SKILL_ID);
    assert.equal(calls[0].toolCall.title, "Bash · from the /release-notes skill");
    assert.deepEqual(calls[0].toolCall.rawInput, { command: "git log --oneline -5" });
  });
});

test("253: a deny from the client keeps the command from running", async () => {
  await withGate(DENY_OPTION_ID, async (gate) => {
    const res = await post(gate.port, gate.token, skillPayload());
    assert.equal(res.hookSpecificOutput.hookEventName, "PreSkillShellCommand");
    assert.equal(res.hookSpecificOutput.permissionDecision, "deny");
  });
});

test("253: bypassPermissions allows without asking, as for any tool", async () => {
  await withGate(DENY_OPTION_ID, async (gate, calls) => {
    const res = await post(gate.port, gate.token, skillPayload("bypassPermissions"));
    assert.equal(res.hookSpecificOutput.permissionDecision, "allow");
    assert.equal(calls.length, 0);
  });
});
