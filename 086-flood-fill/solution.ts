/**
 * LeetCode 733 — Flood Fill (Easy)
 *
 * Given an image grid, a starting pixel (sr, sc) and a color,
 * recolor the starting pixel and every 4-directionally connected
 * pixel that shares its original color.
 *
 * Approach: depth-first search from the start. Copy the image
 * first so the caller's grid is untouched, then recurse into
 * neighbors still holding the original color. If the new color
 * equals the original, there is nothing to do — that check also
 * prevents infinite recursion.
 *
 * Time: O(m * n). Space: O(m * n) worst case for the call stack.
 */
export function floodFill(
  image: number[][],
  sr: number,
  sc: number,
  color: number,
): number[][] {
  const result = image.map((row) => [...row]);
  const original = image[sr][sc];
  if (original === color) return result;

  const rows = image.length;
  const cols = image[0].length;

  const fill = (r: number, c: number): void => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (result[r][c] !== original) return;
    result[r][c] = color;
    fill(r + 1, c);
    fill(r - 1, c);
    fill(r, c + 1);
    fill(r, c - 1);
  };

  fill(sr, sc);
  return result;
}
