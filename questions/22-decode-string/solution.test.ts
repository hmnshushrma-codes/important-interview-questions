import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/22-decode-string.ts" : "./solution.ts"
);
const { decodeString } = mod;

test("examples", () => {
  assert.equal(decodeString("3[a]2[bc]"), "aaabcbc");
  assert.equal(decodeString("3[a2[c]]"), "accaccacc");
  assert.equal(decodeString("2[abc]3[cd]ef"), "abcabccdcdcdef");
});
test("multi-digit and plain", () => {
  assert.equal(decodeString("10[a]"), "aaaaaaaaaa");
  assert.equal(decodeString("abc"), "abc");
});
