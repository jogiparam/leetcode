/**
 * LeetCode 724 — Find Pivot Index (Easy)
 *
 * Return the leftmost index where the sum of elements to its
 * left equals the sum to its right, or -1 if there is none.
 *
 * Approach: compute the total once, then walk left to right
 * keeping a running left sum. The right sum at index i is
 * total - left - nums[i], so no second pass is needed.
 *
 * Time: O(n). Space: O(1).
 */
export function pivotIndex(nums: number[]): number {
  const total = nums.reduce((sum, value) => sum + value, 0);
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === total - left - nums[i]) return i;
    left += nums[i];
  }
  return -1;
}
