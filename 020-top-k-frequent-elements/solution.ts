/**
 * LeetCode 347 — Top K Frequent Elements (Medium)
 *
 * Given an integer array and an integer k, return the k most
 * frequent elements, in any order. The follow-up asks for better
 * than O(n log n) time.
 *
 * Approach: count frequencies with a hash map, then bucket the
 * distinct values by their frequency. A frequency can be at most
 * n, so an array of n + 1 buckets covers every case; walking the
 * buckets from the highest frequency down and collecting values
 * until k are gathered gives the answer in linear time.
 *
 * Time: O(n). Space: O(n) — the counts map and the buckets.
 */
export function topKFrequent(nums: number[], k: number): number[] {
  const counts = new Map<number, number>();
  for (const num of nums) {
    counts.set(num, (counts.get(num) ?? 0) + 1);
  }

  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of counts) {
    buckets[count].push(num);
  }

  const result: number[] = [];
  for (let freq = buckets.length - 1; freq >= 0 && result.length < k; freq--) {
    for (const num of buckets[freq]) {
      result.push(num);
      if (result.length === k) break;
    }
  }
  return result;
}
