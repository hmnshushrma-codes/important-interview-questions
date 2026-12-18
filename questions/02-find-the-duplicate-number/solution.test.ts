import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/02-find-the-duplicate-number.ts" : "./solution.ts"
);
const { findDuplicate } = mod;

test("examples", () => {
  assert.equal(findDuplicate([1, 3, 4, 2, 2]), 2);
  assert.equal(findDuplicate([3, 1, 3, 4, 2]), 3);
  assert.equal(findDuplicate([2, 2, 2, 2, 2]), 2);
});
test("does not modify the input", () => {
  const nums = [4, 1, 3, 4, 2];
  findDuplicate(nums);
  assert.deepEqual(nums, [4, 1, 3, 4, 2]);
});
test("smallest input", () => {
  assert.equal(findDuplicate([1, 1]), 1);
});
