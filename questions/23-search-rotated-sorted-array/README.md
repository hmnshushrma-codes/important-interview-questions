# 23. Search in Rotated Sorted Array

| | |
| --- | --- |
| Plan | Extra · 25 min time box |
| Source | Reported pattern |
| Pattern | Binary search |
| Similar on LeetCode | [search-in-rotated-sorted-array](https://leetcode.com/problems/search-in-rotated-sorted-array/) |

## Problem

A sorted array of distinct values was rotated. Return the index of `target`, or `-1`. O(log n).

| Input | Output |
| --- | --- |
| `[4,5,6,7,0,1,2], 0` | `4` |
| `[4,5,6,7,0,1,2], 3` | `-1` |
| `[1], 0` | `-1` |

Reports also mention "find the pivot" ([LeetCode 153](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)).

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 23`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

One half around `mid` is always sorted. Check whether `target` lies inside that half.

</details>

## Follow-up the interviewer may ask

Return the pivot (index of the minimum) instead.

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
