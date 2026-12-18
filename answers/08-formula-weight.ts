// Reference answer. O(n) time, O(depth) stack.
export const WEIGHTS: Record<string, number> = { C: 12, H: 1, O: 8 };

export function formulaWeight(formula: string): number {
  const stack: number[] = [];
  let total = 0;
  let i = 0;
  const readCount = (): number => {
    const start = i;
    while (i < formula.length && formula[i] >= "0" && formula[i] <= "9") i++;
    return i === start ? 1 : Number(formula.slice(start, i));
  };
  while (i < formula.length) {
    const ch = formula[i++];
    if (ch === "(") {
      stack.push(total);
      total = 0;
    } else if (ch === ")") {
      const k = readCount();
      total = stack.pop()! + total * k;
    } else {
      total += WEIGHTS[ch] * readCount();
    }
  }
  return total;
}
