import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/06-aircraft-deadlines.ts" : "./solution.ts"
);
const { eliminateMaximum } = mod;

test("examples", () => {
  assert.equal(eliminateMaximum([1, 3, 4], [1, 1, 1]), 3);
  assert.equal(eliminateMaximum([1, 1, 2, 3], [1, 1, 1, 1]), 1);
  assert.equal(eliminateMaximum([3, 2, 4], [5, 3, 2]), 1);
});
test("all planes far away", () => {
  assert.equal(eliminateMaximum([10, 10, 10], [1, 1, 1]), 3);
});
test("fractional arrival times", () => {
  assert.equal(eliminateMaximum([4, 2, 3], [2, 1, 1]), 3);
  assert.equal(eliminateMaximum([5, 1], [2, 1]), 2);
});
