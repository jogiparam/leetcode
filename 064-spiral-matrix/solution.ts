/**
 * LeetCode 54 — Spiral Matrix (Medium)
 *
 * Given an m x n matrix, return all elements in spiral order:
 * across the top row, down the right column, back across the
 * bottom row, up the left column, then repeat on the inner
 * sub-matrix.
 *
 * Approach: keep four boundaries (top, bottom, left, right) and
 * walk each side, shrinking the boundary just traversed. Guard
 * the bottom and left walks so a single remaining row or column
 * is not visited twice.
 *
 * Time: O(m * n). Space: O(1) besides the output.
 */
export function spiralOrder(matrix: number[][]): number[] {
  if (matrix.length === 0 || matrix[0].length === 0) return [];
  const result: number[] = [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let col = left; col <= right; col++) result.push(matrix[top][col]);
    top++;

    for (let row = top; row <= bottom; row++) result.push(matrix[row][right]);
    right--;

    if (top <= bottom) {
      for (let col = right; col >= left; col--) result.push(matrix[bottom][col]);
      bottom--;
    }

    if (left <= right) {
      for (let row = bottom; row >= top; row--) result.push(matrix[row][left]);
      left++;
    }
  }
  return result;
}
