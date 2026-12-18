# 15. Print Chapters in D Days (feasibility, then minimum limit)

| | |
| --- | --- |
| Plan | Day 4 · 30 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/8292628/agoda-senior-software-engineer-interview-zunj/)) |
| Pattern | Binary search on the answer |
| Similar on LeetCode | [capacity-to-ship-packages-within-d-days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) |

## Problem

`pages[i]` is the page count of chapter `i`. Chapters are printed **in order** and a chapter can't be split across days.

**Part 1.** Given a daily page `limit` and `days`, can every chapter be printed within `days` days?

**Part 2.** Given `days`, return the **smallest** daily limit that works.

| Call | Output |
| --- | --- |
| `canFinish([100,200,300,400], 500, 3)` | `true` |
| `canFinish([100,200,300,400], 300, 3)` | `false` (one chapter is 400) |
| `minDailyLimit([100,200,300,400], 3)` | `400` |
| `minDailyLimit([3,2,2,4,1,4], 3)` | `6` |

Part of **Mock B** (with 16). Note: one write-up quoted 500 for the third row, but 400 already fits in 3 days (`[100,200] [300] [400]`), so 400 is correct.

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 15`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Part 1 is a greedy pass. Part 2: binary search between `max(pages)` and `sum(pages)` using Part 1 as the check.

</details>

## Follow-up the interviewer may ask

Why is the search space monotonic? Name two other problems with the same shape (Koko Eating Bananas, Split Array Largest Sum).

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
