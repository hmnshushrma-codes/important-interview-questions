import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/12-subarray-sum-equals-k.ts" : "./solution.ts"
);
const { subarraySum } = mod;

test("examples", () => {
  assert.equal(subarraySum([1, 1, 1], 2), 2);
  assert.equal(subarraySum([1, 2, 3], 3), 2);
  assert.equal(subarraySum([1, -1, 0], 0), 3);
});
test("edge cases", () => {
  assert.equal(subarraySum([], 0), 0);
  assert.equal(subarraySum([5], 5), 1);
  assert.equal(subarraySum([0, 0, 0], 0), 6);
});
