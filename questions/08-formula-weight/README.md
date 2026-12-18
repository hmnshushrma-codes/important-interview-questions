# 08. Molecular Formula Weight (with brackets)

| | |
| --- | --- |
| Plan | Day 2 · 35 min time box |
| Source | Reported (most repeated) ([report](https://leetcode.com/discuss/post/8292630/agoda-staff-software-engineer-interview-2o97g/)) |
| Pattern | Stack-based parsing |
| Similar on LeetCode | [number-of-atoms](https://leetcode.com/problems/number-of-atoms/) |

## Problem

Atomic weights for this exercise: `C = 12`, `H = 1`, `O = 8`.

**Part 1.** No brackets. Each atom may be followed by a count (default 1). Return the total weight. `CH4 -> 12 + 4*1 = 16`.

**Part 2 (always asked next).** Support nested parentheses; a count after `)` multiplies the whole group. Counts can be multi-digit.

| Input | Output |
| --- | --- |
| `CH4` | `16` |
| `H2O` | `10` |
| `C12H22O11` | `254` |
| `H(CH4)2` | `33` |
| `((CH4))` | `16` |
| `(CH3(CH2)2)2` | `86` |

Input is valid. This came up in at least four 2025-26 reports, across intern to Staff.

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 08`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Keep a running `total`. On `(` push it and reset to 0. On `)` read the count `k` and set `total = pushed + total * k`.

</details>

## Follow-up the interviewer may ask

How would you reject `H(CH4` or an unknown atom like `X`? What if atoms could be two letters (`Na`)?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
