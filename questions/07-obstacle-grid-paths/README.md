# 07. Count Paths in a Grid with Obstacles

| | |
| --- | --- |
| Plan | Day 2 · 30 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/5823525/agoda-full-stack-engineer-interview-expe-ls6b/)) |
| Pattern | 2-D DP (rolled to 1-D) |
| Similar on LeetCode | [unique-paths-ii](https://leetcode.com/problems/unique-paths-ii/) |

## Problem

`grid[r][c]` is `1` for a blocked cell and `0` for open. Count paths from top-left to bottom-right moving only **right** or **down**. Return `0` for an empty grid or if start/end is blocked.

| Input | Output |
| --- | --- |
| `[[0,0,0],[0,1,0],[0,0,0]]` | `2` |
| `[[0,1],[0,0]]` | `1` |
| `[[1]]` | `0` |
| `[[0]]` | `1` |

Part of **Mock A** (with 06).

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 07`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

`paths[c]` holds paths reaching the current row's column `c`. For each cell: blocked -> 0, else `paths[c] += paths[c-1]`.

</details>

## Follow-up the interviewer may ask

Reduce space from O(rows x cols) to O(cols). Then: what if moves could also go diagonally down-right?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
