import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/05-top-k-frequent-elements.ts" : "./solution.ts"
);
const { topKFrequent } = mod;

const sorted = (a: number[]) => [...a].sort((x, y) => x - y);
test("examples", () => {
  assert.deepEqual(sorted(topKFrequent([1, 1, 1, 2, 2, 3], 2)), [1, 2]);
  assert.deepEqual(sorted(topKFrequent([-1], 1)), [-1]);
  assert.deepEqual(sorted(topKFrequent([4, 4, 4, 5, 5, 6, 6, 6, 6], 2)), [4, 6]);
});
test("k equals number of distinct values", () => {
  assert.deepEqual(sorted(topKFrequent([3, 1, 2, 2], 3)), [1, 2, 3]);
});
