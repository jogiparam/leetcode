/**
 * LeetCode 560 — Subarray Sum Equals K (Medium)
 *
 * Count the contiguous subarrays whose elements sum to k.
 *
 * Approach: track running prefix sums in a hash map. For each
 * prefix sum s, every earlier prefix equal to s - k closes a
 * subarray that sums to k. Seed the map with prefix 0 seen once
 * so subarrays starting at index 0 are counted.
 *
 * Time: O(n). Space: O(n).
 */
export function subarraySum(nums: number[], k: number): number {
  const seen = new Map<number, number>([[0, 1]]);
  let prefix = 0;
  let count = 0;
  for (const num of nums) {
    prefix += num;
    count += seen.get(prefix - k) ?? 0;
    seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
  }
  return count;
}
