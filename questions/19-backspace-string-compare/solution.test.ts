import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/19-backspace-string-compare.ts" : "./solution.ts"
);
const { backspaceCompare } = mod;

test("examples", () => {
  assert.equal(backspaceCompare("ab#c", "ad#c"), true);
  assert.equal(backspaceCompare("ab##", "c#d#"), true);
  assert.equal(backspaceCompare("a#c", "b"), false);
  assert.equal(backspaceCompare("##a#b", "b"), true);
});
test("edge cases", () => {
  assert.equal(backspaceCompare("", "#"), true);
  assert.equal(backspaceCompare("bxj##tw", "bxo#j##tw"), true);
  assert.equal(backspaceCompare("a", "aa#a"), false);
});
