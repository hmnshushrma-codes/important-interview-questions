// Reference answer. O(n) time, O(1) space. Before `low` = 1s, `low..current-1` = 2s, after `high` = 3s.
export function sortTwoValues(values: number[]): void {
  let write = 0;
  for (let i = 0; i < values.length; i++) {
    if (values[i] === 1) {
      [values[write], values[i]] = [values[i], values[write]];
      write++;
    }
  }
}

export function sortThreeValues(values: number[]): void {
  let low = 0;
  let current = 0;
  let high = values.length - 1;
  while (current <= high) {
    if (values[current] === 1) {
      [values[low], values[current]] = [values[current], values[low]];
      low++;
      current++;
    } else if (values[current] === 3) {
      [values[current], values[high]] = [values[high], values[current]];
      high--;
    } else {
      current++;
    }
  }
}
