import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/08-formula-weight.ts" : "./solution.ts"
);
const { formulaWeight } = mod;

test("part 1: flat formulas", () => {
  assert.equal(formulaWeight("CH4"), 16);
  assert.equal(formulaWeight("H2O"), 10);
  assert.equal(formulaWeight("C"), 12);
  assert.equal(formulaWeight("C12H22O11"), 254);
});
test("part 2: brackets", () => {
  assert.equal(formulaWeight("H(CH4)2"), 33);
  assert.equal(formulaWeight("((CH4))"), 16);
  assert.equal(formulaWeight("(CH3(CH2)2)2"), 86);
  assert.equal(formulaWeight("(OH)10"), 90);
});
test("empty formula", () => {
  assert.equal(formulaWeight(""), 0);
});
