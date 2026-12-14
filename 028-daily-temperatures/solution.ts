/**
 * LeetCode 739 — Daily Temperatures (Medium)
 *
 * For each day, return how many days until a warmer temperature,
 * or 0 if no warmer day follows.
 *
 * Approach: monotonic decreasing stack of indices whose warmer day
 * has not been found yet. When a warmer temperature arrives, it
 * resolves every stacked day colder than it; the distance is the
 * difference in indices.
 *
 * Time: O(n) — each index is pushed and popped at most once.
 * Space: O(n) for the stack.
 */
export function dailyTemperatures(temperatures: number[]): number[] {
  const answer = new Array<number>(temperatures.length).fill(0);
  const stack: number[] = [];

  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length > 0 &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      const prev = stack.pop()!;
      answer[prev] = i - prev;
    }
    stack.push(i);
  }

  return answer;
}
