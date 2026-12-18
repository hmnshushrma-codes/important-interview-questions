import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/09-daily-temperatures.ts" : "./solution.ts"
);
const { dailyTemperatures } = mod;

test("examples", () => {
  assert.deepEqual(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
  assert.deepEqual(dailyTemperatures([30, 40, 50, 60]), [1, 1, 1, 0]);
});
test("equal temperatures do not count", () => {
  assert.deepEqual(dailyTemperatures([70, 70, 71]), [2, 1, 0]);
  assert.deepEqual(dailyTemperatures([50, 50, 50]), [0, 0, 0]);
});
test("decreasing and single", () => {
  assert.deepEqual(dailyTemperatures([60, 50, 40]), [0, 0, 0]);
  assert.deepEqual(dailyTemperatures([42]), [0]);
});
