/**
 * LeetCode 242 — Valid Anagram (Easy)
 *
 * Given two strings `s` and `t`, return true if `t` is an anagram of `s`,
 * and false otherwise.
 *
 * Approach: count the characters of `s` in a map, then decrement while
 * scanning `t`. Any missing character or negative count means the two
 * strings cannot be anagrams. The length check up front keeps the
 * counts from ever going negative on a longer `t`.
 *
 * Time: O(n) — two passes over the strings. Space: O(1) — at most the
 * distinct characters of the alphabet are stored.
 */
export function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const counts = new Map<string, number>();
  for (const ch of s) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  for (const ch of t) {
    const remaining = counts.get(ch);
    if (remaining === undefined || remaining === 0) return false;
    counts.set(ch, remaining - 1);
  }
  return true;
}
