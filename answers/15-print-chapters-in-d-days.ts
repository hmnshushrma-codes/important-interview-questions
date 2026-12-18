// Reference answer. Part 1 O(n). Part 2 O(n log(sum)).
export function canFinish(pages: number[], limit: number, days: number): boolean {
  let used = 1;
  let today = 0;
  for (const p of pages) {
    if (p > limit) return false;
    if (today + p > limit) {
      used++;
      today = 0;
    }
    today += p;
  }
  return used <= days;
}

export function minDailyLimit(pages: number[], days: number): number {
  let low = Math.max(...pages);
  let high = pages.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor(low + (high - low) / 2);
    if (canFinish(pages, mid, days)) high = mid;
    else low = mid + 1;
  }
  return low;
}
