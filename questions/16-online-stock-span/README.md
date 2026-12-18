# 16. Online Stock Span

| | |
| --- | --- |
| Plan | Day 4 · 30 min time box |
| Source | Practice |
| Pattern | Monotonic stack (streaming) |
| Similar on LeetCode | [online-stock-span](https://leetcode.com/problems/online-stock-span/) |

## Problem

Implement `StockSpanner`. `next(price)` returns how many consecutive days, ending today, had a price **at most** today's price.

| Prices fed in order | Returned spans |
| --- | --- |
| `100, 80, 60, 70, 60, 75, 85` | `1, 1, 1, 2, 1, 4, 6` |
| `5, 5, 5` | `1, 2, 3` |

Part of **Mock B** (with 15).

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 16`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Stack of `[price, span]`. Pop while top price <= today, adding their spans to today's span.

</details>

## Follow-up the interviewer may ask

Why is each call amortized O(1)?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
