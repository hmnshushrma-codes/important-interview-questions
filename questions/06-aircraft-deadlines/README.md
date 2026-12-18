# 06. Aircraft Deadlines (stop planes before they land)

| | |
| --- | --- |
| Plan | Day 2 · 30 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/interview-experience/7274226)) |
| Pattern | Greedy + sort by deadline |
| Similar on LeetCode | [eliminate-maximum-number-of-monsters](https://leetcode.com/problems/eliminate-maximum-number-of-monsters/) |

## Problem

`distance[i]` and `speed[i]` describe plane `i` approaching the runway (positive integers). You can shoot down one plane at minute 0, then one more each minute. If any plane lands at or before the moment you would fire, the game ends and that shot does not happen. Return the maximum number of planes you can destroy.

| Input | Output |
| --- | --- |
| `distance = [1,3,4], speed = [1,1,1]` | `3` |
| `distance = [1,1,2,3], speed = [1,1,1,1]` | `1` |
| `distance = [3,2,4], speed = [5,3,2]` | `1` |

This is LeetCode 1921 with planes instead of monsters. Part of **Mock A** (do with 07 in 60 minutes).

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 06`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Each plane's deadline is `ceil(distance / speed)`. Sort the deadlines. At minute `i` you need `deadline[i] > i`.

</details>

## Follow-up the interviewer may ask

Prove (by exchange argument) why shooting the earliest deadline first is optimal.

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
