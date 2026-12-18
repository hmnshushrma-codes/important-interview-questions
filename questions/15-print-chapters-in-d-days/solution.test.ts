import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/15-print-chapters-in-d-days.ts" : "./solution.ts"
);
const { canFinish, minDailyLimit } = mod;

test("part 1: feasibility", () => {
  assert.equal(canFinish([100, 200, 300, 400], 500, 3), true);
  assert.equal(canFinish([100, 200, 300, 400], 300, 3), false);
  assert.equal(canFinish([100, 200, 300, 400], 400, 3), true);
  assert.equal(canFinish([100, 200, 300, 400], 400, 2), false);
  assert.equal(canFinish([5, 5, 5], 15, 1), true);
});
test("part 2: minimum limit", () => {
  assert.equal(minDailyLimit([100, 200, 300, 400], 3), 400);
  assert.equal(minDailyLimit([3, 2, 2, 4, 1, 4], 3), 6);
  assert.equal(minDailyLimit([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5), 15);
  assert.equal(minDailyLimit([1, 2, 3, 1, 1], 4), 3);
});
test("part 2: extremes", () => {
  assert.equal(minDailyLimit([7, 2, 5], 1), 14);
  assert.equal(minDailyLimit([7, 2, 5], 3), 7);
  assert.equal(minDailyLimit([7, 2, 5], 10), 7);
});
