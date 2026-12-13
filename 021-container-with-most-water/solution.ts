/**
 * LeetCode 11 — Container With Most Water (Medium)
 *
 * Given heights of vertical lines, find two lines that together with
 * the x-axis form a container holding the most water.
 *
 * Approach: start with the widest container (both ends) and move the
 * shorter wall inward. The area is limited by the shorter wall, so
 * keeping it while shrinking the width can never improve the result;
 * moving it is the only step that might find a taller wall.
 *
 * Time: O(n). Space: O(1).
 */
export function maxArea(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const width = right - left;
    const limiting = Math.min(height[left], height[right]);
    best = Math.max(best, width * limiting);

    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return best;
}
