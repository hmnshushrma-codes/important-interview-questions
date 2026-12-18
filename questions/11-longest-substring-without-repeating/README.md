# 11. Longest Substring Without Repeating Characters

| | |
| --- | --- |
| Plan | Day 3 · 30 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/7095261/agoda-bangkok-interview-experience-senio-9wtg/)) |
| Pattern | Sliding window |
| Similar on LeetCode | [longest-substring-without-repeating-characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) |

## Problem

Return the length of the longest substring with all distinct characters.

| Input | Output |
| --- | --- |
| `"abcabcbb"` | `3` |
| `"bbbbb"` | `1` |
| `"pwwkew"` | `3` |
| `"abba"` | `2` |
| `""` | `0` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 11`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Store each character's last index. On a repeat, move `left` to `max(left, last + 1)`. The `max` is what `abba` tests.

</details>

## Follow-up the interviewer may ask

Return the substring itself, earliest one on ties.

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
