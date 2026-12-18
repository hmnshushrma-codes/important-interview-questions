import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/26-degree-of-an-array.ts" : "./solution.ts"
);
const { findShortestSubArray } = mod;

test("examples", () => {
  assert.equal(findShortestSubArray([1, 2, 2, 3, 1]), 2);
  assert.equal(findShortestSubArray([1, 2, 2, 3, 1, 4, 2]), 6);
});
test("edge cases", () => {
  assert.equal(findShortestSubArray([7]), 1);
  assert.equal(findShortestSubArray([1, 2, 3]), 1);
});
