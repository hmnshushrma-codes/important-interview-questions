# Cheat sheet

## The round

- 60 minutes, usually 2 problems (about 30 minutes each), LeetCode easy to medium.
- Shared editor that runs code (HackerRank CodePair in most reports). The interviewer runs their own test cases.
- Judged on: approach explained first, working code, edge cases, time and space complexity, and how you handle the follow-up.
- Many questions come in two parts: a simple version, then a harder one (brackets in a formula, 3 values instead of 2, "find the minimum" instead of "check if possible"). Write Part 1 so it extends.
- No AI assistance.

## The first 5 minutes of every problem

1. Repeat the problem in your own words.
2. Ask: input size? empty input? duplicates? negatives? sorted? can I mutate the input? output order?
3. Walk one example by hand.
4. Say the brute force and its complexity, then the better approach and its complexity.
5. Get a nod, then code.

## Pattern map

| If you see | Think | Questions |
| --- | --- | --- |
| "any duplicate", "seen before", "pairs with sum" | `Set` / `Map` | 01, 05, 10, 12, 26 |
| values in `[1, n]`, O(1) space | index as pointer, Floyd, sign marking | 02 |
| few distinct values, in place | two or three pointers | 03 |
| intervals, overlap | sort by start (merge) or by end (keep most) | 04, 25 |
| "next greater / warmer / span" | monotonic stack | 09, 16 |
| nested brackets, formulas, decode | stack of saved state | 08, 22, 19 |
| longest substring with a condition | sliding window + last-seen map | 11 |
| subarray sum with negatives | prefix sum + count map | 12 |
| "minimum capacity / maximum minimum / D days" | binary search on the answer + greedy check | 15, 20 |
| sorted but rotated | binary search, find the sorted half | 23 |
| deadlines, choose order | sort + greedy, exchange argument | 06, 14, 28 |
| grid paths right/down | DP, rolled to one row | 07 |
| grid regions | BFS/DFS with explicit stack | 24 |
| long word problem, money | small helper functions, integer cents | 17 |
| API, pagination | async loop, check `res.ok`, validate JSON | 18 |

## JavaScript / TypeScript traps

- `arr.sort()` sorts as strings. Always `arr.sort((a, b) => a - b)`.
- `.sort()` mutates. Copy first (`[...arr]`) unless mutation is allowed.
- Counting: `map.set(x, (map.get(x) ?? 0) + 1)`.
- Midpoint: `Math.floor(lo + (hi - lo) / 2)`. Don't use `>> 1` on large numbers.
- Strings are immutable; build with an array and `join`, or slices.
- Deep recursion on big inputs can overflow; use an explicit stack.
- Money: work in integer cents. Half-up rounding: `Math.floor((x * 90 + 50) / 100)`.
- `for (const ch of s)` iterates characters; `s.charCodeAt(i) - 97` gives a letter index.
- 2-D array: `Array.from({ length: r }, () => new Array(c).fill(0))`, never `new Array(r).fill([])`.

## Before you say "done"

- Run it. Add one test of your own: empty, one element, all equal, duplicates, largest values.
- State time and space complexity.
- If time remains, offer the optimisation or the follow-up yourself.

## If you get stuck

- Say what you're thinking. Silence is worse than a slow idea.
- Code the brute force so something runs, then improve.
- Ask: "Would it help if I assume X?" Interviewers often hint.
