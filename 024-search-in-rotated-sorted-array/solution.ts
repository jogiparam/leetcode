/**
 * LeetCode 33 — Search in Rotated Sorted Array (Medium)
 *
 * Given a sorted array rotated at an unknown pivot (all values
 * distinct), return the index of target, or -1 if absent.
 *
 * Approach: binary search. At each step one half of the window is
 * still sorted; check whether target falls inside that sorted half
 * to decide which side to keep.
 *
 * Time: O(log n). Space: O(1).
 */
export function search(nums: number[], target: number): number {
  let lo = 0;
  let hi = nums.length - 1;

  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;

    if (nums[lo] <= nums[mid]) {
      // Left half [lo, mid] is sorted.
      if (nums[lo] <= target && target < nums[mid]) {
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    } else {
      // Right half [mid, hi] is sorted.
      if (nums[mid] < target && target <= nums[hi]) {
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
  }

  return -1;
}
