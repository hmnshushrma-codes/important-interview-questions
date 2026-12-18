import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/14-can-place-flowers.ts" : "./solution.ts"
);
const { canPlaceFlowers } = mod;

test("examples", () => {
  assert.equal(canPlaceFlowers([1, 0, 0, 0, 1], 1), true);
  assert.equal(canPlaceFlowers([1, 0, 0, 0, 1], 2), false);
  assert.equal(canPlaceFlowers([0], 1), true);
  assert.equal(canPlaceFlowers([0, 0, 1, 0, 0], 2), true);
});
test("edge cases", () => {
  assert.equal(canPlaceFlowers([1, 0, 1], 1), false);
  assert.equal(canPlaceFlowers([1], 0), true);
  assert.equal(canPlaceFlowers([0, 0, 0, 0, 0], 3), true);
  assert.equal(canPlaceFlowers([0, 0, 0, 0], 3), false);
});
