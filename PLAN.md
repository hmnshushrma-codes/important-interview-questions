# 4-day plan · 3 hours a day

Each day is exactly 180 minutes. Every question has a hard time box: when it runs out, stop, note where you got stuck in its **My notes**, look at the hint, and move on. Redo blocks at the end of each day are for exactly those.

Day 1 is the recruiter's stated focus (duplicates and sorting). Days 2 to 4 are the patterns candidates actually reported, plus two full mocks.

## Mock rules (Days 2 and 4)

- Two problems, **two separate 30-minute timers**. Open only the README, never the hint.
- Per problem: **3 min** clarify (input size, empty input, duplicates, negatives) · **5 min** say the approach and its complexity out loud · **15 min** code · **5 min** run tests and add one of your own · **2 min** state final complexity.
- No AI, no autocomplete help, no Googling. Talk out loud as if someone is listening.
- Score each problem 0, 1 or 2 on: clarifying, working code, edge cases, complexity, communication (10 max). Write the score in the question's notes.

## Day 1 · Duplicates and sorting

- [ ] 15 min · Setup: clone, `node --version`, `npm test -- 01` (should fail), skim [CHEATSHEET.md](CHEATSHEET.md)
- [ ] 15 min · [01 Contains Duplicate](questions/01-contains-duplicate/README.md)
- [ ] 30 min · [02 Find the Duplicate Number](questions/02-find-the-duplicate-number/README.md)
- [ ] 25 min · [03 Sort 1s and 2s, then 1s, 2s and 3s](questions/03-sort-ones-twos-threes/README.md) (reported)
- [ ] 30 min · [04 Merge Intervals](questions/04-merge-intervals/README.md)
- [ ] 30 min · [05 Top K Frequent Elements](questions/05-top-k-frequent-elements/README.md)
- [ ] 35 min · Redo the slowest one from a blank file. Explain out loud: when a `Set` is enough, when you need a `Map` of counts, and when the value range allows O(1) space.

## Day 2 · Reported questions + Mock A

- [ ] 60 min · **Mock A**: [06 Aircraft Deadlines](questions/06-aircraft-deadlines/README.md) (30) then [07 Obstacle Grid](questions/07-obstacle-grid-paths/README.md) (30)
- [ ] 20 min · Review the mock: score it, read hints for anything unfinished, fix failing tests
- [ ] 35 min · [08 Formula Weight](questions/08-formula-weight/README.md). The most repeated question. Do Part 1, commit, then Part 2.
- [ ] 30 min · [09 Daily Temperatures](questions/09-daily-temperatures/README.md)
- [ ] 35 min · Redo the weaker mock answer from blank. If both went well, do [22 Decode String](questions/22-decode-string/README.md) (same stack skeleton as 08).

## Day 3 · Strings, hashing, binary search

- [ ] 25 min · [10 Group Anagrams](questions/10-group-anagrams/README.md) (do the O(n·k) key)
- [ ] 30 min · [11 Longest Substring Without Repeating](questions/11-longest-substring-without-repeating/README.md)
- [ ] 30 min · [12 Subarray Sum Equals K](questions/12-subarray-sum-equals-k/README.md)
- [ ] 15 min · [13 Reverse Words](questions/13-reverse-words/README.md) (then the no-`split` version)
- [ ] 15 min · [14 Can Place Flowers](questions/14-can-place-flowers/README.md)
- [ ] 30 min · [20 Magnetic Force](questions/20-magnetic-force/README.md): binary search on the answer, warm-up for tomorrow's mock
- [ ] 35 min · Redo the worst one of today from blank

## Day 4 · Mock B + practical problems + rehearsal

- [ ] 60 min · **Mock B**: [15 Print Chapters in D Days](questions/15-print-chapters-in-d-days/README.md) (30) then [16 Online Stock Span](questions/16-online-stock-span/README.md) (30)
- [ ] 15 min · Review and score the mock
- [ ] 30 min · [17 Hotel Discount Rules](questions/17-hotel-discount-rules/README.md): practise turning a long prompt into exact rules
- [ ] 30 min · [18 Hotel API Pagination](questions/18-hotel-api-pagination/README.md): async, `res.ok`, JSON validation
- [ ] 30 min · Redo [08 Formula Weight](questions/08-formula-weight/README.md) from blank in 20 minutes, both parts
- [ ] 15 min · Read [CHEATSHEET.md](CHEATSHEET.md). Set up for tomorrow: quiet room, charger, test the interview link, water.

## Spare time or travel

Pick by weakness. All have tests.

- Stack / parsing: [22 Decode String](questions/22-decode-string/README.md), [19 Backspace Compare](questions/19-backspace-string-compare/README.md)
- Two pointers: [21 3Sum](questions/21-three-sum/README.md) (reported)
- Binary search: [23 Rotated Array](questions/23-search-rotated-sorted-array/README.md)
- Arrays / hashing: [26 Degree of an Array](questions/26-degree-of-an-array/README.md) (reported), [27 Rank Transform](questions/27-rank-transform/README.md) (reported)
- Greedy / DP: [28 Jump Game I and II](questions/28-jump-game/README.md) (reported), [25 Non-overlapping Intervals](questions/25-non-overlapping-intervals/README.md)
- Grids: [24 Number of Islands](questions/24-number-of-islands/README.md)
