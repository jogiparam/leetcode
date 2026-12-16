/**
 * LeetCode 78 — Subsets (Medium)
 *
 * Given an array of distinct integers, return all possible subsets
 * (the power set), without duplicates, in any order.
 *
 * Approach: backtracking over indices. At each step record the
 * current subset, then try extending it with each remaining element
 * so every combination is generated exactly once.
 *
 * Time: O(n * 2^n) — 2^n subsets, each copied in O(n).
 * Space: O(n) for the recursion stack, excluding output.
 */
export function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const current: number[] = [];

  function backtrack(start: number): void {
    result.push([...current]);
    for (let i = start; i < nums.length; i++) {
      current.push(nums[i]);
      backtrack(i + 1);
      current.pop();
    }
  }

  backtrack(0);
  return result;
}
