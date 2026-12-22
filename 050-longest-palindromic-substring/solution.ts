/**
 * LeetCode 5 — Longest Palindromic Substring (Medium)
 *
 * Given a string, return its longest palindromic substring.
 *
 * Approach: expand around every possible center. A palindrome is
 * either odd-length (centered on one character) or even-length
 * (centered between two characters), so try both at each index
 * and keep the widest span found.
 *
 * Time: O(n^2). Space: O(1).
 */
export function longestPalindrome(s: string): string {
  let start = 0;
  let end = 0; // inclusive bounds of the best palindrome so far

  const expand = (left: number, right: number): void => {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      if (right - left > end - start) {
        start = left;
        end = right;
      }
      left--;
      right++;
    }
  };

  for (let i = 0; i < s.length; i++) {
    expand(i, i); // odd-length palindromes
    expand(i, i + 1); // even-length palindromes
  }

  return s.slice(start, end + 1);
}
