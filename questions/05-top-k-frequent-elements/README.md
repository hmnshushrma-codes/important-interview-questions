# 05. Top K Frequent Elements

| | |
| --- | --- |
| Plan | Day 1 · 30 min time box |
| Source | Practice |
| Pattern | Hash map + bucket sort |
| Similar on LeetCode | [top-k-frequent-elements](https://leetcode.com/problems/top-k-frequent-elements/) |

## Problem

Return the `k` most frequent values in `nums`, in any order. The answer is unique.

| Input | Output |
| --- | --- |
| `nums = [1,1,1,2,2,3], k = 2` | `[1,2]` |
| `nums = [-1], k = 1` | `[-1]` |
| `nums = [4,4,4,5,5,6,6,6,6], k = 2` | `[6,4]` |

Aim for better than O(n log n).

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 05`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Count with a `Map`. Then put each value in `buckets[count]` and walk buckets from high to low.

</details>

## Follow-up the interviewer may ask

Compare bucket sort with a size-k min-heap. When would you prefer the heap?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
