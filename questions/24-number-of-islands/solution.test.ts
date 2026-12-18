import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/24-number-of-islands.ts" : "./solution.ts"
);
const { numIslands } = mod;

test("examples", () => {
  assert.equal(numIslands([["1", "1", "0"], ["1", "0", "0"], ["0", "0", "1"]]), 2);
  assert.equal(numIslands([["0"]]), 0);
});
test("bigger grid", () => {
  assert.equal(
    numIslands([
      ["1", "1", "0", "0", "0"],
      ["1", "1", "0", "0", "0"],
      ["0", "0", "1", "0", "0"],
      ["0", "0", "0", "1", "1"],
    ]),
    3,
  );
  assert.equal(numIslands([]), 0);
});
