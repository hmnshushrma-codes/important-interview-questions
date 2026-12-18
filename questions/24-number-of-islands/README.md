# 24. Number of Islands

| | |
| --- | --- |
| Plan | Extra · 25 min time box |
| Source | Practice |
| Pattern | Grid BFS/DFS |
| Similar on LeetCode | [number-of-islands](https://leetcode.com/problems/number-of-islands/) |

## Problem

Count islands of `"1"` cells connected up/down/left/right.

| Input | Output |
| --- | --- |
| `[["1","1","0"],["1","0","0"],["0","0","1"]]` | `2` |
| `[["0"]]` | `0` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 24`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Scan; on each unvisited land cell, count++ and flood-fill it. Use an explicit stack in JS to avoid deep recursion.

</details>

## Follow-up the interviewer may ask

Do it without mutating the grid.

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
