/**
 * LeetCode 136 — Single Number (Easy)
 *
 * Every element appears twice except for one. Find that single one,
 * using only linear time and constant extra space.
 *
 * Approach: XOR. A value XORed with itself cancels to 0, and XOR is
 * commutative, so folding the whole array leaves only the unpaired
 * element.
 *
 * Time: O(n). Space: O(1).
 */
export function singleNumber(nums: number[]): number {
  let result = 0;
  for (const num of nums) {
    result ^= num;
  }
  return result;
}
