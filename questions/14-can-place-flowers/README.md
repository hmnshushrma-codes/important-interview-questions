# 14. Can Place Flowers

| | |
| --- | --- |
| Plan | Day 3 · 15 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/8605740/agoda-sde-2-sse-bangkok-offer-by-anonymo-yeaj/)) |
| Pattern | Greedy |
| Similar on LeetCode | [can-place-flowers](https://leetcode.com/problems/can-place-flowers/) |

## Problem

`flowerbed` has `0` (empty) and `1` (planted). No two flowers may be adjacent. Can you plant `n` new flowers?

| Input | Output |
| --- | --- |
| `[1,0,0,0,1], n = 1` | `true` |
| `[1,0,0,0,1], n = 2` | `false` |
| `[0], n = 1` | `true` |
| `[0,0,1,0,0], n = 2` | `true` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 14`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Left to right: plant at `i` when `i` and both neighbours (treat out-of-range as empty) are empty. Stop early once you've planted `n`.

</details>

## Follow-up the interviewer may ask

Can you do it without mutating the input?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
