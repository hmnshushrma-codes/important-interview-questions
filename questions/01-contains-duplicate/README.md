# 01. Contains Duplicate

| | |
| --- | --- |
| Plan | Day 1 · 15 min time box |
| Source | Practice |
| Pattern | Hash set |
| Similar on LeetCode | [contains-duplicate](https://leetcode.com/problems/contains-duplicate/) |

## Problem

Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every element is distinct.

| Input | Output |
| --- | --- |
| `[1,2,3,1]` | `true` |
| `[1,2,3,4]` | `false` |
| `[0,2,0]` | `true` |
| `[]` | `false` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 01`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Keep a `Set` of values you have already seen. Check before you add.

</details>

## Follow-up the interviewer may ask

Return every repeated value once, in the order it first repeats.

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
