import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/27-rank-transform.ts" : "./solution.ts"
);
const { arrayRankTransform } = mod;

test("examples", () => {
  assert.deepEqual(arrayRankTransform([40, 10, 20, 30]), [4, 1, 2, 3]);
  assert.deepEqual(arrayRankTransform([100, 100, 100]), [1, 1, 1]);
  assert.deepEqual(arrayRankTransform([37, 12, 28, 9, 100, 56, 80, 5, 12]), [5, 3, 4, 2, 8, 6, 7, 1, 3]);
  assert.deepEqual(arrayRankTransform([]), []);
});
