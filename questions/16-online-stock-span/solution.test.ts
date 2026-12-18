import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/16-online-stock-span.ts" : "./solution.ts"
);
const { StockSpanner } = mod;

const feed = (prices: number[]) => {
  const s = new StockSpanner();
  return prices.map((p) => s.next(p));
};
test("examples", () => {
  assert.deepEqual(feed([100, 80, 60, 70, 60, 75, 85]), [1, 1, 1, 2, 1, 4, 6]);
});
test("equal prices count", () => {
  assert.deepEqual(feed([5, 5, 5]), [1, 2, 3]);
});
test("decreasing then a peak", () => {
  assert.deepEqual(feed([9, 8, 7, 10]), [1, 1, 1, 4]);
});
