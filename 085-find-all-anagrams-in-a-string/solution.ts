/**
 * LeetCode 438 — Find All Anagrams in a String (Medium)
 *
 * Given strings s and p, return the start indices of every
 * substring of s that is an anagram of p.
 *
 * Approach: sliding window of length p.length over s, keeping
 * a 26-letter frequency count for the window and one for p.
 * Slide by adding the incoming character and removing the
 * outgoing one; whenever the two counts match, the window is
 * an anagram. Comparing 26 counts per step is constant work.
 *
 * Time: O(|s|). Space: O(1) — two fixed-size count arrays.
 */
export function findAnagrams(s: string, p: string): number[] {
  const result: number[] = [];
  if (p.length > s.length) return result;

  const need = new Array<number>(26).fill(0);
  const window = new Array<number>(26).fill(0);
  const code = (ch: string) => ch.charCodeAt(0) - 97; // 'a'

  for (let i = 0; i < p.length; i++) {
    need[code(p[i])]++;
    window[code(s[i])]++;
  }

  const matches = () => need.every((count, i) => count === window[i]);

  if (matches()) result.push(0);
  for (let i = p.length; i < s.length; i++) {
    window[code(s[i])]++;
    window[code(s[i - p.length])]--;
    if (matches()) result.push(i - p.length + 1);
  }

  return result;
}
