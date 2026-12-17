/**
 * LeetCode 424 — Longest Repeating Character Replacement (Medium)
 *
 * Given a string of uppercase letters, you may replace up to k
 * characters. Return the length of the longest substring you can
 * turn into a single repeated character.
 *
 * Approach: sliding window with per-letter counts. A window is
 * valid when its size minus the count of its most frequent letter
 * is at most k (those are the characters we'd replace). The max
 * frequency never needs to shrink: a smaller window can't beat the
 * best length already found, so we only slide the left edge.
 *
 * Time: O(n). Space: O(1) — 26 counters.
 */
export function characterReplacement(s: string, k: number): number {
  const counts = new Array<number>(26).fill(0);
  let left = 0;
  let maxFrequency = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const index = s.charCodeAt(right) - 65;
    counts[index]++;
    maxFrequency = Math.max(maxFrequency, counts[index]);

    while (right - left + 1 - maxFrequency > k) {
      counts[s.charCodeAt(left) - 65]--;
      left++;
    }

    best = Math.max(best, right - left + 1);
  }

  return best;
}
