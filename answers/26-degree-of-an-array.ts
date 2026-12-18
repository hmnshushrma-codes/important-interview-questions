// Reference answer. O(n).
export function findShortestSubArray(nums: number[]): number {
  const info = new Map<number, { count: number; first: number; last: number }>();
  nums.forEach((n, i) => {
    const e = info.get(n);
    if (e) { e.count++; e.last = i; }
    else info.set(n, { count: 1, first: i, last: i });
  });
  let degree = 0;
  let best = 0;
  for (const { count, first, last } of info.values()) {
    const len = last - first + 1;
    if (count > degree || (count === degree && len < best)) { degree = count; best = len; }
  }
  return best;
}
