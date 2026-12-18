# 28. Jump Game I and II

| | |
| --- | --- |
| Plan | Extra · 25 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/7565801/agoda-sse-bangkok-interview-experience-b-fq2r)) |
| Pattern | Greedy reach |
| Similar on LeetCode | [jump-game](https://leetcode.com/problems/jump-game/) |

## Problem

`nums[i]` is the max jump length from index `i`.

**Part 1.** Can you reach the last index?
**Part 2.** Minimum jumps to reach the last index (it is always reachable in Part 2). See [LeetCode 45](https://leetcode.com/problems/jump-game-ii/).

| Call | Output |
| --- | --- |
| `canJump([2,3,1,1,4])` | `true` |
| `canJump([3,2,1,0,4])` | `false` |
| `minJumps([2,3,1,1,4])` | `2` |
| `minJumps([2,3,0,1,4])` | `2` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 28`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Part 1: track the farthest reachable index. Part 2: BFS by levels: `[start, end]` window, next window ends at the farthest reach.

</details>

## Follow-up the interviewer may ask

Write the DP version too, and say why greedy is better.

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
