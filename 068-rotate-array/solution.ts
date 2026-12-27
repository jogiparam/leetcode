/**
 * LeetCode 189 — Rotate Array (Medium)
 *
 * Rotate the array to the right by k steps, in place.
 *
 * Approach: normalize k, then reverse the whole array, reverse
 * the first k elements, and reverse the remainder. The three
 * reversals put every element in its rotated position.
 *
 * Time: O(n). Space: O(1).
 */
export function rotate(nums: number[], k: number): void {
  const n = nums.length;
  if (n === 0) return;
  k %= n;
  if (k === 0) return;

  const reverse = (lo: number, hi: number) => {
    while (lo < hi) {
      [nums[lo], nums[hi]] = [nums[hi], nums[lo]];
      lo++;
      hi--;
    }
  };

  reverse(0, n - 1);
  reverse(0, k - 1);
  reverse(k, n - 1);
}
