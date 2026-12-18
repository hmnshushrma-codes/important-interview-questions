// Reference answer. O(n + m) time, O(1) space.
export function backspaceCompare(s: string, t: string): boolean {
  let i = s.length - 1;
  let j = t.length - 1;
  const step = (str: string, k: number): number => {
    let skip = 0;
    while (k >= 0) {
      if (str[k] === "#") { skip++; k--; }
      else if (skip > 0) { skip--; k--; }
      else break;
    }
    return k;
  };
  while (true) {
    i = step(s, i);
    j = step(t, j);
    if (i < 0 || j < 0) return i < 0 && j < 0;
    if (s[i] !== t[j]) return false;
    i--;
    j--;
  }
}
