# 12. Subarray Sum Equals K

| | |
| --- | --- |
| Plan | Day 3 · 30 min time box |
| Source | Practice |
| Pattern | Prefix sums + hash map |
| Similar on LeetCode | [subarray-sum-equals-k](https://leetcode.com/problems/subarray-sum-equals-k/) |

## Problem

Count contiguous subarrays whose sum is `k`. Numbers can be negative.

| Input | Output |
| --- | --- |
| `nums = [1,1,1], k = 2` | `2` |
| `nums = [1,2,3], k = 3` | `2` |
| `nums = [1,-1,0], k = 0` | `3` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 12`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Running prefix sum `s`. Every earlier prefix equal to `s - k` ends a valid subarray here. Seed the map with `{0: 1}`.

</details>

## Follow-up the interviewer may ask

Why does a sliding window fail once negatives are allowed?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
