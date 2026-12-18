# 13. Reverse Words in a String

| | |
| --- | --- |
| Plan | Day 3 · 15 min time box |
| Source | Reported ([report](https://leetcode.com/discuss/post/8605740/agoda-sde-2-sse-bangkok-offer-by-anonymo-yeaj/)) |
| Pattern | String manipulation / two pointers |
| Similar on LeetCode | [reverse-words-in-a-string](https://leetcode.com/problems/reverse-words-in-a-string/) |

## Problem

Reverse the order of words. Words are separated by one or more spaces. Output has single spaces and no leading/trailing spaces. Punctuation stays attached to its word.

| Input | Output |
| --- | --- |
| `"the sky is blue"` | `"blue is sky the"` |
| `"  hello world  "` | `"world hello"` |
| `"a good   example"` | `"example good a"` |
| `"Hello world:)"` | `"world:) Hello"` |

Reported in a Nov 2026 round from a candidate applying from India.

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 13`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Quick: `split`, filter empties, `reverse`, `join`. Then be ready to do it without `split` by scanning from the end.

</details>

## Follow-up the interviewer may ask

Do it with O(1) extra space on a char array: reverse the whole array, then reverse each word.

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
