// Reference answer. O(rows x cols) time, O(cols) space.
export function uniquePathsWithObstacles(grid: number[][]): number {
  if (grid.length === 0 || grid[0].length === 0) return 0;
  const cols = grid[0].length;
  const paths = new Array<number>(cols).fill(0);
  paths[0] = 1;
  for (const row of grid) {
    for (let c = 0; c < cols; c++) {
      if (row[c] === 1) paths[c] = 0;
      else if (c > 0) paths[c] += paths[c - 1];
    }
  }
  return paths[cols - 1];
}
