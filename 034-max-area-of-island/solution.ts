/**
 * LeetCode 695 — Max Area of Island (Medium)
 *
 * Given a binary grid where 1 is land and 0 is water, an island is
 * land connected 4-directionally. Return the area of the largest
 * island, or 0 if there is none.
 *
 * Approach: scan the grid; from each unvisited land cell, flood
 * fill with DFS counting connected land, sinking visited cells to
 * water so each cell is processed once.
 *
 * Time: O(rows * cols). Space: O(rows * cols) worst-case recursion.
 */
export function maxAreaOfIsland(grid: number[][]): number {
  const rows = grid.length;
  const cols = rows === 0 ? 0 : grid[0].length;
  let best = 0;

  function flood(row: number, col: number): number {
    if (
      row < 0 ||
      row >= rows ||
      col < 0 ||
      col >= cols ||
      grid[row][col] === 0
    ) {
      return 0;
    }
    grid[row][col] = 0;
    return (
      1 +
      flood(row - 1, col) +
      flood(row + 1, col) +
      flood(row, col - 1) +
      flood(row, col + 1)
    );
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col] === 1) {
        best = Math.max(best, flood(row, col));
      }
    }
  }

  return best;
}
