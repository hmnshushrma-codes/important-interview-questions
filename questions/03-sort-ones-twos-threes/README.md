# 03. In-place Sort of 1s and 2s, then 1s, 2s and 3s

| | |
| --- | --- |
| Plan | Day 1 · 25 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/8576144/agoda-interview-experience-ic5-backend-l-74o4/)) |
| Pattern | Two pointers / Dutch national flag |
| Similar on LeetCode | [sort-colors](https://leetcode.com/problems/sort-colors/) |

## Problem

**Part 1.** `values` contains only `1` and `2`. Sort it **in place** using O(1) extra space.

**Part 2 (follow-up asked in the interview).** Now `values` may contain `1`, `2` and `3`. Sort it in place, in **one pass**, O(1) extra space.

| Input | Output |
| --- | --- |
| `[2,1,2,1]` | `[1,1,2,2]` |
| `[3,1,2,3,1]` | `[1,1,2,3,3]` |
| `[]` | `[]` |

Do not use `.sort()`. Do not count and rewrite for Part 2 (the interviewer will ask for one pass).

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 03`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Part 2: keep three regions with pointers `low`, `current`, `high`. When you swap a 3 to the right, do not advance `current`: the value you swapped in is still unknown.

</details>

## Follow-up the interviewer may ask

Explain the invariant: what is true of each region after every step?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
