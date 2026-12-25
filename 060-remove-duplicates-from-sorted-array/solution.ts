/**
 * LeetCode 26 — Remove Duplicates from Sorted Array (Easy)
 *
 * Given a non-decreasing array, remove duplicates in place so each
 * unique value appears once, keeping relative order. Return the
 * number of unique values k; the first k entries hold them.
 *
 * Approach: two pointers. `write` marks where the next unique value
 * goes; scanning with `read`, a value larger than the last kept one
 * (the array is sorted) is copied to `write`.
 *
 * Time: O(n). Space: O(1).
 */
export function removeDuplicates(nums: number[]): number {
  if (nums.length === 0) return 0;
  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[write - 1]) {
      nums[write] = nums[read];
      write++;
    }
  }
  return write;
}
