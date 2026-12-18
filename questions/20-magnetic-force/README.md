# 20. Magnetic Force Between Two Balls (maximize the minimum)

| | |
| --- | --- |
| Plan | Extra · 30 min time box |
| Source | Reported pattern ([report](https://leetcode.com/discuss/interview-experience/6859065)) |
| Pattern | Binary search on the answer |
| Similar on LeetCode | [magnetic-force-between-two-balls](https://leetcode.com/problems/magnetic-force-between-two-balls/) |

## Problem

Place `m` balls at the given `position`s so the **minimum** distance between any two is as large as possible. Return that distance.

| Input | Output |
| --- | --- |
| `position = [1,2,3,4,7], m = 3` | `3` |
| `position = [5,4,3,2,1,1000000000], m = 2` | `999999999` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 20`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Sort. Binary search the gap `g`; greedily place a ball whenever the distance from the last ball is at least `g`.

</details>

## Follow-up the interviewer may ask

Why: if gap g works, every smaller gap works?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
