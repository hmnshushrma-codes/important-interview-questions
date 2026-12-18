import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/28-jump-game.ts" : "./solution.ts"
);
const { canJump, minJumps } = mod;

test("part 1", () => {
  assert.equal(canJump([2, 3, 1, 1, 4]), true);
  assert.equal(canJump([3, 2, 1, 0, 4]), false);
  assert.equal(canJump([0]), true);
});
test("part 2", () => {
  assert.equal(minJumps([2, 3, 1, 1, 4]), 2);
  assert.equal(minJumps([2, 3, 0, 1, 4]), 2);
  assert.equal(minJumps([0]), 0);
  assert.equal(minJumps([1, 1, 1, 1]), 3);
});
