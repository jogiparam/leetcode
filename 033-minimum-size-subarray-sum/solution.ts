/**
 * LeetCode 209 — Minimum Size Subarray Sum (Medium)
 *
 * Given a positive target and an array of positive integers, return
 * the minimal length of a contiguous subarray whose sum is at least
 * the target, or 0 if there is none.
 *
 * Approach: sliding window. Expand the right edge, adding to the
 * running sum; whenever the sum reaches the target, record the
 * window length and shrink from the left while it still qualifies.
 * Positivity guarantees shrinking only decreases the sum, so each
 * index enters and leaves the window once.
 *
 * Time: O(n). Space: O(1).
 */
export function minSubArrayLen(target: number, nums: number[]): number {
  let best = Infinity;
  let left = 0;
  let sum = 0;

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left];
      left++;
    }
  }

  return best === Infinity ? 0 : best;
}
