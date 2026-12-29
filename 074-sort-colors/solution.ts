/**
 * LeetCode 75 — Sort Colors (Medium)
 *
 * Sort an array of 0s, 1s, and 2s in place so equal colors are
 * adjacent in red, white, blue order.
 *
 * Approach: Dutch national flag — three pointers partition the
 * array into a 0 region, a 1 region, an unexamined region, and
 * a 2 region, shrinking the unexamined region each step.
 *
 * Time: O(n). Space: O(1).
 */
export function sortColors(nums: number[]): void {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 2) {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    } else {
      mid++;
    }
  }
}
