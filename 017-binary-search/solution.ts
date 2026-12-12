/**
 * LeetCode 704 — Binary Search (Easy)
 *
 * Given a sorted array of distinct integers and a target value,
 * return the index of the target, or -1 if it is not present.
 * The algorithm must run in O(log n) time.
 *
 * Approach: keep a [left, right] window that must contain the target
 * if it exists. Compare against the midpoint and discard the half
 * that cannot contain it. Computing the midpoint as
 * left + floor((right - left) / 2) avoids overflow in fixed-width
 * languages and keeps the window shrinking every iteration.
 *
 * Time: O(log n). Space: O(1).
 */
export function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}
