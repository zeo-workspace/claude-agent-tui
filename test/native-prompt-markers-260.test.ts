// Parity round 27, item 260 — the native permission prompt as CLI 2.1.341 prints it.
//
// Text captured live through a raw PTY on 2.1.341 (hub docs/PARITY-REPORT.md §27.9). The Edit prompt
// carries none of the 2.1.161 wording except "1. Yes", and "don't" is now printed with a curly
// apostrophe, so the straight-quote marker never matched.
// node:test (build first): node --experimental-strip-types --test test/native-prompt-markers-260.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { textShowsNativePrompt } from "../dist/permissions/gate-wiring.js";

test("260: the 2.1.341 Edit prompt is recognised without relying on its numbered option", () => {
  assert.equal(textShowsNativePrompt("Do you want to make this edit to raw.txt? ❯ Yes"), true);
});

test("260: the curly-apostrophe don’t-ask-again option is recognised", () => {
  assert.equal(textShowsNativePrompt("Yes, and don’t ask again for: mv *"), true);
});

test("260: ordinary narration is not a prompt", () => {
  assert.equal(textShowsNativePrompt("I made the edit to raw.txt and moved on."), false);
});
