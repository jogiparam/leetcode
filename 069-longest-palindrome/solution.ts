/**
 * LeetCode 409 — Longest Palindrome (Easy)
 *
 * Given a string of letters, return the length of the longest
 * palindrome that can be built from its characters.
 *
 * Approach: each character contributes its largest even count.
 * If any character has an odd leftover, one of them can sit in
 * the center.
 *
 * Time: O(n). Space: O(1) for a fixed alphabet.
 */
export function longestPalindrome(s: string): number {
  const counts = new Map<string, number>();
  for (const ch of s) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }

  let length = 0;
  let hasOdd = false;
  for (const count of counts.values()) {
    length += count - (count % 2);
    if (count % 2 === 1) hasOdd = true;
  }
  return hasOdd ? length + 1 : length;
}
