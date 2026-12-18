# 19. Backspace String Compare

| | |
| --- | --- |
| Plan | Extra · 20 min time box |
| Source | Practice |
| Pattern | Stack, then two pointers |
| Similar on LeetCode | [backspace-string-compare](https://leetcode.com/problems/backspace-string-compare/) |

## Problem

`#` is a backspace. Return whether `s` and `t` are equal after typing both.

| Input | Output |
| --- | --- |
| `"ab#c", "ad#c"` | `true` |
| `"ab##", "c#d#"` | `true` |
| `"a#c", "b"` | `false` |
| `"##a#b", "b"` | `true` |

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 19`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Easy: build each with a stack. O(1) space: walk both from the end, skipping characters with a backspace counter.

</details>

## Follow-up the interviewer may ask

Do the O(1) space version.

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
