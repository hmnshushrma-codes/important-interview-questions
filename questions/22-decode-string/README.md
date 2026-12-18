# 22. Decode String

| | |
| --- | --- |
| Plan | Extra · 30 min time box |
| Source | Practice |
| Pattern | Stack-based parsing |
| Similar on LeetCode | [decode-string](https://leetcode.com/problems/decode-string/) |

## Problem

Decode `k[encoded]` (repeat `encoded` `k` times). Brackets nest. `k` can be multi-digit.

| Input | Output |
| --- | --- |
| `"3[a]2[bc]"` | `"aaabcbc"` |
| `"3[a2[c]]"` | `"accaccacc"` |
| `"2[abc]3[cd]ef"` | `"abcabccdcdcdef"` |

Same skeleton as 08 Formula Weight: a good second rep of that pattern.

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 22`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

On `[` push `(currentString, k)` and reset. On `]` pop and set `current = prev + current.repeat(k)`.

</details>

## Follow-up the interviewer may ask

Why does the time complexity depend on the output length?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
