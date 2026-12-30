/**
 * LeetCode 205 — Isomorphic Strings (Easy)
 *
 * Decide whether s and t are isomorphic: characters in s can
 * be replaced to get t, with each character mapping to one
 * character and no two characters mapping to the same one.
 *
 * Approach: track the mapping in both directions. A pair
 * (s[i], t[i]) is consistent only if s[i] has not mapped to a
 * different character and t[i] is not already the image of a
 * different character.
 *
 * Time: O(n). Space: O(k) for k distinct characters.
 */
export function isIsomorphic(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const forward = new Map<string, string>();
  const backward = new Map<string, string>();
  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    const b = t[i];
    if (forward.has(a) && forward.get(a) !== b) return false;
    if (backward.has(b) && backward.get(b) !== a) return false;
    forward.set(a, b);
    backward.set(b, a);
  }
  return true;
}
