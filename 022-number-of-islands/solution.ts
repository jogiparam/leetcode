/**
 * LeetCode 200 — Number of Islands (Medium)
 *
 * Given a grid of "1" (land) and "0" (water), count the islands.
 * Land cells connected horizontally or vertically form one island.
 *
 * Approach: scan every cell; when unvisited land is found, that is a
 * new island, and a depth-first flood fill marks the whole connected
 * component as visited (by sinking it to "0" in a working copy, so
 * the caller's grid is left untouched).
 *
 * Time: O(rows * cols). Space: O(rows * cols) for the copy, plus the
 * recursion stack in the worst case.
 */
export function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;

  const cells = grid.map((row) => [...row]);
  const rows = cells.length;
  const cols = cells[0].length;
  let islands = 0;

  const sink = (r: number, c: number): void => {
    if (r < 0 || r >= rows || c < 0 || c >= cols || cells[r][c] !== "1") {
      return;
    }
    cells[r][c] = "0";
    sink(r + 1, c);
    sink(r - 1, c);
    sink(r, c + 1);
    sink(r, c - 1);
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (cells[r][c] === "1") {
        islands++;
        sink(r, c);
      }
    }
  }

  return islands;
}
