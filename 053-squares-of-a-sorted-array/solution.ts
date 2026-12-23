/**
 * LeetCode 977 — Squares of a Sorted Array (Easy)
 *
 * Given an integer array sorted in non-decreasing order, return
 * the squares of each number, also sorted in non-decreasing order.
 *
 * Approach: the largest square is always at one of the two ends,
 * so fill the result from the back, comparing absolute values.
 *
 * Time: O(n). Space: O(n) for the result.
 */
export function sortedSquares(nums: number[]): number[] {
  const result = new Array<number>(nums.length);
  let left = 0;
  let right = nums.length - 1;

  for (let i = nums.length - 1; i >= 0; i--) {
    if (Math.abs(nums[left]) > Math.abs(nums[right])) {
      result[i] = nums[left] * nums[left];
      left++;
    } else {
      result[i] = nums[right] * nums[right];
      right--;
    }
  }

  return result;
}
