# 25. Non-overlapping Intervals

| | |
| --- | --- |
| Plan | Extra · 25 min time box |
| Source | Practice |
| Pattern | Greedy by end time |
| Similar on LeetCode | [non-overlapping-intervals](https://leetcode.com/problems/non-overlapping-intervals/) |

## Problem

Return the minimum number of intervals to remove so the rest don't overlap. Touching (`[1,2]`, `[2,3]`) is fine.

| Input | Output |
| --- | --- |
| `[[1,2],[2,3],[3,4],[1,3]]` | `1` |
| `[[1,2],[1,2],[1,2]]` | `2` |
| `[[1,2],[2,3]]` | `0` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 25`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Sort by end. Keep an interval if it starts at or after the last kept end.

</details>

## Follow-up the interviewer may ask

Why does sorting by start time fail here?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
