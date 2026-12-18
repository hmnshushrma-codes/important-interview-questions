import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/03-sort-ones-twos-threes.ts" : "./solution.ts"
);
const { sortTwoValues, sortThreeValues } = mod;

test("part 1: ones and twos", () => {
  const a = [2, 1, 2, 1];
  assert.equal(sortTwoValues(a), undefined);
  assert.deepEqual(a, [1, 1, 2, 2]);
  const b = [2, 2, 2];
  sortTwoValues(b);
  assert.deepEqual(b, [2, 2, 2]);
  const c: number[] = [];
  sortTwoValues(c);
  assert.deepEqual(c, []);
});
test("part 2: ones, twos and threes", () => {
  const a = [3, 1, 2, 3, 1];
  sortThreeValues(a);
  assert.deepEqual(a, [1, 1, 2, 3, 3]);
  const b = [3, 3, 1, 1];
  sortThreeValues(b);
  assert.deepEqual(b, [1, 1, 3, 3]);
  const c = [2, 3, 1, 2, 3, 1, 2];
  sortThreeValues(c);
  assert.deepEqual(c, [1, 1, 2, 2, 2, 3, 3]);
  const d: number[] = [];
  sortThreeValues(d);
  assert.deepEqual(d, []);
});
