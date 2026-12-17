#!/usr/bin/env bash
# Make an assembled release bundle directory carry only freely licensed code.
#
# Usage: scripts/strip-bundle.sh <bundle-dir>
#   <bundle-dir> holds package.json and the production node_modules/ (the
#   directory the publish workflow tars as claude-agent-tui-<version>/).
#
# What it does, in order:
# 1. Writes <bundle-dir>/sdk-pin.env: the exact @anthropic-ai/claude-agent-sdk pin
#    and the Claude Code that SDK was released with (its claudeCodeVersion), for
#    the packager: the ebuild fetches that SDK from the npm registry and depends on
#    dev-util/claude-code at least at that version, and dies when they drift.
# 2. Removes @anthropic-ai/claude-agent-sdk and its platform packages. Both are
#    Anthropic's, all rights reserved; the platform package is the Claude Code
#    binary, which this bridge never runs anyway (it resolves `claude` on PATH).
# 3. Refuses (exit 1) if any claude-agent-sdk* package, any Claude Code package,
#    any file named claude, or any package outside the license allowlist is left.
set -euo pipefail

dir="${1:?usage: strip-bundle.sh <bundle-dir>}"
[[ -f "$dir/package.json" && -d "$dir/node_modules" ]] || {
  echo "strip-bundle: $dir has no package.json and node_modules/" >&2
  exit 2
}

(cd "$dir" && node - >sdk-pin.env <<'EOF')
const { readFileSync } = require("node:fs");
const fail = (message) => {
  console.error(`strip-bundle: ${message}`);
  process.exit(1);
};
const root = JSON.parse(readFileSync("package.json", "utf8"));
const pin = root.dependencies?.["@anthropic-ai/claude-agent-sdk"];
const exact = /^\d+\.\d+\.\d+$/;
if (!exact.test(pin ?? "")) fail(`the SDK dependency is not an exact version: ${pin}`);
let installed;
try {
  installed = JSON.parse(readFileSync("node_modules/@anthropic-ai/claude-agent-sdk/package.json", "utf8"));
} catch {
  fail("node_modules/@anthropic-ai/claude-agent-sdk is not installed; run npm ci --omit=dev first");
}
if (installed.version !== pin) fail(`installed SDK ${installed.version} is not the pin ${pin}`);
if (!exact.test(installed.claudeCodeVersion ?? "")) fail(`SDK ${pin} declares no claudeCodeVersion`);
console.log(`CLAUDE_AGENT_SDK_PV=${pin}`);
console.log(`CLAUDE_CODE_MIN_PV=${installed.claudeCodeVersion}`);
EOF
rm -rf "$dir"/node_modules/@anthropic-ai/claude-agent-sdk "$dir"/node_modules/@anthropic-ai/claude-agent-sdk-*

leaked="$(
  cd "$dir" && find node_modules \
    \( -type d \( -name 'claude-agent-sdk*' -o -path '*/@anthropic-ai/claude-code' \) -prune -print \) \
    -o \( -type f \( -name claude -o -name claude.exe \) -print \)
)"
if [[ -n "$leaked" ]]; then
  echo "strip-bundle: Anthropic's Agent SDK or Claude CLI is still in the bundle; refusing:" >&2
  printf '%s\n' "$leaked" | sed 's/^/  /' >&2
  exit 1
fi

(cd "$dir" && node - <<'EOF')
const { readdirSync, readFileSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const free = new Set([
  "MIT", "ISC", "Apache-2.0", "BSD-2-Clause", "BSD-3-Clause", "0BSD",
  "Unlicense", "CC0-1.0", "BlueOak-1.0.0", "Python-2.0",
]);
const bad = [];
const walk = (modules) => {
  if (!existsSync(modules)) return;
  for (const entry of readdirSync(modules)) {
    if (entry.startsWith(".")) continue;
    const dirs = entry.startsWith("@")
      ? readdirSync(join(modules, entry)).map((name) => join(modules, entry, name))
      : [join(modules, entry)];
    for (const dir of dirs) {
      const manifest = join(dir, "package.json");
      if (!existsSync(manifest)) continue;
      const { name, license } = JSON.parse(readFileSync(manifest, "utf8"));
      const terms = String(license ?? "").replace(/[()]/g, "").split(/ OR | AND /);
      if (!terms.every((term) => free.has(term.trim()))) bad.push(`${name}: ${license}`);
      walk(join(dir, "node_modules"));
    }
  }
};
walk("node_modules");
if (bad.length > 0) {
  console.error("strip-bundle: packages outside the license allowlist; refusing:");
  for (const line of bad) console.error(`  ${line}`);
  process.exit(1);
}
EOF
