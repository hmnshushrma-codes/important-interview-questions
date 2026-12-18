// Reference answer. O(n log n) time, O(n) space.
export function eliminateMaximum(distance: number[], speed: number[]): number {
  const deadlines = distance.map((d, i) => Math.ceil(d / speed[i]));
  deadlines.sort((a, b) => a - b);
  for (let minute = 0; minute < deadlines.length; minute++) {
    if (deadlines[minute] <= minute) return minute;
  }
  return deadlines.length;
}
