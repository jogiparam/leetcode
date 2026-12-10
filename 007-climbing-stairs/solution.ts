/**
 * LeetCode 70 — Climbing Stairs (Easy)
 *
 * You are climbing a staircase of `n` steps. Each time you can climb
 * either 1 or 2 steps. In how many distinct ways can you climb to the top?
 *
 * Approach: the number of ways to reach step `n` is the sum of the ways
 * to reach steps `n - 1` and `n - 2` (Fibonacci). Track just the last
 * two counts instead of the whole table.
 *
 * Time: O(n) — one pass up the stairs. Space: O(1) — two variables.
 */
export function climbStairs(n: number): number {
  if (n <= 2) return n;
  let prev = 1;
  let curr = 2;
  for (let step = 3; step <= n; step++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}
