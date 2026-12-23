/**
 * LeetCode 153 — Find Minimum in Rotated Sorted Array (Medium)
 *
 * A sorted array of unique values has been rotated at some pivot.
 * Return the minimum element.
 *
 * Approach: binary search. If the middle value is greater than
 * the rightmost value, the minimum lies to the right of middle;
 * otherwise it lies at or to the left of middle.
 *
 * Time: O(log n). Space: O(1).
 */
export function findMin(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return nums[left];
}
