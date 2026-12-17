/**
 * LeetCode 128 — Longest Consecutive Sequence (Medium)
 *
 * Given an unsorted array, return the length of the longest run of
 * consecutive integers it contains, in O(n) time.
 *
 * Approach: put everything in a set. A value starts a run only when
 * value - 1 is absent, so each run is walked exactly once from its
 * true beginning and the total work stays linear.
 *
 * Time: O(n). Space: O(n).
 */
export function longestConsecutive(nums: number[]): number {
  const present = new Set(nums);
  let best = 0;

  for (const num of present) {
    if (present.has(num - 1)) {
      continue;
    }
    let length = 1;
    while (present.has(num + length)) {
      length++;
    }
    best = Math.max(best, length);
  }

  return best;
}
