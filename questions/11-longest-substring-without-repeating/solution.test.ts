import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/11-longest-substring-without-repeating.ts" : "./solution.ts"
);
const { lengthOfLongestSubstring } = mod;

test("examples", () => {
  assert.equal(lengthOfLongestSubstring("abcabcbb"), 3);
  assert.equal(lengthOfLongestSubstring("bbbbb"), 1);
  assert.equal(lengthOfLongestSubstring("pwwkew"), 3);
});
test("tricky cases", () => {
  assert.equal(lengthOfLongestSubstring("abba"), 2);
  assert.equal(lengthOfLongestSubstring(""), 0);
  assert.equal(lengthOfLongestSubstring(" "), 1);
  assert.equal(lengthOfLongestSubstring("dvdf"), 3);
});
