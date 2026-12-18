// Reference answer. O(n log n).
export function arrayRankTransform(arr: number[]): number[] {
  const unique = [...new Set(arr)].sort((a, b) => a - b);
  const rank = new Map(unique.map((v, i) => [v, i + 1]));
  return arr.map((v) => rank.get(v)!);
}
