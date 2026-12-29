/**
 * LeetCode 416 — Partition Equal Subset Sum (Medium)
 *
 * Decide whether nums can be split into two subsets with equal
 * sums.
 *
 * Approach: the total must be even, then it is a 0/1 knapsack —
 * can some subset reach exactly half the total? A boolean DP
 * over reachable sums, updated back to front so each number is
 * used at most once.
 *
 * Time: O(n * total). Space: O(total).
 */
export function canPartition(nums: number[]): boolean {
  const total = nums.reduce((sum, value) => sum + value, 0);
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const reachable = new Array<boolean>(target + 1).fill(false);
  reachable[0] = true;
  for (const value of nums) {
    for (let sum = target; sum >= value; sum--) {
      if (reachable[sum - value]) reachable[sum] = true;
    }
    if (reachable[target]) return true;
  }
  return reachable[target];
}
