/**
 * LeetCode 155 — Min Stack (Medium)
 *
 * Design a stack that supports push, pop, top, and retrieving the
 * minimum element, all in constant time.
 *
 * Approach: keep a parallel stack of running minimums. Each push
 * records min(value, current minimum), so the top of the min stack
 * is always the minimum of everything currently in the main stack,
 * and popping restores the previous minimum automatically.
 *
 * Time: O(1) per operation.
 * Space: O(n) for the two stacks.
 */
export class MinStack {
  private values: number[] = [];
  private minimums: number[] = [];

  push(val: number): void {
    this.values.push(val);
    const currentMin =
      this.minimums.length === 0
        ? val
        : Math.min(val, this.minimums[this.minimums.length - 1]);
    this.minimums.push(currentMin);
  }

  pop(): void {
    this.values.pop();
    this.minimums.pop();
  }

  top(): number {
    return this.values[this.values.length - 1];
  }

  getMin(): number {
    return this.minimums[this.minimums.length - 1];
  }
}
