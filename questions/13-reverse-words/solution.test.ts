import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/13-reverse-words.ts" : "./solution.ts"
);
const { reverseWords } = mod;

test("examples", () => {
  assert.equal(reverseWords("the sky is blue"), "blue is sky the");
  assert.equal(reverseWords("  hello world  "), "world hello");
  assert.equal(reverseWords("a good   example"), "example good a");
  assert.equal(reverseWords("Hello world:)"), "world:) Hello");
});
test("edge cases", () => {
  assert.equal(reverseWords("single"), "single");
  assert.equal(reverseWords("   "), "");
});
