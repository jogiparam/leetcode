/**
 * LeetCode 344 — Reverse String (Easy)
 *
 * Write a function that reverses a string given as an array of
 * characters, in place with O(1) extra memory.
 *
 * Approach: two pointers starting at both ends, swapping the
 * characters they point at and moving inward until they meet.
 *
 * Time: O(n). Space: O(1).
 */
export function reverseString(s: string[]): void {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }
}
