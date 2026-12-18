import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/23-search-rotated-sorted-array.ts" : "./solution.ts"
);
const { search } = mod;

test("examples", () => {
  assert.equal(search([4, 5, 6, 7, 0, 1, 2], 0), 4);
  assert.equal(search([4, 5, 6, 7, 0, 1, 2], 3), -1);
  assert.equal(search([1], 0), -1);
});
test("more cases", () => {
  assert.equal(search([3, 1], 1), 1);
  assert.equal(search([5, 1, 3], 5), 0);
  assert.equal(search([1, 2, 3, 4, 5], 4), 3);
});
