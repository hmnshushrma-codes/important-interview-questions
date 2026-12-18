import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/01-contains-duplicate.ts" : "./solution.ts"
);
const { containsDuplicate } = mod;

test("examples", () => {
  assert.equal(containsDuplicate([1, 2, 3, 1]), true);
  assert.equal(containsDuplicate([1, 2, 3, 4]), false);
  assert.equal(containsDuplicate([0, 2, 0]), true);
});
test("edge cases", () => {
  assert.equal(containsDuplicate([]), false);
  assert.equal(containsDuplicate([7]), false);
  assert.equal(containsDuplicate([-1, -1]), true);
});
