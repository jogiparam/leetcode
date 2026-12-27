/**
 * LeetCode 27 — Remove Element (Easy)
 *
 * Remove every occurrence of val in place and return how many
 * elements remain. The relative order of the survivors does
 * not matter, but this keeps it anyway.
 *
 * Approach: a write pointer copies each non-val element to the
 * front; everything past the returned length is ignored.
 *
 * Time: O(n). Space: O(1).
 */
export function removeElement(nums: number[], val: number): number {
  let write = 0;
  for (const num of nums) {
    if (num !== val) {
      nums[write] = num;
      write++;
    }
  }
  return write;
}
