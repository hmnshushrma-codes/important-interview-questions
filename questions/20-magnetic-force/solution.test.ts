import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/20-magnetic-force.ts" : "./solution.ts"
);
const { maxDistance } = mod;

test("examples", () => {
  assert.equal(maxDistance([1, 2, 3, 4, 7], 3), 3);
  assert.equal(maxDistance([5, 4, 3, 2, 1, 1000000000], 2), 999999999);
});
test("more cases", () => {
  assert.equal(maxDistance([1, 2, 3], 3), 1);
  assert.equal(maxDistance([79, 74, 57, 22], 4), 5);
});
