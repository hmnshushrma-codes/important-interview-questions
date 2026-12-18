import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/17-hotel-discount-rules.ts" : "./solution.ts"
);
const { totalCents } = mod;

const n = (priceCents: number, eligible: boolean) => ({ priceCents, eligible });
test("examples", () => {
  assert.equal(totalCents([n(105, true), n(105, true)]), 210);
  assert.equal(totalCents([n(105, false), n(105, true), n(105, false)]), 305);
  assert.equal(totalCents([n(1000, true), n(1000, true), n(1000, true)]), 2700);
  assert.equal(totalCents([]), 0);
});
test("rounding is per night, half up", () => {
  // 199 * 0.9 = 179.1 -> 179
  assert.equal(totalCents([n(199, true), n(199, false), n(199, false), n(199, false)]), 776);
  // 15 * 0.9 = 13.5 -> 14
  assert.equal(totalCents([n(15, true), n(15, true), n(15, true)]), 42);
});
