# 10. Group Anagrams

| | |
| --- | --- |
| Plan | Day 3 · 25 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/8419900/agoda-interview-experience-software-engi-c5on/)) |
| Pattern | Hash map with a canonical key |
| Similar on LeetCode | [group-anagrams](https://leetcode.com/problems/group-anagrams/) |

## Problem

Group the strings that are anagrams of each other. Groups and words within groups can be in any order. Strings are lowercase `a-z`.

| Input | Output (any order) |
| --- | --- |
| `["eat","tea","tan","ate","nat","bat"]` | `[["bat"],["nat","tan"],["ate","eat","tea"]]` |
| `[""]` | `[[""]]` |
| `["a"]` | `[["a"]]` |

In the reported interview, sorting each word (O(n k log k)) was accepted first, then the interviewer asked for **O(n k)**.

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 10`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

O(n k): build the key from 26 letter counts, joined with a separator (`'#'`) so `1,11` and `11,1` differ.

</details>

## Follow-up the interviewer may ask

Why do you need a separator between counts?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
