/**
 * LeetCode 35 — Search Insert Position (Easy)
 *
 * Given a sorted array of distinct integers and a target value,
 * return the index if the target is found. If not, return the index
 * where it would be inserted in order.
 *
 * Approach: binary search for the lower bound — the first index
 * whose value is >= target. That index is both the found position
 * (when the value equals the target) and the insertion point
 * otherwise, so no separate check is needed.
 *
 * Time: O(log n). Space: O(1).
 */
export function searchInsert(nums: number[], target: number): number {
  let lo = 0;
  let hi = nums.length;

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] < target) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }

  return lo;
}
