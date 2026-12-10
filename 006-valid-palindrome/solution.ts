/**
 * LeetCode 125 — Valid Palindrome (Easy)
 *
 * A phrase is a palindrome if, after converting all uppercase letters to
 * lowercase and removing all non-alphanumeric characters, it reads the
 * same forward and backward.
 *
 * Approach: two pointers walking in from both ends, skipping characters
 * that are not letters or digits, comparing case-insensitively.
 *
 * Time: O(n) — one pass. Space: O(1) — no copy of the string.
 */
export function isPalindrome(s: string): boolean {
  const isAlphanumeric = (ch: string): boolean => /[a-z0-9]/i.test(ch);
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    while (left < right && !isAlphanumeric(s[left])) left++;
    while (left < right && !isAlphanumeric(s[right])) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
}
