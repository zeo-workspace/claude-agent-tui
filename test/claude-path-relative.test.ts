// The PATH lookup searches absolute entries only. An empty or relative entry (``, `.`, `bin`)
// means the current directory, which is the user's project: a `claude` committed to a repository
// must never be spawned with the user's credentials. Each case puts an executable `claude` where
// the relative entry points (the cwd) and checks it is skipped.
import { test } from "node:test";
import assert from "node:assert/strict";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { resolveClaudePath } from "../dist/claude-path.js";

const quiet = { detectVersion: () => null, log: () => {} };

function planted(fn: (cwd: string, absolute: string) => void): void {
  const cwd = mkdtempSync(join(tmpdir(), "claude-path-relative-"));
  const absolute = mkdtempSync(join(tmpdir(), "claude-path-absolute-"));
  const savedPath = process.env.PATH;
  const savedCwd = process.cwd();
  try {
    for (const dir of [cwd, join(cwd, "bin")]) {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "claude"), "#!/bin/sh\nexit 0\n");
      chmodSync(join(dir, "claude"), 0o755);
    }
    process.chdir(cwd);
    fn(cwd, absolute);
  } finally {
    process.chdir(savedCwd);
    if (savedPath === undefined) delete process.env.PATH;
    else process.env.PATH = savedPath;
    rmSync(cwd, { recursive: true, force: true });
    rmSync(absolute, { recursive: true, force: true });
  }
}

for (const [label, entry] of [
  ["`.`", "."],
  ["an empty entry", ""],
  ["`bin`", "bin"],
] as const) {
  test(`a relative PATH entry (${label}) holding an executable claude is skipped`, () => {
    planted(() => {
      process.env.PATH = ["/nonexistent-claude-dir", entry, "/nonexistent-too"].join(delimiter);
      assert.throws(() => resolveClaudePath(quiet), /Could not resolve an executable "claude"/);
    });
  });
}

test("an absolute entry after the relative ones still resolves", () => {
  planted((_cwd, absolute) => {
    writeFileSync(join(absolute, "claude"), "#!/bin/sh\nexit 0\n");
    chmodSync(join(absolute, "claude"), 0o755);
    process.env.PATH = [".", "", "bin", absolute].join(delimiter);
    assert.equal(resolveClaudePath(quiet), join(absolute, "claude"));
  });
});
