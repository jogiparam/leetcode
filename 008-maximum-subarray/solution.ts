/**
 * LeetCode 53 — Maximum Subarray (Medium)
 *
 * Given an integer array `nums`, find the contiguous subarray with the
 * largest sum, and return its sum.
 *
 * Approach: Kadane's algorithm. Keep a running sum of the best subarray
 * ending at the current index; if it drops below the current element
 * alone, restart from that element. Track the best sum seen so far.
 *
 * Time: O(n) — one pass. Space: O(1) — two running totals.
 */
export function maxSubArray(nums: number[]): number {
  let bestEndingHere = nums[0];
  let bestSoFar = nums[0];
  for (let i = 1; i < nums.length; i++) {
    bestEndingHere = Math.max(nums[i], bestEndingHere + nums[i]);
    bestSoFar = Math.max(bestSoFar, bestEndingHere);
  }
  return bestSoFar;
}
