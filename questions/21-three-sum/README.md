# 21. 3Sum

| | |
| --- | --- |
| Plan | Extra · 30 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/7095261/agoda-bangkok-interview-experience-senio-9wtg/)) |
| Pattern | Sort + two pointers |
| Similar on LeetCode | [3sum](https://leetcode.com/problems/3sum/) |

## Problem

Return all unique triplets that sum to 0.

| Input | Output (any order) |
| --- | --- |
| `[-1,0,1,2,-1,-4]` | `[[-1,-1,2],[-1,0,1]]` |
| `[0,1,1]` | `[]` |
| `[0,0,0,0]` | `[[0,0,0]]` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 21`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Sort. Fix `i`, two pointers on the rest. Skip equal values for `i` and after each match.

</details>

## Follow-up the interviewer may ask

What changes for 3Sum Closest?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
