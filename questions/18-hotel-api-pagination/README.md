# 18. Cheapest Hotel from a Paginated API

| | |
| --- | --- |
| Plan | Day 4 · 30 min time box |
| Source | Practice (modelled on reported API tasks) ([report](https://leetcode.com/discuss/interview-experience/6859065)) |
| Pattern | async/await, pagination, validation |
| Similar on LeetCode | No direct equivalent |

## Problem

`fetchPage(page)` returns a fetch-style response for page `page` (pages start at **1**). Its JSON is:

```json
{ "data": [{ "id": 3, "city": "Delhi", "price": 4200 }], "total_pages": 2 }
```

Return the cheapest hotel in `city` across **all** pages (ties -> smaller `id`), or `null` if none.

- If a response has `ok === false`, throw an `Error` that mentions the status code.
- If the JSON is not the expected shape, throw an `Error`.
- Read `total_pages` from page 1.

Some backend rounds swap a DSA question for "call an endpoint and parse the JSON". This drill covers that.

## Your workflow

1. Write your code in [`solution.ts`](./solution.ts). Keep the function names and signatures.
2. Run the tests: `npm test -- 18`
3. Fill in **My notes** below before moving on.

<details>
<summary>Hint (open only if stuck for 10+ minutes)</summary>

Loop `page = 1..totalPages`, `await` each call, check `res.ok`, `await res.json()`, validate `Array.isArray(body.data)`.

</details>

## Follow-up the interviewer may ask

Fetch pages 2..N in parallel with `Promise.all`. What happens to error handling? How would you limit to 3 requests at a time?

## My notes

- Approach:
- Time / space:
- Mistakes I made:
- Time taken:
