import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/04-merge-intervals.ts" : "./solution.ts"
);
const { merge } = mod;

test("examples", () => {
  assert.deepEqual(merge([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
  assert.deepEqual(merge([[1, 4], [4, 5], [9, 10]]), [[1, 5], [9, 10]]);
});
test("contained and unsorted", () => {
  assert.deepEqual(merge([[1, 10], [2, 3]]), [[1, 10]]);
  assert.deepEqual(merge([[8, 10], [1, 3]]), [[1, 3], [8, 10]]);
  assert.deepEqual(merge([[2, 3], [1, 10], [11, 12]]), [[1, 10], [11, 12]]);
});
test("edge cases", () => {
  assert.deepEqual(merge([]), []);
  assert.deepEqual(merge([[5, 5]]), [[5, 5]]);
});
