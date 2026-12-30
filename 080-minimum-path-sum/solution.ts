/**
 * LeetCode 64 — Minimum Path Sum (Medium)
 *
 * Find the path from the top-left to the bottom-right of a
 * grid, moving only right or down, that minimises the sum of
 * the numbers along the path.
 *
 * Approach: dynamic programming over a rolling row. dp[j] is
 * the cheapest cost to reach the current row at column j,
 * which is grid[i][j] plus the cheaper of coming from above
 * (the previous dp[j]) or from the left (the updated dp[j-1]).
 *
 * Time: O(m * n). Space: O(n).
 */
export function minPathSum(grid: number[][]): number {
  const rows = grid.length;
  const cols = grid[0].length;
  const dp = new Array<number>(cols).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const fromLeft = j > 0 ? dp[j - 1] : Infinity;
      dp[j] = grid[i][j] + Math.min(dp[j], fromLeft);
    }
  }
  return dp[cols - 1];
}
