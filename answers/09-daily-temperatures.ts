// Reference answer. O(n) time: each index is pushed and popped once. O(n) space.
export function dailyTemperatures(temperatures: number[]): number[] {
  const answer = new Array<number>(temperatures.length).fill(0);
  const stack: number[] = [];
  temperatures.forEach((t, i) => {
    while (stack.length && temperatures[stack[stack.length - 1]] < t) {
      const j = stack.pop()!;
      answer[j] = i - j;
    }
    stack.push(i);
  });
  return answer;
}
