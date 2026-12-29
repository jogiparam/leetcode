/**
 * LeetCode 300 — Longest Increasing Subsequence (Medium)
 *
 * Return the length of the longest strictly increasing
 * subsequence of nums.
 *
 * Approach: patience sorting — tails[i] is the smallest possible
 * last value of an increasing subsequence of length i + 1. Each
 * value binary-searches for its slot: extending the longest
 * subsequence or improving a shorter one's tail.
 *
 * Time: O(n log n). Space: O(n).
 */
export function lengthOfLIS(nums: number[]): number {
  const tails: number[] = [];
  for (const value of nums) {
    let left = 0;
    let right = tails.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (tails[mid] < value) left = mid + 1;
      else right = mid;
    }
    tails[left] = value;
  }
  return tails.length;
}
