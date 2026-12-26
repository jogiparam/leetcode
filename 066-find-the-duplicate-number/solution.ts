/**
 * LeetCode 287 — Find the Duplicate Number (Medium)
 *
 * Given an array of n + 1 integers where each value is in
 * [1, n], exactly one value repeats (possibly many times).
 * Return that repeated value without modifying the array and
 * using only constant extra space.
 *
 * Approach: treat the array as a linked list where index i
 * points to index nums[i]. The duplicate creates a cycle, and
 * Floyd's tortoise-and-hare finds the cycle entrance, which is
 * the duplicated value.
 *
 * Time: O(n). Space: O(1).
 */
export function findDuplicate(nums: number[]): number {
  let slow = nums[0];
  let fast = nums[nums[0]];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[nums[fast]];
  }

  slow = 0;
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}
