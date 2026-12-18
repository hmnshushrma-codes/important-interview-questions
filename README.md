# Important Interview Questions

A 4-day, 3-hours-a-day drill for a 60-minute live coding round: two problems, about 30 minutes each, code that must run, and a complexity explanation. Every question has a statement, a file for your solution, and tests you run locally. Works offline once cloned.

## Setup (once)

You need **Node.js 22.6 or newer** (22.18+ or 23.6+ recommended). Nothing else to install: tests use Node's built-in runner and run TypeScript directly.

```bash
git clone <this repo>
cd important-interview-questions
node --version        # must be >= 22.6
npm test -- 01        # runs question 01; it fails until you solve it
```

Optional, for editor autocomplete in VS Code: `npm install` (adds TypeScript and Node types).

Prefer plain JavaScript? Delete the type annotations in `solution.ts`; Node still runs it.

## Daily loop

1. Open [PLAN.md](PLAN.md) and do the next block. Tick boxes as you go.
2. Read the question's `README.md`, set a timer, write code in its `solution.ts`.
3. `npm test -- 08` runs one question. `npm test -- 06 07` runs two. `npm test` runs everything.
4. Stuck for 10+ minutes? Open the hint in the README. Still stuck? Compare with `answers/`.
5. Commit after each question: `git add -A && git commit -m "solve 08" && git push`.

`npm run check` runs every test against the reference answers, to prove the tests are right.

Read [CHEATSHEET.md](CHEATSHEET.md) the night before and on the morning of the interview.

## Questions

**Reported** = candidates say they were asked this (or a close variant) in a first live coding round in 2024-26. **Practice** = picked to cover the same patterns. Times are the time box for that question.

| # | Problem | Plan | Min | Source | Pattern | LeetCode |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | [Contains Duplicate](questions/01-contains-duplicate/README.md) | Day 1 | 15 | Practice | Hash set | [LC](https://leetcode.com/problems/contains-duplicate/) |
| 02 | [Find the Duplicate Number](questions/02-find-the-duplicate-number/README.md) | Day 1 | 30 | Practice | Floyd cycle detection | [LC](https://leetcode.com/problems/find-the-duplicate-number/) |
| 03 | [In-place Sort of 1s and 2s, then 1s, 2s and 3s](questions/03-sort-ones-twos-threes/README.md) | Day 1 | 25 | Reported | Two pointers / Dutch national flag | [LC](https://leetcode.com/problems/sort-colors/) |
| 04 | [Merge Intervals](questions/04-merge-intervals/README.md) | Day 1 | 30 | Practice | Sort + sweep | [LC](https://leetcode.com/problems/merge-intervals/) |
| 05 | [Top K Frequent Elements](questions/05-top-k-frequent-elements/README.md) | Day 1 | 30 | Practice | Hash map + bucket sort | [LC](https://leetcode.com/problems/top-k-frequent-elements/) |
| 06 | [Aircraft Deadlines (stop planes before they land)](questions/06-aircraft-deadlines/README.md) | Day 2 | 30 | Reported | Greedy + sort by deadline | [LC](https://leetcode.com/problems/eliminate-maximum-number-of-monsters/) |
| 07 | [Count Paths in a Grid with Obstacles](questions/07-obstacle-grid-paths/README.md) | Day 2 | 30 | Reported | 2-D DP (rolled to 1-D) | [LC](https://leetcode.com/problems/unique-paths-ii/) |
| 08 | [Molecular Formula Weight (with brackets)](questions/08-formula-weight/README.md) | Day 2 | 35 | Reported (most repeated) | Stack-based parsing | [LC](https://leetcode.com/problems/number-of-atoms/) |
| 09 | [Daily Temperatures](questions/09-daily-temperatures/README.md) | Day 2 | 30 | Practice | Monotonic stack | [LC](https://leetcode.com/problems/daily-temperatures/) |
| 10 | [Group Anagrams](questions/10-group-anagrams/README.md) | Day 3 | 25 | Reported | Hash map with a canonical key | [LC](https://leetcode.com/problems/group-anagrams/) |
| 11 | [Longest Substring Without Repeating Characters](questions/11-longest-substring-without-repeating/README.md) | Day 3 | 30 | Reported | Sliding window | [LC](https://leetcode.com/problems/longest-substring-without-repeating-characters/) |
| 12 | [Subarray Sum Equals K](questions/12-subarray-sum-equals-k/README.md) | Day 3 | 30 | Practice | Prefix sums + hash map | [LC](https://leetcode.com/problems/subarray-sum-equals-k/) |
| 13 | [Reverse Words in a String](questions/13-reverse-words/README.md) | Day 3 | 15 | Reported | String manipulation / two pointers | [LC](https://leetcode.com/problems/reverse-words-in-a-string/) |
| 14 | [Can Place Flowers](questions/14-can-place-flowers/README.md) | Day 3 | 15 | Reported | Greedy | [LC](https://leetcode.com/problems/can-place-flowers/) |
| 15 | [Print Chapters in D Days (feasibility, then minimum limit)](questions/15-print-chapters-in-d-days/README.md) | Day 4 | 30 | Reported | Binary search on the answer | [LC](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) |
| 16 | [Online Stock Span](questions/16-online-stock-span/README.md) | Day 4 | 30 | Practice | Monotonic stack (streaming) | [LC](https://leetcode.com/problems/online-stock-span/) |
| 17 | [Hotel Stay Discount (long word problem)](questions/17-hotel-discount-rules/README.md) | Day 4 | 30 | Practice (modelled on a reported discount question) | Careful modelling, integer money |  |
| 18 | [Cheapest Hotel from a Paginated API](questions/18-hotel-api-pagination/README.md) | Day 4 | 30 | Practice (modelled on reported API tasks) | async/await, pagination, validation |  |
| 19 | [Backspace String Compare](questions/19-backspace-string-compare/README.md) | Extra | 20 | Practice | Stack, then two pointers | [LC](https://leetcode.com/problems/backspace-string-compare/) |
| 20 | [Magnetic Force Between Two Balls (maximize the minimum)](questions/20-magnetic-force/README.md) | Extra | 30 | Reported pattern | Binary search on the answer | [LC](https://leetcode.com/problems/magnetic-force-between-two-balls/) |
| 21 | [3Sum](questions/21-three-sum/README.md) | Extra | 30 | Reported | Sort + two pointers | [LC](https://leetcode.com/problems/3sum/) |
| 22 | [Decode String](questions/22-decode-string/README.md) | Extra | 30 | Practice | Stack-based parsing | [LC](https://leetcode.com/problems/decode-string/) |
| 23 | [Search in Rotated Sorted Array](questions/23-search-rotated-sorted-array/README.md) | Extra | 25 | Reported pattern | Binary search | [LC](https://leetcode.com/problems/search-in-rotated-sorted-array/) |
| 24 | [Number of Islands](questions/24-number-of-islands/README.md) | Extra | 25 | Practice | Grid BFS/DFS | [LC](https://leetcode.com/problems/number-of-islands/) |
| 25 | [Non-overlapping Intervals](questions/25-non-overlapping-intervals/README.md) | Extra | 25 | Practice | Greedy by end time | [LC](https://leetcode.com/problems/non-overlapping-intervals/) |
| 26 | [Degree of an Array](questions/26-degree-of-an-array/README.md) | Extra | 20 | Reported | Hash map (count, first, last) | [LC](https://leetcode.com/problems/degree-of-an-array/) |
| 27 | [Rank Transform of an Array](questions/27-rank-transform/README.md) | Extra | 15 | Reported | Sort + map | [LC](https://leetcode.com/problems/rank-transform-of-an-array/) |
| 28 | [Jump Game I and II](questions/28-jump-game/README.md) | Extra | 25 | Reported | Greedy reach | [LC](https://leetcode.com/problems/jump-game/) |

## Layout

```
questions/NN-name/README.md          problem, examples, hint, follow-up, your notes
questions/NN-name/solution.ts        your code goes here
questions/NN-name/solution.test.ts   tests (don't edit unless adding cases)
answers/NN-name.ts                   reference answers (try first!)
scripts/test.mjs                     test runner
```
