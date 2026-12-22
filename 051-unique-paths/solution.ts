/**
 * LeetCode 62 — Unique Paths (Medium)
 *
 * A robot sits at the top-left of an m x n grid and can only move
 * right or down. Return how many distinct paths reach the
 * bottom-right corner.
 *
 * Approach: dynamic programming with one rolling row. The number
 * of ways to reach a cell is the ways from above plus the ways
 * from the left; keeping a single row, row[j] still holds the
 * value from above while row[j - 1] is already updated for the
 * current row, so one in-place pass per row suffices.
 *
 * Time: O(m * n). Space: O(n).
 */
export function uniquePaths(m: number, n: number): number {
  const row = new Array<number>(n).fill(1);

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      row[j] += row[j - 1];
    }
  }

  return row[n - 1];
}
