/**
 * LeetCode 392 — Is Subsequence (Easy)
 *
 * Return true if s is a subsequence of t: its characters appear
 * in t in order, not necessarily contiguously.
 *
 * Approach: walk t once, advancing through s whenever the
 * current characters match.
 *
 * Time: O(|t|). Space: O(1).
 */
export function isSubsequence(s: string, t: string): boolean {
  let i = 0;
  for (const ch of t) {
    if (i < s.length && s[i] === ch) {
      i++;
    }
  }
  return i === s.length;
}
