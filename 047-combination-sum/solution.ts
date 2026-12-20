/**
 * LeetCode 39 — Combination Sum (Medium)
 *
 * Given an array of distinct integers candidates and a target,
 * return all unique combinations where the chosen numbers sum to
 * target. The same number may be chosen unlimited times.
 *
 * Approach: depth-first backtracking. From a start index, try
 * including each candidate (staying at the same index so it can be
 * reused) while the running sum does not exceed the target. Record
 * a copy of the current combination when the sum hits the target;
 * the start index prevents duplicate permutations.
 *
 * Time: O(2^(target / min candidate)) worst case. Space: O(target).
 */
export function combinationSum(
  candidates: number[],
  target: number,
): number[][] {
  const results: number[][] = [];
  const current: number[] = [];

  function backtrack(start: number, remaining: number): void {
    if (remaining === 0) {
      results.push([...current]);
      return;
    }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) continue;
      current.push(candidates[i]);
      backtrack(i, remaining - candidates[i]);
      current.pop();
    }
  }

  backtrack(0, target);
  return results;
}
