# 04. Merge Intervals

| | |
| --- | --- |
| Plan | Day 1 · 30 min time box |
| Source | Practice |
| Pattern | Sort + sweep |
| Similar on LeetCode | [merge-intervals](https://leetcode.com/problems/merge-intervals/) |

## Problem

Given closed intervals `[start, end]`, merge all overlapping ones and return the result sorted by start. Touching intervals (`[1,4]` and `[4,5]`) overlap.

| Input | Output |
| --- | --- |
| `[[1,3],[2,6],[8,10],[15,18]]` | `[[1,6],[8,10],[15,18]]` |
| `[[1,4],[4,5],[9,10]]` | `[[1,5],[9,10]]` |
| `[[1,10],[2,3]]` | `[[1,10]]` |
| `[[8,10],[1,3]]` | `[[1,3],[8,10]]` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 04`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Sort by start. Extend the last merged interval while the next start is at most its end; keep the max end.

</details>

## Follow-up the interviewer may ask

Hotel stays where check-out day is free (half-open `[in, out)`): what single comparison changes?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
