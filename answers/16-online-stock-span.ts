// Reference answer. Amortized O(1) per call, O(n) space.
export class StockSpanner {
  private stack: Array<[number, number]> = [];

  next(price: number): number {
    let span = 1;
    while (this.stack.length && this.stack[this.stack.length - 1][0] <= price) {
      span += this.stack.pop()![1];
    }
    this.stack.push([price, span]);
    return span;
  }
}
