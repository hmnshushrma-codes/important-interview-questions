# 02. Find the Duplicate Number

| | |
| --- | --- |
| Plan | Day 1 · 30 min time box |
| Source | Practice |
| Pattern | Floyd cycle detection |
| Similar on LeetCode | [find-the-duplicate-number](https://leetcode.com/problems/find-the-duplicate-number/) |

## Problem

`nums` has `n + 1` integers, each in the range `[1, n]`. Exactly one value is repeated (possibly many times). Return it **without modifying the array** and using **O(1) extra space**.

| Input | Output |
| --- | --- |
| `[1,3,4,2,2]` | `2` |
| `[3,1,3,4,2]` | `3` |
| `[2,2,2,2,2]` | `2` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 02`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Treat index `i` as a node pointing to `nums[i]`. Start at index 0. The duplicate is where the cycle begins (Floyd: slow/fast meet, then reset one pointer to the start and move both one step).

</details>

## Follow-up the interviewer may ask

Which constraint makes the O(1)-space trick work? What if values could be 0?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
