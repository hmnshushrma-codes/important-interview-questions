// Reference answer. O(n log n + n log D).
export function maxDistance(position: number[], m: number): number {
  const p = [...position].sort((a, b) => a - b);
  const fits = (gap: number): boolean => {
    let count = 1;
    let last = p[0];
    for (let i = 1; i < p.length; i++) {
      if (p[i] - last >= gap) { count++; last = p[i]; }
    }
    return count >= m;
  };
  let low = 1;
  let high = p[p.length - 1] - p[0];
  while (low < high) {
    const mid = Math.floor(low + (high - low + 1) / 2);
    if (fits(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}
