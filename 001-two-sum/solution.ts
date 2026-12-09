/**
 * LeetCode 1 — Two Sum (Easy)
 *
 * Given an array of integers `nums` and an integer `target`, return the
 * indices of the two numbers that add up to `target`.
 *
 * Approach: single pass with a hash map from value to index. For each
 * number, check whether its complement (`target - num`) was seen before.
 *
 * Time: O(n) — one pass. Space: O(n) — the map holds at most n entries.
 */
export function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    const found = seen.get(complement);
    if (found !== undefined) return [found, i];
    seen.set(nums[i], i);
  }
  throw new Error("No two sum solution");
}
