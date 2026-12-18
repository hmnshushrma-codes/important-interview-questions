// Reference answer. O(output length).
export function decodeString(s: string): string {
  const stack: Array<[string, number]> = [];
  let current = "";
  let k = 0;
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") k = k * 10 + Number(ch);
    else if (ch === "[") { stack.push([current, k]); current = ""; k = 0; }
    else if (ch === "]") { const [prev, times] = stack.pop()!; current = prev + current.repeat(times); }
    else current += ch;
  }
  return current;
}
