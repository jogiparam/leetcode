/**
 * LeetCode 387 — First Unique Character in a String (Easy)
 *
 * Given a string, return the index of the first character that
 * appears exactly once, or -1 if there is none.
 *
 * Approach: count every character in one pass, then scan again
 * and return the first index whose count is one.
 *
 * Time: O(n). Space: O(1) for a bounded alphabet.
 */
export function firstUniqChar(s: string): number {
  const counts = new Map<string, number>();
  for (const ch of s) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }

  for (let i = 0; i < s.length; i++) {
    if (counts.get(s[i]) === 1) return i;
  }

  return -1;
}
