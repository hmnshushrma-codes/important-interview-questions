# 17. Hotel Stay Discount (long word problem)

| | |
| --- | --- |
| Plan | Day 4 · 30 min time box |
| Source | Practice (modelled on a reported discount question) ([report](https://leetcode.com/discuss/post/8287736/agoda-fe-staff-engineer-interview-proces-524s/)) |
| Pattern | Careful modelling, integer money |
| Similar on LeetCode | No direct equivalent |

## Problem

A stay is a list of nights, each `{ priceCents, eligible }`. Rules:

1. If the stay has **at least 3 nights**, every `eligible` night gets **10% off**.
2. Round each discounted night to the nearest cent, **half up** (94.5 -> 95).
3. Return the total in integer cents.

| Stay | Output |
| --- | --- |
| 2 nights of 105, both eligible | `210` (fewer than 3 nights) |
| 3 nights of 105, one eligible | `305` (105 + 105 + 95) |
| 3 nights of 1000, all eligible | `2700` |
| empty | `0` |

Reported rounds included a "best discount from promo codes" problem described as long rather than hard. Practise turning a wordy prompt into exact rules, and ask about rule stacking before you code.

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 17`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Avoid floats: discounted = `Math.floor((price * 90 + 50) / 100)` gives half-up rounding in integers.

</details>

## Follow-up the interviewer may ask

Add a second rule: 'every 7th night free', which stacks after the 10%. What questions do you ask first?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
