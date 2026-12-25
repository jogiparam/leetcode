/**
 * LeetCode 36 — Valid Sudoku (Medium)
 *
 * Determine whether a 9x9 Sudoku board is valid: every filled cell
 * ('1'-'9') must be unique in its row, column, and 3x3 sub-box.
 * Empty cells are '.'. The board need not be solvable.
 *
 * Approach: one pass with three sets of seen keys — `r{row}:{digit}`,
 * `c{col}:{digit}`, and `b{box}:{digit}` where the box index is
 * floor(row / 3) * 3 + floor(col / 3). Any repeat means invalid.
 *
 * Time: O(81). Space: O(81).
 */
export function isValidSudoku(board: string[][]): boolean {
  const seen = new Set<string>();
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const digit = board[row][col];
      if (digit === ".") continue;
      const box = Math.floor(row / 3) * 3 + Math.floor(col / 3);
      const keys = [`r${row}:${digit}`, `c${col}:${digit}`, `b${box}:${digit}`];
      for (const key of keys) {
        if (seen.has(key)) return false;
        seen.add(key);
      }
    }
  }
  return true;
}
