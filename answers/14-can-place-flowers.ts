// Reference answer. O(n) time, O(1) space, input untouched.
export function canPlaceFlowers(flowerbed: number[], n: number): boolean {
  let planted = 0;
  let prevPlanted = false;
  for (let i = 0; i < flowerbed.length && planted < n; i++) {
    const here = flowerbed[i] === 1;
    const next = i + 1 < flowerbed.length && flowerbed[i + 1] === 1;
    if (!here && !prevPlanted && !next) {
      planted++;
      prevPlanted = true;
    } else {
      prevPlanted = here;
    }
  }
  return planted >= n;
}
