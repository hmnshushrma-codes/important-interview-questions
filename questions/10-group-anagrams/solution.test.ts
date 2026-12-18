import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/10-group-anagrams.ts" : "./solution.ts"
);
const { groupAnagrams } = mod;

const normalize = (groups: string[][]) =>
  groups.map((g) => [...g].sort()).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
test("examples", () => {
  assert.deepEqual(
    normalize(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])),
    normalize([["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]),
  );
  assert.deepEqual(normalize(groupAnagrams([""])), [[""]]);
  assert.deepEqual(normalize(groupAnagrams(["a"])), [["a"]]);
});
test("repeated words and lookalike counts", () => {
  assert.deepEqual(normalize(groupAnagrams(["ab", "ba", "ab"])), [["ab", "ab", "ba"]]);
  assert.deepEqual(
    normalize(groupAnagrams(["bdddddddddd", "bbbbbbbbbbc"])),
    normalize([["bdddddddddd"], ["bbbbbbbbbbc"]]),
  );
});
