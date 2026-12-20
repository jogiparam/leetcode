/**
 * LeetCode 169 — Majority Element (Easy)
 *
 * Given an array nums of size n, return the majority element — the
 * element that appears more than floor(n / 2) times. It is
 * guaranteed to exist.
 *
 * Approach: Boyer-Moore voting. Keep a candidate and a counter.
 * When the counter hits zero, adopt the current value as the new
 * candidate; matching values increment the counter, others
 * decrement it. Because the majority element outnumbers all others
 * combined, it is the candidate left standing at the end.
 *
 * Time: O(n). Space: O(1).
 */
export function majorityElement(nums: number[]): number {
  let candidate = nums[0];
  let count = 0;

  for (const num of nums) {
    if (count === 0) {
      candidate = num;
    }
    count += num === candidate ? 1 : -1;
  }

  return candidate;
}
