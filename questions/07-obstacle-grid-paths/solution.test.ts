import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/07-obstacle-grid-paths.ts" : "./solution.ts"
);
const { uniquePathsWithObstacles } = mod;

test("examples", () => {
  assert.equal(uniquePathsWithObstacles([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), 2);
  assert.equal(uniquePathsWithObstacles([[0, 1], [0, 0]]), 1);
});
test("edge cases", () => {
  assert.equal(uniquePathsWithObstacles([[1]]), 0);
  assert.equal(uniquePathsWithObstacles([[0]]), 1);
  assert.equal(uniquePathsWithObstacles([]), 0);
  assert.equal(uniquePathsWithObstacles([[0, 0], [0, 1]]), 0);
});
test("open grid", () => {
  assert.equal(uniquePathsWithObstacles([[0, 0, 0], [0, 0, 0], [0, 0, 0]]), 6);
  assert.equal(uniquePathsWithObstacles([[0, 0, 0, 0, 0]]), 1);
});
