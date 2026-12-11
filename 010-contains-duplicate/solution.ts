/**
 * LeetCode 217 — Contains Duplicate (Easy)
 *
 * Given an integer array `nums`, return true if any value appears at
 * least twice, and false if every element is distinct.
 *
 * Approach: walk the array once, keeping a set of values seen so far.
 * The first value already in the set is a duplicate; if the walk
 * finishes without one, every element is distinct.
 *
 * Time: O(n) — one pass. Space: O(n) — the set in the worst case.
 */
export function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}
