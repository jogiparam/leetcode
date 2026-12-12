/**
 * LeetCode 3 — Longest Substring Without Repeating Characters (Medium)
 *
 * Given a string, return the length of the longest substring that
 * contains no repeated character.
 *
 * Approach: sliding window. `lastSeen` remembers the most recent
 * index of each character; when the incoming character was last
 * seen inside the current window, jump the window's left edge just
 * past that earlier occurrence instead of shrinking one step at a
 * time. The window therefore always holds distinct characters, and
 * its size is a candidate answer at every step.
 *
 * Time: O(n) — each index enters and leaves the window once.
 * Space: O(min(n, alphabet)) — one entry per distinct character.
 */
export function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    const prev = lastSeen.get(ch);
    if (prev !== undefined && prev >= left) {
      left = prev + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
