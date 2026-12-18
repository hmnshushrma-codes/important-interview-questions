# 27. Rank Transform of an Array

| | |
| --- | --- |
| Plan | Extra · 15 min time box |
| Source | Reported ([report](https://www.codingkaro.in/jobs-internships/leetcode-interview-experience/Agoda)) |
| Pattern | Sort + map |
| Similar on LeetCode | [rank-transform-of-an-array](https://leetcode.com/problems/rank-transform-of-an-array/) |

## Problem

Replace each element with its rank: 1 for the smallest, equal values share a rank, ranks have no gaps.

| Input | Output |
| --- | --- |
| `[40,10,20,30]` | `[4,1,2,3]` |
| `[100,100,100]` | `[1,1,1]` |
| `[37,12,28,9,100,56,80,5,12]` | `[5,3,4,2,8,6,7,1,3]` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 27`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Sort the unique values, map value -> index + 1.

</details>

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
