/**
 * LeetCode 283 — Move Zeroes (Easy)
 *
 * Given an integer array, move all 0s to the end while keeping the
 * relative order of the non-zero elements. Do it in place.
 *
 * Approach: two pointers. `write` marks where the next non-zero
 * value belongs; scanning left to right and copying each non-zero
 * there compacts them to the front in order. Everything from
 * `write` onward is then filled with zeroes.
 *
 * Time: O(n). Space: O(1).
 */
export function moveZeroes(nums: number[]): void {
  let write = 0;
  for (const num of nums) {
    if (num !== 0) {
      nums[write++] = num;
    }
  }
  while (write < nums.length) {
    nums[write++] = 0;
  }
}
