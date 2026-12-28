/**
 * LeetCode 118 — Pascal's Triangle (Easy)
 *
 * Build the first numRows rows of Pascal's triangle, where each
 * interior value is the sum of the two values above it.
 *
 * Approach: grow row by row, reusing the previous row to fill
 * the interior and padding both ends with 1.
 *
 * Time: O(numRows^2). Space: O(numRows^2) for the output.
 */
export function generate(numRows: number): number[][] {
  const triangle: number[][] = [];
  for (let row = 0; row < numRows; row++) {
    const current = new Array<number>(row + 1).fill(1);
    const previous = triangle[row - 1];
    for (let col = 1; col < row; col++) {
      current[col] = previous[col - 1] + previous[col];
    }
    triangle.push(current);
  }
  return triangle;
}
