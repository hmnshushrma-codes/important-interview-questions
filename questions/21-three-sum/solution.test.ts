import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/21-three-sum.ts" : "./solution.ts"
);
const { threeSum } = mod;

const norm = (r: number[][]) => r.map((t) => [...t].sort((a, b) => a - b)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
test("examples", () => {
  assert.deepEqual(norm(threeSum([-1, 0, 1, 2, -1, -4])), [[-1, -1, 2], [-1, 0, 1]]);
  assert.deepEqual(threeSum([0, 1, 1]), []);
  assert.deepEqual(norm(threeSum([0, 0, 0, 0])), [[0, 0, 0]]);
});
test("many duplicates", () => {
  assert.deepEqual(norm(threeSum([-2, 0, 0, 2, 2])), [[-2, 0, 2]]);
});
