// scripts/strip-bundle.sh: the Gentoo release bundle carries only freely licensed code —
// never @anthropic-ai/claude-agent-sdk or its platform package (the Claude Code binary),
// both Anthropic's, all rights reserved — and names the SDK pin and Claude Code floor
// the packager must supply (sdk-pin.env).
//
// Each case lays out a fake bundle directory and runs the script on it with bash.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "..", "scripts", "strip-bundle.sh");

function fakeBundle(extra: (dir: string) => void = () => {}): string {
  const dir = mkdtempSync(join(tmpdir(), "strip-bundle-"));
  const pkg = (name: string, body: Record<string, unknown>) => {
    mkdirSync(join(dir, "node_modules", name), { recursive: true });
    writeFileSync(join(dir, "node_modules", name, "package.json"), JSON.stringify({ name, ...body }));
  };
  writeFileSync(
    join(dir, "package.json"),
    JSON.stringify({ dependencies: { "@anthropic-ai/claude-agent-sdk": "0.3.341" } }),
  );
  pkg("@anthropic-ai/claude-agent-sdk", {
    version: "0.3.341",
    claudeCodeVersion: "2.1.341",
    license: "SEE LICENSE IN README.md",
  });
  pkg("@anthropic-ai/claude-agent-sdk-linux-x64", { license: "SEE LICENSE IN LICENSE.md" });
  writeFileSync(join(dir, "node_modules/@anthropic-ai/claude-agent-sdk-linux-x64/claude"), "ELF");
  pkg("@anthropic-ai/sdk", { license: "Apache-2.0" });
  pkg("node-pty", { license: "MIT" });
  extra(dir);
  return dir;
}

function run(dir: string) {
  return spawnSync("bash", [script, dir], { encoding: "utf8" });
}

test("removes the Agent SDK and its platform package, keeps free packages, writes the pin", () => {
  const dir = fakeBundle();
  try {
    const result = run(dir);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(existsSync(join(dir, "node_modules/@anthropic-ai/claude-agent-sdk")), false);
    assert.equal(existsSync(join(dir, "node_modules/@anthropic-ai/claude-agent-sdk-linux-x64")), false);
    assert.equal(existsSync(join(dir, "node_modules/@anthropic-ai/sdk/package.json")), true);
    assert.equal(
      readFileSync(join(dir, "sdk-pin.env"), "utf8"),
      "CLAUDE_AGENT_SDK_PV=0.3.341\nCLAUDE_CODE_MIN_PV=2.1.341\n",
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("refuses a file named claude anywhere in node_modules", () => {
  const dir = fakeBundle((d) => {
    mkdirSync(join(d, "node_modules/node-pty/bin"), { recursive: true });
    writeFileSync(join(d, "node_modules/node-pty/bin/claude"), "ELF");
  });
  try {
    const result = run(dir);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /node-pty\/bin\/claude/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("refuses a nested package outside the license allowlist", () => {
  const dir = fakeBundle((d) => {
    const nested = join(d, "node_modules/node-pty/node_modules/closed-thing");
    mkdirSync(nested, { recursive: true });
    writeFileSync(join(nested, "package.json"), JSON.stringify({ name: "closed-thing", license: "UNLICENSED" }));
  });
  try {
    const result = run(dir);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /closed-thing: UNLICENSED/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("refuses when the installed SDK is not the pin", () => {
  const dir = fakeBundle((d) => {
    writeFileSync(
      join(d, "node_modules/@anthropic-ai/claude-agent-sdk/package.json"),
      JSON.stringify({ version: "0.3.340", claudeCodeVersion: "2.1.340" }),
    );
  });
  try {
    const result = run(dir);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /is not the pin 0\.3\.341/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
