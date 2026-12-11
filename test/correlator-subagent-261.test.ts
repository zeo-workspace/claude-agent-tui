// Parity round 27, item 261 — a subagent's tool is not a "duplicate" of its own hook payload.
//
// Measured live on CLI 2.1.345 (hub docs/PARITY-REPORT.md §27.9): a background subagent writes its
// tool_use line to subagents/agent-*.jsonl BEFORE the PreToolUse hook fires. The gate seeds the id from
// the payload (ensureRegistered), its nudge makes the pump read the sidechain, which registers the SAME
// id from the JSONL — and the count of 2 read as a duplicate, so every subagent tool was denied
// fail-closed without reaching the client.
// node:test (build first): node --experimental-strip-types --test test/correlator-subagent-261.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { ToolUseCorrelator } from "../dist/permissions/request-permission.js";

test("261: payload first, then the JSONL line of the same tool → one clean match", () => {
  const c = new ToolUseCorrelator();
  c.ensureRegistered("toolu_A");
  c.register("toolu_A");
  assert.equal(c.isCleanMatch("toolu_A"), true);
  assert.equal(c.decide("toolu_A"), "proceed");
});

test("261: the JSONL line first, then the payload → still one clean match (unchanged)", () => {
  const c = new ToolUseCorrelator();
  c.register("toolu_B");
  c.ensureRegistered("toolu_B");
  assert.equal(c.decide("toolu_B"), "proceed");
});

test("261: a tool_use id seen twice in the JSONL is still a duplicate and denied", () => {
  const c = new ToolUseCorrelator();
  c.ensureRegistered("toolu_C");
  c.register("toolu_C");
  c.register("toolu_C");
  assert.equal(c.decide("toolu_C"), "deny");
});

test("261: a decided id re-asked is still denied (re-entrancy unchanged)", () => {
  const c = new ToolUseCorrelator();
  c.ensureRegistered("toolu_D");
  assert.equal(c.decide("toolu_D"), "proceed");
  c.register("toolu_D"); // the pump's post-decision observation
  assert.equal(c.decide("toolu_D"), "deny");
});
