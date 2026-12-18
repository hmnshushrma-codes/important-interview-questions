# 09. Daily Temperatures

| | |
| --- | --- |
| Plan | Day 2 · 30 min time box |
| Source | Practice |
| Pattern | Monotonic stack |
| Similar on LeetCode | [daily-temperatures](https://leetcode.com/problems/daily-temperatures/) |

## Problem

For each day, return how many days you wait for a strictly warmer temperature (0 if never).

| Input | Output |
| --- | --- |
| `[73,74,75,71,69,72,76,73]` | `[1,1,4,2,1,1,0,0]` |
| `[30,40,50,60]` | `[1,1,1,0]` |
| `[70,70,71]` | `[2,1,0]` |

Reports mention "nearest smaller/greater element" stack problems; this is the standard drill for it.

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 09`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Keep a stack of indices with decreasing temperatures. When today is warmer than the top, pop and fill its answer.

</details>

## Follow-up the interviewer may ask

Why is this O(n) even though there's a loop inside a loop?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
