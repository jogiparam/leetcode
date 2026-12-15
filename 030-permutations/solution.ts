/**
 * LeetCode 46 — Permutations (Medium)
 *
 * Given an array of distinct integers, return all possible
 * permutations in any order.
 *
 * Approach: backtracking. Build the current permutation one slot at
 * a time, tracking which values are already used; when the current
 * path reaches full length, record a copy. Undo each choice after
 * exploring it so sibling branches start from a clean state.
 *
 * Time: O(n * n!) — n! permutations, each copied in O(n).
 * Space: O(n) for the recursion stack and used set, excluding output.
 */
export function permute(nums: number[]): number[][] {
  const result: number[][] = [];
  const current: number[] = [];
  const used = new Set<number>();

  function backtrack(): void {
    if (current.length === nums.length) {
      result.push([...current]);
      return;
    }
    for (const num of nums) {
      if (used.has(num)) continue;
      used.add(num);
      current.push(num);
      backtrack();
      current.pop();
      used.delete(num);
    }
  }

  backtrack();
  return result;
}
