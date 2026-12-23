/**
 * LeetCode 268 — Missing Number (Easy)
 *
 * Given n distinct numbers drawn from the range [0, n], return
 * the one number in the range that is missing.
 *
 * Approach: XOR every index from 0..n together with every value
 * in the array. Paired numbers cancel, leaving the missing one.
 *
 * Time: O(n). Space: O(1).
 */
export function missingNumber(nums: number[]): number {
  let result = nums.length;
  for (let i = 0; i < nums.length; i++) {
    result ^= i ^ nums[i];
  }
  return result;
}
